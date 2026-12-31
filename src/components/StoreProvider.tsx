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
const itemQtyListeners = new Map<string, Set<() => void>>();

let cachedCartRaw: string | null = null;
let cachedCartMap: CartMap = {};

function readCartMap(): CartMap {
  if (typeof window === "undefined") return {};
  let raw = "{}";
  try {
    raw = localStorage.getItem(CART_STORAGE_KEY) || "{}";
  } catch {
    raw = "{}";
  }
  if (raw === cachedCartRaw) return cachedCartMap;
  cachedCartRaw = raw;
  try {
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object") {
      cachedCartMap = {};
    } else {
      const clean: CartMap = {};
      for (const [k, v] of Object.entries(parsed)) {
        if (typeof v === "number" && Number.isInteger(v) && v > 0) {
          clean[k] = Math.min(v, 99);
        }
      }
      cachedCartMap = clean;
    }
  } catch {
    cachedCartMap = {};
  }
  return cachedCartMap;
}

function readCartFromStorage(): string {
  try {
    return localStorage.getItem(CART_STORAGE_KEY) || "{}";
  } catch {
    return "{}";
  }
}

function notifyCartChange(changedId?: string) {
  cachedCartRaw = null;
  if (changedId) {
    itemQtyListeners.get(changedId)?.forEach((cb) => cb());
  } else {
    itemQtyListeners.forEach((set) => set.forEach((cb) => cb()));
  }
  cartListeners.forEach((cb) => cb());
}

function writeCartToStorage(map: CartMap, changedId?: string) {
  try {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(map));
  } catch {
    // Ignore restricted storage errors
  }
  notifyCartChange(changedId);
}

let storageBound = false;
function ensureStorageListener() {
  if (storageBound || typeof window === "undefined") return;
  storageBound = true;
  window.addEventListener("storage", (e: StorageEvent) => {
    if (e.key === CART_STORAGE_KEY) notifyCartChange();
  });
}

function subscribeCart(cb: () => void) {
  ensureStorageListener();
  cartListeners.add(cb);
  return () => {
    cartListeners.delete(cb);
  };
}

function subscribeItemQty(id: string, cb: () => void) {
  ensureStorageListener();
  let set = itemQtyListeners.get(id);
  if (!set) {
    set = new Set();
    itemQtyListeners.set(id, set);
  }
  set.add(cb);
  return () => {
    const s = itemQtyListeners.get(id);
    if (!s) return;
    s.delete(cb);
    if (s.size === 0) itemQtyListeners.delete(id);
  };
}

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

export interface LastAddedNotice {
  item: FishItem;
  qty: number;
  ts: number;
}

/**
 * Isolated per-item quantity hook so adding/updating ONE item never re-renders
 * the other 141 ProductCards in the catalogue grid.
 */
export function useCartQty(id: string): number {
  const subscribe = useCallback(
    (cb: () => void) => subscribeItemQty(id, cb),
    [id]
  );
  const getSnapshot = useCallback(() => readCartMap()[id] ?? 0, [id]);
  return useSyncExternalStore(subscribe, getSnapshot, () => 0);
}

interface ActionsContextValue {
  lang: Lang;
  setLang: (next: Lang) => void;
  addToCart: (id: string, delta?: number) => void;
  setQty: (id: string, qty: number) => void;
  removeFromCart: (id: string) => void;
  clearCart: () => void;
  setCartOpen: (open: boolean) => void;
  setQuickViewItem: (item: FishItem | null) => void;
  dismissToast: () => void;
}

interface StoreContextValue extends ActionsContextValue {
  theme: ThemeMode;
  toggleTheme: () => void;
  cartEntries: CartEntry[];
  totalUnits: number;
  subtotal: number;
  unpricedOrRangeCount: number;
  missingUnitCount: number;
  getQty: (id: string) => number;
  isCartOpen: boolean;
  quickViewItem: FishItem | null;
  lastAdded: LastAddedNotice | null;
}

const ActionsContext = createContext<ActionsContextValue | null>(null);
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

  const cartMap = useMemo<CartMap>(() => {
    try {
      const parsed = JSON.parse(rawCart);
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
  }, [rawCart]);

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

  const setQty = useCallback((id: string, qty: number) => {
    const next = { ...readCartMap() };
    if (qty <= 0) delete next[id];
    else next[id] = Math.min(99, qty);
    writeCartToStorage(next, id);
  }, []);

  const dismissToast = useCallback(() => setLastAdded(null), []);

  const addToCart = useCallback(
    (id: string, delta = 1) => {
      const next = { ...readCartMap() };
      const current = next[id] ?? 0;
      const updated = current + delta;
      if (updated <= 0) delete next[id];
      else next[id] = Math.min(99, updated);
      writeCartToStorage(next, id);
      if (delta > 0) {
        const item = itemById.get(id);
        if (item) setLastAdded({ item, qty: next[id], ts: Date.now() });
      }
    },
    [itemById]
  );

  const removeFromCart = useCallback((id: string) => {
    const next = { ...readCartMap() };
    delete next[id];
    writeCartToStorage(next, id);
  }, []);

  const clearCart = useCallback(() => {
    writeCartToStorage({});
    setLastAdded(null);
  }, []);

  // Stable actions context: does NOT change when cart items, drawer, or toast change
  const actionsValue = useMemo<ActionsContextValue>(
    () => ({
      lang,
      setLang,
      addToCart,
      setQty,
      removeFromCart,
      clearCart,
      setCartOpen,
      setQuickViewItem,
      dismissToast,
    }),
    [lang, addToCart, setQty, removeFromCart, clearCart, dismissToast]
  );

  const value = useMemo<StoreContextValue>(
    () => ({
      ...actionsValue,
      theme,
      toggleTheme,
      cartEntries,
      totalUnits: summary.totalUnits,
      subtotal: summary.subtotal,
      unpricedOrRangeCount: summary.unpricedOrRangeCount,
      missingUnitCount: summary.missingUnitCount,
      getQty,
      isCartOpen,
      quickViewItem,
      lastAdded,
    }),
    [
      actionsValue,
      theme,
      toggleTheme,
      cartEntries,
      summary,
      getQty,
      isCartOpen,
      quickViewItem,
      lastAdded,
    ]
  );

  return (
    <ActionsContext.Provider value={actionsValue}>
      <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
    </ActionsContext.Provider>
  );
}

export function useStoreActions() {
  const ctx = useContext(ActionsContext);
  if (!ctx) {
    throw new Error("useStoreActions must be used inside StoreProvider");
  }
  return ctx;
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error("useStore must be used inside StoreProvider");
  }
  return ctx;
}
