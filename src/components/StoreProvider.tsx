"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import {
  FARM_DATA,
  type FishItem,
  type Lang,
  type ThemeMode,
} from "@/data/farmData";
import { type CartEntry, computeCartSummary } from "@/lib/cartUtils";

type CartMap = Record<string, number>;

const CART_STORAGE_KEY = "mfh-cart-v1";
const THEME_STORAGE_KEY = "mfh-theme";

const themeListeners = new Set<() => void>();
const cartListeners = new Set<() => void>();

function subscribeTheme(cb: () => void) {
  themeListeners.add(cb);
  return () => {
    themeListeners.delete(cb);
  };
}

function getClientTheme(): ThemeMode {
  return document.documentElement.getAttribute("data-theme") === "light"
    ? "light"
    : "dark";
}

function getServerTheme(): ThemeMode {
  return "dark";
}

function readCartFromStorage(): string {
  try {
    return localStorage.getItem(CART_STORAGE_KEY) || "{}";
  } catch {
    return "{}";
  }
}

function subscribeCart(cb: () => void) {
  cartListeners.add(cb);
  const onStorage = (e: StorageEvent) => {
    if (e.key === CART_STORAGE_KEY) cb();
  };
  window.addEventListener("storage", onStorage);
  return () => {
    cartListeners.delete(cb);
    window.removeEventListener("storage", onStorage);
  };
}

function writeCartToStorage(map: CartMap) {
  try {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(map));
  } catch {
    // Ignore restricted storage errors
  }
  cartListeners.forEach((cb) => cb());
}

function parseCartMap(raw: string): CartMap {
  try {
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object") return {};
    const clean: CartMap = {};
    for (const [k, v] of Object.entries(parsed)) {
      if (typeof v === "number" && Number.isInteger(v) && v > 0) {
        clean[k] = Math.min(v, 99);
      }
    }
    return clean;
  } catch {
    return {};
  }
}

export interface LastAddedNotice {
  item: FishItem;
  qty: number;
  ts: number;
}

interface StoreContextValue {
  lang: Lang;
  setLang: (next: Lang) => void;
  theme: ThemeMode;
  toggleTheme: () => void;
  cartEntries: CartEntry[];
  totalUnits: number;
  subtotal: number;
  unpricedOrRangeCount: number;
  missingUnitCount: number;
  getQty: (id: string) => number;
  addToCart: (id: string, delta?: number) => void;
  setQty: (id: string, qty: number) => void;
  removeFromCart: (id: string) => void;
  clearCart: () => void;
  isCartOpen: boolean;
  setCartOpen: (open: boolean) => void;
  quickViewItem: FishItem | null;
  setQuickViewItem: (item: FishItem | null) => void;
  lastAdded: LastAddedNotice | null;
  dismissToast: () => void;
}

const StoreContext = createContext<StoreContextValue | null>(null);

export function StoreProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>("en");
  const [isCartOpen, setCartOpen] = useState(false);
  const [quickViewItem, setQuickViewItem] = useState<FishItem | null>(null);
  const [lastAdded, setLastAdded] = useState<LastAddedNotice | null>(null);

  const theme = useSyncExternalStore(
    subscribeTheme,
    getClientTheme,
    getServerTheme
  );

  const rawCart = useSyncExternalStore(
    subscribeCart,
    readCartFromStorage,
    () => "{}"
  );

  const cartMap = useMemo(() => parseCartMap(rawCart), [rawCart]);

  const itemById = useMemo(() => {
    const m = new Map<string, FishItem>();
    for (const item of FARM_DATA.allItems) m.set(item.id, item);
    return m;
  }, []);

  const cartEntries = useMemo<CartEntry[]>(() => {
    const list: CartEntry[] = [];
    for (const [id, qty] of Object.entries(cartMap)) {
      const item = itemById.get(id);
      if (item && qty > 0) list.push({ item, qty });
    }
    return list;
  }, [cartMap, itemById]);

  const summary = useMemo(
    () => computeCartSummary(cartEntries),
    [cartEntries]
  );

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const toggleTheme = useCallback(() => {
    const next: ThemeMode = getClientTheme() === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    try {
      localStorage.setItem(THEME_STORAGE_KEY, next);
    } catch {
      // Ignore storage errors
    }
    themeListeners.forEach((cb) => cb());
  }, []);

  const getQty = useCallback((id: string) => cartMap[id] ?? 0, [cartMap]);

  const setQty = useCallback(
    (id: string, qty: number) => {
      const next = { ...parseCartMap(readCartFromStorage()) };
      if (qty <= 0) {
        delete next[id];
      } else {
        next[id] = Math.min(99, qty);
      }
      writeCartToStorage(next);
    },
    []
  );

  const dismissToast = useCallback(() => setLastAdded(null), []);

  const addToCart = useCallback(
    (id: string, delta = 1) => {
      const next = { ...parseCartMap(readCartFromStorage()) };
      const current = next[id] ?? 0;
      const updated = current + delta;
      if (updated <= 0) delete next[id];
      else next[id] = Math.min(99, updated);
      writeCartToStorage(next);
      if (delta > 0) {
        const item = itemById.get(id);
        if (item) {
          setLastAdded({ item, qty: next[id], ts: Date.now() });
        }
      }
    },
    [itemById]
  );

  const removeFromCart = useCallback((id: string) => {
    const next = { ...parseCartMap(readCartFromStorage()) };
    delete next[id];
    writeCartToStorage(next);
  }, []);

  const clearCart = useCallback(() => {
    writeCartToStorage({});
    setLastAdded(null);
  }, []);

  const value = useMemo<StoreContextValue>(
    () => ({
      lang,
      setLang,
      theme,
      toggleTheme,
      cartEntries,
      totalUnits: summary.totalUnits,
      subtotal: summary.subtotal,
      unpricedOrRangeCount: summary.unpricedOrRangeCount,
      missingUnitCount: summary.missingUnitCount,
      getQty,
      addToCart,
      setQty,
      removeFromCart,
      clearCart,
      isCartOpen,
      setCartOpen,
      quickViewItem,
      setQuickViewItem,
      lastAdded,
      dismissToast,
    }),
    [
      lang,
      theme,
      toggleTheme,
      cartEntries,
      summary,
      getQty,
      addToCart,
      setQty,
      removeFromCart,
      clearCart,
      isCartOpen,
      quickViewItem,
      lastAdded,
      dismissToast,
    ]
  );

  return (
    <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error("useStore must be used inside StoreProvider");
  }
  return ctx;
}
