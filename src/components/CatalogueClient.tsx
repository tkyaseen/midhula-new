"use client";

import { useSearchParams } from "next/navigation";
import { useMemo, useState } from "react";
import { motion } from "motion/react";
import {
  ArrowUpDown,
  ArrowUpRight,
  LayoutGrid,
  Search,
  Tag,
  X,
} from "lucide-react";
import { WhatsAppGlyph as MessageCircle } from "./BrandGlyphs";
import {
  FARM_DATA,
  type CategoryId,
  buildWhatsAppUrl,
} from "@/data/farmData";
import {
  type PriceBand,
  getSortablePrice,
  matchesPriceBand,
} from "@/lib/cartUtils";
import { ProductCard } from "./ProductCard";
import { SpotlightCard } from "./SpotlightCard";
import { useStore } from "./StoreProvider";

type SortMode = "featured" | "price-asc" | "price-desc" | "name-asc";

const PRICE_BANDS: { id: PriceBand; en: string; ml: string }[] = [
  { id: "all", en: "All prices", ml: "എല്ലാ വിലകളും" },
  { id: "under100", en: "₹100 & under", ml: "₹100 വരെ" },
  { id: "101-250", en: "₹101–₹250", ml: "₹101–₹250" },
  { id: "over250", en: "₹250+", ml: "₹250+" },
];

export function CatalogueClient() {
  const { lang } = useStore();
  const params = useSearchParams();

  const initialCat = params.get("cat") as CategoryId | null;
  const validInitialCat: CategoryId | "all" =
    initialCat && FARM_DATA.categories.some((c) => c.id === initialCat)
      ? initialCat
      : "all";

  const rawBand = params.get("band") as PriceBand | null;
  const validInitialBand: PriceBand =
    rawBand && PRICE_BANDS.some((b) => b.id === rawBand) ? rawBand : "all";

  const [selectedCat, setSelectedCat] = useState<CategoryId | "all">(
    validInitialCat
  );
  const [priceBand, setPriceBand] = useState<PriceBand>(validInitialBand);
  const [query, setQuery] = useState(params.get("q") ?? "");
  const [photosOnly, setPhotosOnly] = useState(false);
  const [catalogOnly, setCatalogOnly] = useState(params.get("catalog") === "1");
  const [pricedOnly, setPricedOnly] = useState(false);
  const [sortMode, setSortMode] = useState<SortMode>("featured");

  const categoryMap = useMemo(() => {
    const m = new Map<CategoryId, (typeof FARM_DATA.categories)[number]>();
    for (const c of FARM_DATA.categories) m.set(c.id, c);
    return m;
  }, []);

  const filtered = useMemo(() => {
    const norm = query.trim().toLowerCase();
    const tokens = norm ? norm.split(/\s+/).filter(Boolean) : [];

    const matches = FARM_DATA.allItems.filter((item) => {
      if (selectedCat !== "all" && item.category !== selectedCat) return false;
      if (photosOnly && !item.image) return false;
      if (catalogOnly && !item.inVendorCatalog) return false;
      if (pricedOnly && !item.price) return false;
      if (!matchesPriceBand(item.price, priceBand)) return false;

      if (tokens.length === 0) return true;
      const cat = categoryMap.get(item.category);
      const hay = [
        item.name,
        item.price ?? "",
        item.catalogNote?.en ?? "",
        item.catalogNote?.ml ?? "",
        cat?.label.en ?? "",
        cat?.label.ml ?? "",
        ...(cat?.keywords ?? []),
        ...item.keywords,
      ]
        .join(" ")
        .toLowerCase();
      return tokens.every((t) => hay.includes(t));
    });

    if (sortMode === "price-asc") {
      return [...matches].sort(
        (a, b) => getSortablePrice(a.price) - getSortablePrice(b.price)
      );
    }
    if (sortMode === "price-desc") {
      return [...matches].sort((a, b) => {
        const pa = getSortablePrice(a.price);
        const pb = getSortablePrice(b.price);
        if (!Number.isFinite(pa) && !Number.isFinite(pb)) return 0;
        if (!Number.isFinite(pa)) return 1;
        if (!Number.isFinite(pb)) return -1;
        return pb - pa;
      });
    }
    if (sortMode === "name-asc") {
      return [...matches].sort((a, b) => a.name.localeCompare(b.name));
    }
    return matches;
  }, [
    categoryMap,
    catalogOnly,
    photosOnly,
    priceBand,
    pricedOnly,
    query,
    selectedCat,
    sortMode,
  ]);

  const hasFilters =
    selectedCat !== "all" ||
    priceBand !== "all" ||
    query.trim().length > 0 ||
    photosOnly ||
    catalogOnly ||
    pricedOnly;

  const clearAll = () => {
    setSelectedCat("all");
    setPriceBand("all");
    setQuery("");
    setPhotosOnly(false);
    setCatalogOnly(false);
    setPricedOnly(false);
    setSortMode("featured");
  };

  const bulkQuoteUrl = buildWhatsAppUrl(
    "Hi Midhula Farm Hut, I am looking for a bulk / wholesale or custom fish order. Please share current availability and rates."
  );

  return (
    <div className="mfh-ambient-canvas min-h-[75vh] py-8 sm:py-12">
      <div className="mfh-container">
        {/* Page Header + Direct Vendor Catalogue Link */}
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <h1 className="font-[family-name:var(--font-heading)] text-[clamp(1.75rem,3.6vw,3rem)] font-bold leading-tight text-[var(--text-primary)]">
              {FARM_DATA.fishSection.heading[lang]}
            </h1>
            <p className="mt-1.5 max-w-2xl text-[14.5px] text-[var(--text-muted)]">
              {lang === "ml"
                ? "വിലയോ നിറമോ മലയാളം/ഇംഗ്ലീഷ് പേരോ ഉപയോഗിച്ച് തിരയൂ. കാർട്ടിൽ ചേർത്ത് എല്ലാം ഒന്നിച്ച് ഓർഡർ ചെയ്യാം."
                : "Search by variety, colour, price or Malayalam keywords. Add multiple items and checkout together on WhatsApp."}
            </p>
          </div>

          <a
            href={buildWhatsAppUrl(FARM_DATA.hero.catalogWhatsappMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="mfh-pill-primary inline-flex h-10.5 shrink-0 items-center justify-center gap-2 rounded-full px-5 text-[13.5px] font-semibold"
          >
            <MessageCircle className="h-4 w-4" />
            <span>{FARM_DATA.vendorCatalog.cta[lang]}</span>
          </a>
        </div>

        {/* Clean matte filter dock */}
        <div className="mt-6 rounded-[18px] border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-3.5 sm:p-4">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={FARM_DATA.fishSection.searchPlaceholder[lang]}
                aria-label="Search full catalogue"
                className="h-11 w-full rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] pl-10 pr-10 text-[14px] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-primary)]"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 flex h-7 w-7 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full text-[var(--text-muted)] hover:bg-[var(--bg-elevated-2)]"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <label className="relative inline-flex h-10 items-center">
                <ArrowUpDown className="pointer-events-none absolute left-3 h-3.5 w-3.5 text-[var(--text-muted)]" />
                <select
                  value={sortMode}
                  onChange={(e) => setSortMode(e.target.value as SortMode)}
                  aria-label="Sort products"
                  className="h-10 cursor-pointer rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] pl-8 pr-3.5 text-[13px] font-medium text-[var(--text-primary)]"
                >
                  <option value="featured">{lang === "ml" ? "പ്രധാനപ്പെട്ടവ" : "Sort: Featured"}</option>
                  <option value="price-asc">{lang === "ml" ? "വില: കുറഞ്ഞത്" : "Price: Low → High"}</option>
                  <option value="price-desc">{lang === "ml" ? "വില: കൂടിയത്" : "Price: High → Low"}</option>
                  <option value="name-asc">{lang === "ml" ? "പേര്: A–Z" : "Name: A–Z"}</option>
                </select>
              </label>

              <button
                type="button"
                onClick={() => setPhotosOnly((v) => !v)}
                aria-pressed={photosOnly}
                className={`mfh-btn h-10 cursor-pointer rounded-full border px-3.5 text-[12.5px] font-medium ${
                  photosOnly
                    ? "border-[var(--accent-primary)] bg-[var(--accent-primary)] font-semibold text-[var(--accent-primary-ink)]"
                    : "border-[var(--border-subtle)] bg-[var(--glass-pill)] text-[var(--text-secondary)] hover:border-[var(--border-strong)]"
                }`}
              >
                {FARM_DATA.fishSection.photosOnlyLabel[lang]}
              </button>

              <button
                type="button"
                onClick={() => setCatalogOnly((v) => !v)}
                aria-pressed={catalogOnly}
                className={`mfh-btn inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-full border px-3.5 text-[12.5px] font-medium ${
                  catalogOnly
                    ? "border-[var(--accent-primary)] bg-[var(--accent-primary)] font-semibold text-[var(--accent-primary-ink)]"
                    : "border-[var(--border-subtle)] bg-[var(--glass-pill)] text-[var(--text-secondary)] hover:border-[var(--border-strong)]"
                }`}
              >
                <LayoutGrid className="h-3.5 w-3.5" />
                <span>{FARM_DATA.fishSection.catalogOnlyLabel[lang]}</span>
              </button>

              <button
                type="button"
                onClick={() => setPricedOnly((v) => !v)}
                aria-pressed={pricedOnly}
                className={`mfh-btn h-10 cursor-pointer rounded-full border px-3.5 text-[12.5px] font-medium ${
                  pricedOnly
                    ? "border-[var(--accent-primary)] bg-[var(--accent-primary)] font-semibold text-[var(--accent-primary-ink)]"
                    : "border-[var(--border-subtle)] bg-[var(--glass-pill)] text-[var(--text-secondary)] hover:border-[var(--border-strong)]"
                }`}
              >
                {lang === "ml" ? "വിലയുള്ളവ" : "Priced only"}
              </button>
            </div>
          </div>

          {/* Price-band pills row */}
          <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-[var(--border-subtle)] pt-3">
            <span className="inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
              <Tag className="h-3 w-3" />
              {lang === "ml" ? "വില:" : "Price:"}
            </span>
            {PRICE_BANDS.map((band) => {
              const active = priceBand === band.id;
              return (
                <button
                  key={band.id}
                  type="button"
                  onClick={() => setPriceBand(band.id)}
                  aria-pressed={active}
                  className={`cursor-pointer rounded-full border px-3 py-1 text-[12px] font-medium transition-colors ${
                    active
                      ? "border-[var(--accent-primary)] bg-[var(--accent-primary)] font-semibold text-[var(--accent-primary-ink)]"
                      : "border-[var(--border-subtle)] bg-[var(--glass-pill)] text-[var(--text-secondary)] hover:border-[var(--border-strong)]"
                  }`}
                >
                  {band[lang]}
                </button>
              );
            })}

            {hasFilters && (
              <button
                type="button"
                onClick={clearAll}
                className="ml-auto cursor-pointer px-2 text-[12.5px] font-semibold text-[var(--accent-green-text)] underline underline-offset-4"
              >
                {FARM_DATA.fishSection.clearSearch[lang]}
              </button>
            )}
          </div>
        </div>

        {/* Category Tabs with animated layoutId underline */}
        <div className="mt-6 border-b border-[var(--border-subtle)]">
          <div className="no-scrollbar flex gap-4 overflow-x-auto pb-0 sm:gap-6">
            {[
              { id: "all" as const, label: FARM_DATA.fishSection.allLabel[lang], count: FARM_DATA.allItems.length },
              ...FARM_DATA.categories.map((c) => ({
                id: c.id,
                label: c.label[lang],
                count: FARM_DATA.allItems.filter((i) => i.category === c.id).length,
              })),
            ].map((tab) => {
              const active = selectedCat === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setSelectedCat(tab.id)}
                  className={`relative shrink-0 cursor-pointer whitespace-nowrap pb-3 pt-1 text-[13.5px] font-semibold transition-colors ${
                    active
                      ? "text-[var(--text-primary)]"
                      : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  <span>{tab.label}</span>{" "}
                  <span className="text-[11.5px] tabular-nums opacity-65">
                    {tab.count}
                  </span>
                  {active && (
                    <motion.span
                      layoutId="catalogue-tab-underline"
                      className="absolute inset-x-0 bottom-0 h-[2.5px] rounded-t-full bg-[var(--accent-magenta-bright)]"
                      transition={{ type: "spring", stiffness: 450, damping: 32 }}
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Result count */}
        <p className="mt-4 text-[13px] font-medium tabular-nums text-[var(--text-muted)]">
          {FARM_DATA.fishSection.showingLabel[lang]}{" "}
          <strong className="text-[var(--text-primary)]">{filtered.length}</strong>{" "}
          / {FARM_DATA.allItems.length} {FARM_DATA.fishSection.itemsLabel[lang]}
        </p>

        {/* Fluid grid: 2 -> 3 -> 4 -> 5 -> 6 across phone to TV */}
        {filtered.length === 0 ? (
          <div className="mfh-glass-card mt-8 rounded-[20px] px-5 py-14 text-center">
            <h2 className="font-[family-name:var(--font-heading)] text-xl font-bold">
              {FARM_DATA.fishSection.noResultsTitle[lang]}
            </h2>
            <p className="mx-auto mt-2 max-w-md text-[14px] text-[var(--text-muted)]">
              {FARM_DATA.fishSection.noResultsBody[lang]}
            </p>
            <button
              type="button"
              onClick={clearAll}
              className="mfh-btn mt-5 h-10 cursor-pointer rounded-[10px] bg-[var(--accent-magenta)] px-5 text-[13.5px] font-semibold text-white"
            >
              {FARM_DATA.fishSection.clearSearch[lang]}
            </button>
          </div>
        ) : (
          <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4 xl:gap-5 2xl:grid-cols-5 min-[2100px]:grid-cols-6">
            {filtered.map((item) => (
              <ProductCard key={item.id} item={item} />
            ))}
          </div>
        )}

        {/* Bottom Lead Capture Strip */}
        <SpotlightCard
          spotColor="rgba(15, 143, 17, 0.16)"
          className="mt-10 p-6 sm:flex sm:items-center sm:justify-between sm:gap-6 sm:p-8"
        >
          <div className="relative z-10 max-w-xl">
            <h2 className="font-[family-name:var(--font-heading)] text-[clamp(1.3rem,2.4vw,1.85rem)] font-bold leading-tight text-[var(--text-primary)]">
              {lang === "ml"
                ? "ബൾക്ക് ഓർഡർ, കുഞ്ഞുങ്ങൾ, ഭക്ഷ്യ മത്സ്യം വേണോ?"
                : "Need bulk pairs, fry or edible fish?"}
            </h2>
            <p className="mt-1.5 text-[14px] text-[var(--text-muted)]">
              {FARM_DATA.fishSection.priceDisclaimer[lang]}
            </p>
          </div>

          <a
            href={bulkQuoteUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mfh-pill-primary relative z-10 mt-4 inline-flex h-11.5 shrink-0 items-center justify-center gap-2 rounded-full px-5 text-[14px] font-semibold sm:mt-0"
          >
            <MessageCircle className="h-4.5 w-4.5" />
            <span>{lang === "ml" ? "ക്വോട്ട് ചോദിക്കൂ" : "Request custom quote"}</span>
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </SpotlightCard>
      </div>
    </div>
  );
}
