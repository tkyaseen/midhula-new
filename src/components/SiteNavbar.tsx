"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useScroll,
  useSpring,
} from "motion/react";
import {
  ChevronDown,
  Menu,
  Moon,
  Search,
  ShoppingBag,
  Sun,
  X,
  ArrowRight,
  MessageCircle,
  Images,
  Waves,
  MapPin,
  LayoutGrid,
} from "lucide-react";
import {
  FARM_DATA,
  type CategoryId,
  buildWhatsAppUrl,
} from "@/data/farmData";
import { useStore } from "./StoreProvider";

const CATEGORY_THUMBS: Partial<Record<CategoryId, string>> = {
  guppies: "/images/catalog/afr.webp",
  swordtails: "/images/catalog/pineapple-short-body-layertail-swordtail.webp",
  platies: "/images/catalog/midnight-platy.webp",
  zebra: "/images/catalog/parrot-green-vailtail-zebra.webp",
  betta: "/images/catalog/beeta.webp",
  "cichlids-angel": "/images/catalog/green-terror.webp",
  "shrimp-crayfish": "/images/catalog/pink-cray-fish.webp",
  plants: "/images/catalog/hygrophilla.webp",
  "food-nets": "/images/catalog/flakes-food.webp",
};

const FISH_CAT_IDS: CategoryId[] = [
  "guppies",
  "swordtails",
  "platies",
  "betta",
  "zebra",
  "cichlids-angel",
];

const MORE_CAT_IDS: CategoryId[] = [
  "shrimp-crayfish",
  "plants",
  "food-nets",
  "fry-edible",
];

export function SiteNavbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { lang, setLang, theme, toggleTheme, totalUnits, setCartOpen } =
    useStore();

  const [openMenu, setOpenMenu] = useState<"fish" | "more" | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchValue, setSearchValue] = useState("");
  const [searchFocused, setSearchFocused] = useState(false);

  const navWrapRef = useRef<HTMLDivElement | null>(null);
  const searchWrapRef = useRef<HTMLDivElement | null>(null);

  // Scroll progress hairline across the top of the viewport
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 260,
    damping: 34,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenMenu(null);
        setSearchFocused(false);
        setMobileOpen(false);
      }
    };
    const onClickOutside = (e: MouseEvent) => {
      if (
        searchWrapRef.current &&
        !searchWrapRef.current.contains(e.target as Node)
      ) {
        setSearchFocused(false);
      }
      if (
        navWrapRef.current &&
        !navWrapRef.current.contains(e.target as Node)
      ) {
        setOpenMenu(null);
      }
    };
    window.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClickOutside);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClickOutside);
    };
  }, []);

  const searchMatches = useMemo(() => {
    const q = searchValue.trim().toLowerCase();
    if (!q) return [];
    const tokens = q.split(/\s+/).filter(Boolean);
    return FARM_DATA.allItems
      .filter((item) => {
        const hay = [item.name, item.price ?? "", ...item.keywords]
          .join(" ")
          .toLowerCase();
        return tokens.every((t) => hay.includes(t));
      })
      .slice(0, 6);
  }, [searchValue]);

  const submitSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const q = searchValue.trim();
    setSearchFocused(false);
    setMobileOpen(false);
    if (q) {
      router.push(`/catalogue?q=${encodeURIComponent(q)}`);
    } else {
      router.push("/catalogue");
    }
  };

  const categoryCount = (id: CategoryId) =>
    FARM_DATA.allItems.filter((i) => i.category === id).length;

  const waHref = buildWhatsAppUrl(FARM_DATA.hero.defaultWhatsappMessage);

  return (
    <header
      ref={navWrapRef}
      className="mfh-glass sticky top-0 z-40 border-b border-[var(--border-subtle)] bg-[var(--bg-header)] transition-colors duration-200"
      onMouseLeave={() => setOpenMenu(null)}
    >
      {/* Animated scroll progress hairline matching MFH logo triad */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX }}
        className="pointer-events-none fixed inset-x-0 top-0 z-50 h-[2.5px] origin-left bg-gradient-to-r from-[#ab1076] via-[#0f8f11] to-[#3b4ff5]"
      />

      {/* Row 1: Brand + Flipkart-style Live Search + Controls + Cart */}
      <div className="mfh-container flex h-16 items-center gap-2.5 sm:gap-4">
        <Link
          href="/"
          className="flex shrink-0 items-center gap-2 text-[var(--text-primary)] transition-opacity hover:opacity-90"
          aria-label={FARM_DATA.business.name}
        >
          <Image
            src={FARM_DATA.business.logoPath}
            alt="Midhula Farm Hut logo"
            width={40}
            height={40}
            priority
            className="h-9 w-9 shrink-0 rounded-full ring-1 ring-[var(--border-strong)] sm:h-10 sm:w-10"
          />
          <div className="hidden leading-tight sm:block">
            <span className="block font-[family-name:var(--font-heading)] text-[17px] font-bold tracking-[-0.01em] text-[var(--text-primary)]">
              {FARM_DATA.business.name}
            </span>
            <span className="block text-[10px] font-medium tracking-wide text-[var(--text-muted)]">
              Thrissur · Kerala
            </span>
          </div>
          <span className="font-[family-name:var(--font-heading)] text-[15px] font-bold sm:hidden">
            Midhula
          </span>
        </Link>

        {/* Desktop Flipkart-style live search bar */}
        <div
          ref={searchWrapRef}
          className="relative hidden max-w-xl flex-1 md:block"
        >
          <form onSubmit={submitSearch} className="relative">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]" />
            <input
              type="search"
              value={searchValue}
              onFocus={() => setSearchFocused(true)}
              onChange={(e) => {
                setSearchValue(e.target.value);
                setSearchFocused(true);
              }}
              placeholder={
                lang === "ml"
                  ? "ഗപ്പി, ബെറ്റ, കോയി, ചെടി, ₹150… തിരയൂ"
                  : "Search guppy, betta, koi, swordtail, plant, moina…"
              }
              aria-label="Search fish, plants and food"
              className="h-10 w-full rounded-[8px] border border-[var(--border-subtle)] bg-[var(--bg-elevated)] pl-10 pr-4 text-[13.5px] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] transition-all focus:border-[var(--accent-magenta-bright)]"
            />
          </form>

          <AnimatePresence>
            {searchFocused && searchValue.trim().length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 6, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 4, scale: 0.98 }}
                transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-x-0 top-12 z-50 overflow-hidden rounded-[10px] border border-[var(--border-strong)] bg-[var(--bg-elevated)] shadow-[var(--shadow-pop)]"
              >
                {searchMatches.length === 0 ? (
                  <p className="px-4 py-4 text-[13px] text-[var(--text-muted)]">
                    {lang === "ml"
                      ? "ഫലങ്ങളൊന്നുമില്ല"
                      : `No quick matches for "${searchValue}"`}
                  </p>
                ) : (
                  <ul className="divide-y divide-[var(--border-subtle)]">
                    {searchMatches.map((item) => (
                      <li key={item.id}>
                        <Link
                          href={`/catalogue?q=${encodeURIComponent(item.name)}`}
                          onClick={() => setSearchFocused(false)}
                          className="flex items-center gap-3 px-3.5 py-2.5 transition-colors hover:bg-[var(--bg-elevated-2)]"
                        >
                          <div className="relative h-9 w-12 shrink-0 overflow-hidden rounded-[4px] bg-[var(--bg-surface)]">
                            {item.image ? (
                              <Image
                                src={item.image}
                                alt={item.name}
                                fill
                                sizes="48px"
                                className="object-cover"
                              />
                            ) : (
                              <div className="flex h-full w-full items-center justify-center text-[var(--text-muted)]">
                                <LayoutGrid className="h-3.5 w-3.5" />
                              </div>
                            )}
                          </div>
                          <div className="min-w-0 flex-1">
                            <p className="truncate text-[13px] font-semibold text-[var(--text-primary)]">
                              {item.name}
                            </p>
                            <p className="text-[11.5px] font-medium tabular-nums text-[var(--text-muted)]">
                              {item.price ?? FARM_DATA.fishSection.askPriceText[lang]}
                            </p>
                          </div>
                          <ArrowRight className="h-3.5 w-3.5 shrink-0 text-[var(--text-muted)]" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
                <button
                  type="button"
                  onClick={submitSearch}
                  className="flex w-full cursor-pointer items-center justify-center gap-1.5 border-t border-[var(--border-subtle)] bg-[var(--bg-surface)] py-2.5 text-[12.5px] font-semibold text-[var(--accent-magenta-text)] transition-colors hover:bg-[var(--bg-elevated-2)]"
                >
                  <span>
                    {lang === "ml"
                      ? `"${searchValue}" എല്ലാം കാണൂ`
                      : `View all results for "${searchValue}"`}
                  </span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Right controls */}
        <div className="ml-auto flex shrink-0 items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={
              theme === "dark"
                ? FARM_DATA.nav.lightMode[lang]
                : FARM_DATA.nav.darkMode[lang]
            }
            className="mfh-btn inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-[7px] border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-primary)] hover:border-[var(--border-strong)]"
          >
            {theme === "dark" ? (
              <Sun className="h-4 w-4" />
            ) : (
              <Moon className="h-4 w-4" />
            )}
          </button>

          <div
            role="group"
            aria-label="Language switch"
            className="flex items-center border-b border-[var(--border-strong)] pb-0.5 text-[12px] font-semibold"
          >
            <button
              type="button"
              onClick={() => setLang("en")}
              aria-pressed={lang === "en"}
              className={`cursor-pointer px-1.5 py-1 transition-colors ${
                lang === "en"
                  ? "border-b-2 border-[var(--accent-magenta-bright)] text-[var(--text-primary)]"
                  : "border-b-2 border-transparent text-[var(--text-muted)]"
              }`}
            >
              EN
            </button>
            <span className="text-[var(--text-muted)]/40">/</span>
            <button
              type="button"
              onClick={() => setLang("ml")}
              aria-pressed={lang === "ml"}
              className={`cursor-pointer px-1.5 py-1 transition-colors ${
                lang === "ml"
                  ? "border-b-2 border-[var(--accent-magenta-bright)] text-[var(--text-primary)]"
                  : "border-b-2 border-transparent text-[var(--text-muted)]"
              }`}
            >
              മല
            </button>
          </div>

          {/* Cart Button with Motion spring badge */}
          <button
            type="button"
            onClick={() => setCartOpen(true)}
            aria-label={`Open cart (${totalUnits} items)`}
            className="mfh-btn relative inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-[7px] border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2.5 text-[13px] font-semibold text-[var(--text-primary)] hover:border-[var(--accent-magenta-bright)] sm:px-3"
          >
            <ShoppingBag className="h-4 w-4" />
            <span className="hidden sm:inline">
              {lang === "ml" ? "കാർട്ട്" : "Cart"}
            </span>
            <AnimatePresence mode="popLayout">
              {totalUnits > 0 && (
                <motion.span
                  key={totalUnits}
                  initial={{ scale: 0.4, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.4, opacity: 0 }}
                  transition={{ type: "spring", stiffness: 520, damping: 24 }}
                  className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-[var(--accent-magenta-bright)] px-1 text-[11px] font-bold tabular-nums text-white"
                >
                  {totalUnits}
                </motion.span>
              )}
            </AnimatePresence>
          </button>

          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp Midhula Farm Hut"
            className="mfh-btn hidden h-9 items-center gap-1.5 rounded-[7px] bg-[var(--accent-green-btn)] px-3 text-[13px] font-semibold text-white hover:bg-[var(--accent-green-btn-hover)] sm:inline-flex"
          >
            <MessageCircle className="h-4 w-4" />
            <span>{FARM_DATA.nav.whatsapp[lang]}</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((p) => !p)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className="mfh-btn inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-[7px] border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-primary)] md:hidden"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" />
            ) : (
              <Menu className="h-4 w-4" />
            )}
          </button>
        </div>
      </div>

      {/* Row 2: Flipkart-style animated dropdown category & page bar (Desktop / Tablet) */}
      <div className="relative hidden border-t border-[var(--border-subtle)] md:block">
        <div className="mfh-container flex h-11 items-center gap-1 lg:gap-2">
          <button
            type="button"
            onMouseEnter={() => setOpenMenu("fish")}
            onClick={() => setOpenMenu((m) => (m === "fish" ? null : "fish"))}
            aria-expanded={openMenu === "fish"}
            className={`inline-flex h-full cursor-pointer items-center gap-1 px-3 text-[13px] font-semibold transition-colors ${
              openMenu === "fish"
                ? "text-[var(--accent-magenta-text)]"
                : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
            }`}
          >
            <span>{lang === "ml" ? "മത്സ്യ ഇനങ്ങൾ" : "Ornamental fish"}</span>
            <ChevronDown
              className={`h-3.5 w-3.5 transition-transform duration-200 ${
                openMenu === "fish" ? "rotate-180" : ""
              }`}
            />
          </button>

          <button
            type="button"
            onMouseEnter={() => setOpenMenu("more")}
            onClick={() => setOpenMenu((m) => (m === "more" ? null : "more"))}
            aria-expanded={openMenu === "more"}
            className={`inline-flex h-full cursor-pointer items-center gap-1 px-3 text-[13px] font-semibold transition-colors ${
              openMenu === "more"
                ? "text-[var(--accent-green-text)]"
                : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
            }`}
          >
            <span>
              {lang === "ml" ? "ചെടികൾ, തീറ്റ & കൂടുതൽ" : "Plants, food & more"}
            </span>
            <ChevronDown
              className={`h-3.5 w-3.5 transition-transform duration-200 ${
                openMenu === "more" ? "rotate-180" : ""
              }`}
            />
          </button>

          <span className="mx-1 h-4 w-px bg-[var(--border-subtle)]" />

          {[
            { href: "/catalogue", label: lang === "ml" ? "എല്ലാ വിലകളും" : "Full catalogue" },
            { href: "/gallery", label: lang === "ml" ? "ഗാലറി" : "Gallery" },
            { href: "/journey", label: lang === "ml" ? "കുളത്തിൽ നിന്ന് ടാങ്കിലേക്ക്" : "Pond to tank" },
            { href: "/about", label: lang === "ml" ? "ഫാമും വിലാസവും" : "About & visit" },
          ].map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                onMouseEnter={() => setOpenMenu(null)}
                className={`relative inline-flex h-full items-center px-3 text-[13px] font-medium transition-colors ${
                  active
                    ? "font-semibold text-[var(--text-primary)]"
                    : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                }`}
              >
                {link.label}
                {active && (
                  <motion.span
                    layoutId="nav-active-bar"
                    className="absolute inset-x-3 bottom-0 h-[2.5px] rounded-t-full bg-[var(--accent-magenta-bright)]"
                    transition={{ type: "spring", stiffness: 450, damping: 32 }}
                  />
                )}
              </Link>
            );
          })}

          <Link
            href="/catalogue?catalog=1"
            onMouseEnter={() => setOpenMenu(null)}
            className="ml-auto inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-[var(--accent-green-text)] hover:underline underline-offset-4"
          >
            <LayoutGrid className="h-3.5 w-3.5" />
            <span>
              {lang === "ml"
                ? "വെണ്ടർ കാറ്റലോഗ് (75)"
                : "Vendor catalogue (75)"}
            </span>
          </Link>
        </div>

        {/* Flipkart-style spring animated Mega-Dropdown panel */}
        <AnimatePresence>
          {openMenu && (
            <motion.div
              key={openMenu}
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-x-0 top-full z-40 border-b border-[var(--border-strong)] bg-[var(--bg-elevated)] shadow-[var(--shadow-pop)]"
            >
              <div className="mfh-container py-5">
                <div className="grid grid-cols-3 gap-3 lg:grid-cols-6">
                  {(openMenu === "fish" ? FISH_CAT_IDS : MORE_CAT_IDS).map(
                    (catId, i) => {
                      const cat = FARM_DATA.categories.find(
                        (c) => c.id === catId
                      );
                      if (!cat) return null;
                      const thumb = CATEGORY_THUMBS[catId];
                      return (
                        <motion.div
                          key={cat.id}
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: i * 0.03, duration: 0.2 }}
                        >
                          <Link
                            href={`/catalogue?cat=${cat.id}`}
                            onClick={() => setOpenMenu(null)}
                            className="group flex items-center gap-3 rounded-[10px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-2.5 transition-all hover:border-[var(--accent-magenta-bright)] hover:bg-[var(--bg-elevated-2)]"
                          >
                            <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-[8px] bg-[var(--bg-elevated)]">
                              {thumb ? (
                                <Image
                                  src={thumb}
                                  alt={cat.label[lang]}
                                  fill
                                  sizes="48px"
                                  className="object-cover transition-transform duration-300 group-hover:scale-110"
                                />
                              ) : (
                                <div className="flex h-full w-full items-center justify-center text-[var(--text-muted)]">
                                  <LayoutGrid className="h-5 w-5" />
                                </div>
                              )}
                            </div>
                            <div className="min-w-0">
                              <p className="truncate text-[13px] font-semibold text-[var(--text-primary)]">
                                {cat.label[lang]}
                              </p>
                              <p className="text-[11px] tabular-nums text-[var(--text-muted)]">
                                {categoryCount(cat.id)}{" "}
                                {lang === "ml" ? "ഇനങ്ങൾ" : "items"}
                              </p>
                            </div>
                          </Link>
                        </motion.div>
                      );
                    }
                  )}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Mobile slide-down drawer with search & full multi-page links */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-[var(--border-subtle)] bg-[var(--bg-elevated)] md:hidden"
          >
            <div className="space-y-4 px-4 py-4">
              <form onSubmit={submitSearch} className="relative">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]" />
                <input
                  type="search"
                  value={searchValue}
                  onChange={(e) => setSearchValue(e.target.value)}
                  placeholder={
                    lang === "ml"
                      ? "ഗപ്പി, ബെറ്റ, ₹150… തിരയൂ"
                      : "Search fish, plants, ₹150…"
                  }
                  className="h-10 w-full rounded-[8px] border border-[var(--border-strong)] bg-[var(--bg-surface)] pl-9 pr-3 text-[14px] text-[var(--text-primary)]"
                />
              </form>

              <div className="grid grid-cols-2 gap-2">
                {[
                  { href: "/catalogue", icon: LayoutGrid, label: lang === "ml" ? "കാറ്റലോഗ്" : "Full catalogue" },
                  { href: "/gallery", icon: Images, label: lang === "ml" ? "ഗാലറി" : "Gallery" },
                  { href: "/journey", icon: Waves, label: lang === "ml" ? "യാത്ര" : "Pond to tank" },
                  { href: "/about", icon: MapPin, label: lang === "ml" ? "ഫാമും വിലാസവും" : "About & visit" },
                ].map(({ href, icon: Icon, label }) => (
                  <Link
                    key={href}
                    href={href}
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center gap-2 rounded-[8px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-2.5 text-[13px] font-semibold text-[var(--text-primary)]"
                  >
                    <Icon className="h-4 w-4 text-[var(--accent-magenta-text)]" />
                    <span>{label}</span>
                  </Link>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
