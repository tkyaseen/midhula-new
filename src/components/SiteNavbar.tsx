"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  ChevronDown,
  Images,
  LayoutGrid,
  MapPin,
  Menu,
  Moon,
  Search,
  Sun,
  X,
} from "lucide-react";
import {
  FARM_DATA,
  PHOTO_ITEM_COUNT,
  TOTAL_ITEM_COUNT,
  VENDOR_CATALOG_COUNT,
  type CategoryId,
  buildWhatsAppUrl,
  getCategoryCount,
} from "@/data/farmData";
import { FishBagIcon, PondRippleIcon, WhatsAppGlyph as MessageCircle } from "./BrandGlyphs";
import { ScrollFishPondBar } from "./ScrollFishPondBar";
import { SearchModal } from "./SearchModal";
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

const ALL_CAT_IDS: CategoryId[] = [
  "guppies",
  "swordtails",
  "platies",
  "betta",
  "zebra",
  "cichlids-angel",
  "shrimp-crayfish",
  "plants",
  "food-nets",
  "fry-edible",
];

export function SiteNavbar() {
  const pathname = usePathname();
  const { lang, setLang, theme, toggleTheme, totalUnits, setCartOpen, lastAdded } =
    useStore();

  const [menuOpen, setMenuOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const navWrapRef = useRef<HTMLDivElement | null>(null);
  const fishBtnRef = useRef<HTMLButtonElement | null>(null);
  const mobileBtnRef = useRef<HTMLButtonElement | null>(null);
  const hoverOpenedAtRef = useRef<number>(0);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenuOpen((wasOpen) => {
          if (wasOpen) fishBtnRef.current?.focus();
          return false;
        });
        setMobileOpen((wasOpen) => {
          if (wasOpen) mobileBtnRef.current?.focus();
          return false;
        });
      }
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen(true);
      }
    };
    const onClickOutside = (e: MouseEvent) => {
      if (
        navWrapRef.current &&
        !navWrapRef.current.contains(e.target as Node)
      ) {
        setMenuOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClickOutside);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClickOutside);
    };
  }, []);

  const waHref = buildWhatsAppUrl(FARM_DATA.hero.defaultWhatsappMessage);

  return (
    <>
      <header
        ref={navWrapRef}
        onMouseLeave={() => setMenuOpen(false)}
        className={`mfh-glass sticky top-0 z-40 border-b border-[var(--glass-border)] bg-[var(--bg-header)] transition-shadow duration-200 ${
          scrolled ? "shadow-[0_14px_38px_-14px_rgba(0,0,0,0.55)]" : ""
        }`}
      >
        {/* Single crisp row — zero double-bar clutter, high-opacity legibility */}
        <div className="mfh-container flex h-[62px] items-center gap-2 sm:gap-3 lg:h-[66px]">
          {/* Brand */}
          <Link
            href="/"
            className="flex shrink-0 items-center gap-2 text-[var(--text-primary)] transition-opacity hover:opacity-90"
            aria-label={FARM_DATA.business.name}
          >
            <Image
              src={FARM_DATA.business.logoPath}
              alt="Midhula Farm Hut logo"
              width={38}
              height={38}
              priority
              className="h-9 w-9 shrink-0 rounded-full ring-1 ring-[var(--glass-border-strong)]"
            />
            <span className="hidden font-[family-name:var(--font-heading)] text-[16.5px] font-bold tracking-[-0.01em] text-[var(--text-primary)] sm:inline lg:text-[17.5px]">
              Midhula Farm Hut
            </span>
            <span className="font-[family-name:var(--font-heading)] text-[15px] font-bold sm:hidden">
              Midhula
            </span>
          </Link>

          {/* Center single-layer navigation (desktop) */}
          <nav
            aria-label="Primary navigation"
            className="mx-auto hidden items-center gap-0.5 lg:flex xl:gap-1"
          >
            <button
              ref={fishBtnRef}
              type="button"
              onMouseEnter={() => {
                hoverOpenedAtRef.current = Date.now();
                setMenuOpen(true);
              }}
              onClick={() => {
                if (Date.now() - hoverOpenedAtRef.current < 550) {
                  setMenuOpen(true);
                  return;
                }
                setMenuOpen((m) => !m);
              }}
              aria-expanded={menuOpen}
              aria-controls="mfh-mega-menu"
              className={`inline-flex h-10 cursor-pointer items-center gap-1 rounded-[10px] px-3 text-[13.5px] font-semibold transition-colors ${
                menuOpen
                  ? "bg-[var(--glass-pill-hover)] text-[var(--accent-green-text)]"
                  : "text-[var(--text-secondary)] hover:bg-[var(--glass-pill)] hover:text-[var(--text-primary)]"
              }`}
            >
              <span>{lang === "ml" ? "ഇനങ്ങൾ" : "Fish"}</span>
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-200 ${
                  menuOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {[
              { href: "/catalogue", label: lang === "ml" ? "കാറ്റലോഗ്" : "Catalogue" },
              { href: "/gallery", label: lang === "ml" ? "ഗാലറി" : "Gallery" },
              { href: "/journey", label: lang === "ml" ? "യാത്ര" : "Pond to tank" },
              { href: "/#sec-guides", label: lang === "ml" ? "ഗൈഡുകൾ" : "Guides" },
              { href: "/about", label: lang === "ml" ? "ഓർഡർ & വിലാസം" : "Visit" },
            ].map((link) => {
              const active = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onMouseEnter={() => setMenuOpen(false)}
                  className={`relative inline-flex h-10 items-center rounded-[10px] px-2.5 text-[13.5px] transition-colors xl:px-3 ${
                    active
                      ? "bg-[var(--glass-pill-hover)] font-bold text-[var(--text-primary)]"
                      : "font-medium text-[var(--text-secondary)] hover:bg-[var(--glass-pill)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  {link.label}
                  {active && (
                    <motion.span
                      layoutId="nav-active-dot"
                      className="absolute inset-x-3 bottom-1 h-[2px] rounded-full bg-[var(--accent-primary)]"
                      transition={{ type: "spring", stiffness: 450, damping: 32 }}
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Right action cluster */}
          <div className="ml-auto flex shrink-0 items-center gap-1.5 sm:gap-2 lg:ml-0">
            {/* Search modal trigger (Cmd+K) */}
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search fish, plants and food"
              className="mfh-btn mfh-glass-pill inline-flex h-9.5 cursor-pointer items-center justify-center gap-2 rounded-[11px] px-2.5 text-[13px] font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] xl:min-w-[160px] xl:justify-between xl:px-3"
            >
              <span className="inline-flex items-center gap-1.5">
                <Search className="h-4 w-4 text-[var(--accent-aqua-text)]" />
                <span className="hidden xl:inline">
                  {lang === "ml" ? "തിരയൂ…" : "Search fish…"}
                </span>
              </span>
              <kbd className="hidden rounded-[5px] border border-[var(--glass-border-strong)] bg-[var(--bg-elevated)] px-1.5 py-0.5 font-sans text-[10px] font-semibold text-[var(--text-muted)] xl:inline">
                ⌘K
              </kbd>
            </button>

            {/* Theme toggle */}
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={
                theme === "dark"
                  ? FARM_DATA.nav.lightMode[lang]
                  : FARM_DATA.nav.darkMode[lang]
              }
              className="mfh-btn mfh-glass-pill inline-flex h-9.5 w-9.5 cursor-pointer items-center justify-center rounded-[11px] text-[var(--text-primary)]"
            >
              {theme === "dark" ? (
                <Sun className="h-4 w-4" />
              ) : (
                <Moon className="h-4 w-4" />
              )}
            </button>

            {/* EN / മല toggle */}
            <div
              role="group"
              aria-label="Language switch"
              className="flex items-center border-b border-[var(--border-strong)] pb-0.5 text-[11.5px] font-semibold sm:text-[12px]"
            >
              <button
                type="button"
                onClick={() => setLang("en")}
                aria-pressed={lang === "en"}
                className={`cursor-pointer px-1 py-1 transition-colors sm:px-1.5 ${
                  lang === "en"
                    ? "border-b-2 border-[var(--accent-primary)] text-[var(--text-primary)]"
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
                className={`cursor-pointer px-1 py-1 transition-colors sm:px-1.5 ${
                  lang === "ml"
                    ? "border-b-2 border-[var(--accent-primary)] text-[var(--text-primary)]"
                    : "border-b-2 border-transparent text-[var(--text-muted)]"
                }`}
              >
                മല
              </button>
            </div>

            {/* Oxygen Fish-Bag Cart trigger with reactive pulse */}
            <button
              key={lastAdded?.ts ?? "bag-static"}
              type="button"
              onClick={() => setCartOpen(true)}
              aria-label={`Open fish packing bag (${totalUnits} items)`}
              className={`mfh-btn mfh-btn-bag mfh-glass-pill relative inline-flex h-9.5 cursor-pointer items-center gap-1.5 rounded-[11px] px-2.5 text-[13px] font-semibold text-[var(--text-primary)] hover:border-[var(--accent-primary)] sm:px-3 ${
                lastAdded ? "mfh-bag-pulse" : ""
              }`}
            >
              <FishBagIcon className="mfh-icon-bag h-4.5 w-4.5 text-[var(--accent-aqua-text)]" />
              <span className="hidden sm:inline">
                {lang === "ml" ? "ബാഗ്" : "Bag"}
              </span>
              <AnimatePresence mode="popLayout">
                {totalUnits > 0 && (
                  <motion.span
                    key={totalUnits}
                    initial={{ scale: 0.4, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.4, opacity: 0 }}
                    transition={{ type: "spring", stiffness: 520, damping: 24 }}
                    className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-[var(--accent-primary)] px-1 font-mono text-[10.5px] font-bold tabular-nums text-[var(--accent-primary-ink)]"
                  >
                    {totalUnits}
                  </motion.span>
                )}
              </AnimatePresence>
            </button>

            {/* WhatsApp pill CTA */}
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp Midhula Farm Hut"
              className="mfh-pill-primary mfh-btn-wa hidden h-9.5 items-center gap-1.5 rounded-full px-4 text-[13px] font-semibold md:inline-flex"
            >
              <MessageCircle className="mfh-icon-wa h-4 w-4 shrink-0" />
              <span className="hidden xl:inline">{FARM_DATA.nav.whatsapp[lang]}</span>
            </a>

            {/* Mobile/tablet menu toggle */}
            <button
              ref={mobileBtnRef}
              type="button"
              onClick={() => setMobileOpen((p) => !p)}
              aria-expanded={mobileOpen}
              aria-controls="mfh-mobile-menu"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              className="mfh-btn-icon mfh-glass-pill inline-flex h-9.5 w-9.5 cursor-pointer items-center justify-center rounded-[11px] text-[var(--text-primary)] lg:hidden"
            >
              {mobileOpen ? (
                <X className="h-4 w-4" />
              ) : (
                <Menu className="h-4 w-4" />
              )}
            </button>
          </div>
        </div>

        {/* High-opacity frosted Mega-Dropdown: fade + 6px slide, 180ms open / 120ms close */}
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              id="mfh-mega-menu"
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0, transition: { duration: 0.18, ease: [0.22, 1, 0.36, 1] } }}
              exit={{ opacity: 0, y: -6, transition: { duration: 0.12, ease: [0.22, 1, 0.36, 1] } }}
              className="mfh-glass-strong absolute inset-x-0 top-[66px] z-50 border-y border-[var(--glass-border-strong)]"
            >
              <div className="mfh-container py-5">
                <div className="mb-3 flex items-center justify-between">
                  <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--text-muted)]">
                    {lang === "ml"
                      ? "വിഭാഗം തിരഞ്ഞെടുക്കൂ"
                      : "Browse all farm categories"}
                  </p>
                  <Link
                    href="/catalogue?catalog=1"
                    onClick={() => setMenuOpen(false)}
                    className="inline-flex items-center gap-1.5 text-[12.5px] font-bold text-[var(--accent-green-text)] hover:underline underline-offset-4"
                  >
                    <LayoutGrid className="h-3.5 w-3.5" />
                    <span>
                      {lang === "ml"
                        ? `വെണ്ടർ കാറ്റലോഗ് (${VENDOR_CATALOG_COUNT})`
                        : `Vendor catalogue (${VENDOR_CATALOG_COUNT})`}
                    </span>
                  </Link>
                </div>

                <div className="grid grid-cols-2 gap-2.5 lg:grid-cols-5">
                  {ALL_CAT_IDS.map((catId) => {
                    const cat = FARM_DATA.categories.find((c) => c.id === catId);
                    if (!cat) return null;
                    const thumb = CATEGORY_THUMBS[catId];
                    return (
                      <Link
                        key={cat.id}
                        href={`/catalogue?cat=${cat.id}`}
                        onClick={() => setMenuOpen(false)}
                        className="mfh-tile-lift mfh-clay-tile group flex items-center gap-3 rounded-[13px] border border-[var(--glass-border)] bg-[var(--bg-elevated)] p-2.5"
                      >
                        <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-[9px] bg-[var(--bg-surface)]">
                          {thumb ? (
                            <Image
                              src={thumb}
                              alt=""
                              fill
                              sizes="44px"
                              className="mfh-card-media object-cover"
                            />
                          ) : (
                            <div className="flex h-full w-full items-center justify-center text-[var(--accent-aqua-text)]">
                              <PondRippleIcon className="h-5 w-5" />
                            </div>
                          )}
                        </div>
                        <div className="min-w-0">
                          <p className="mfh-card-title truncate text-[13px] font-semibold text-[var(--text-primary)]">
                            {cat.label[lang]}
                          </p>
                          <p className="mfh-tile-count font-mono text-[11px] tabular-nums text-[var(--text-muted)]">
                            {getCategoryCount(cat.id)}{" "}
                            {lang === "ml" ? "ഇനങ്ങൾ" : "items"}
                          </p>
                        </div>
                      </Link>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Mobile / tablet clean opaque slide-down drawer: fade + 6px slide, 180ms / 120ms */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              id="mfh-mobile-menu"
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0, transition: { duration: 0.18, ease: [0.22, 1, 0.36, 1] } }}
              exit={{ opacity: 0, y: -6, transition: { duration: 0.12, ease: [0.22, 1, 0.36, 1] } }}
              className="mfh-glass-strong overflow-hidden border-t border-[var(--glass-border-strong)] lg:hidden"
            >
              <div className="grid grid-cols-2 gap-2.5 px-4 py-4">
                {[
                  { href: "/catalogue", icon: LayoutGrid, label: lang === "ml" ? `കാറ്റലോഗ് (${TOTAL_ITEM_COUNT})` : `Catalogue (${TOTAL_ITEM_COUNT})` },
                  { href: "/gallery", icon: Images, label: lang === "ml" ? `ഗാലറി (${PHOTO_ITEM_COUNT})` : `Gallery (${PHOTO_ITEM_COUNT})` },
                  { href: "/journey", icon: PondRippleIcon, label: lang === "ml" ? "കുളത്തിൽ നിന്ന് ടാങ്കിലേക്ക്" : "Pond to tank" },
                  { href: "/about", icon: MapPin, label: lang === "ml" ? "ഓർഡർ & വിലാസം" : "Order & visit" },
                ].map(({ href, icon: Icon, label }) => (
                  <Link
                    key={href}
                    href={href}
                    onClick={() => setMobileOpen(false)}
                    className="mfh-chip flex items-center gap-2 rounded-[12px] border border-[var(--glass-border)] bg-[var(--bg-elevated)] px-3 py-3 text-[13px] font-semibold text-[var(--text-primary)]"
                  >
                    <Icon className="h-4 w-4 shrink-0 text-[var(--accent-aqua-text)]" />
                    <span className="truncate">{label}</span>
                  </Link>
                ))}
                <Link
                  href="/catalogue?band=under100"
                  onClick={() => setMobileOpen(false)}
                  className="mfh-chip col-span-2 flex items-center justify-center gap-2 rounded-[12px] border border-[var(--accent-green)]/40 bg-[var(--accent-green)]/12 px-3 py-2.5 text-[13px] font-bold text-[var(--accent-green-text)]"
                >
                  <span>{lang === "ml" ? "₹100 വരെയുള്ള ഇനങ്ങൾ കാണൂ" : "Browse starter picks — ₹100 & under"}</span>
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Animated 2D swimming fish & water surface scroll tracker! */}
        <ScrollFishPondBar />
      </header>

      <SearchModal open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
