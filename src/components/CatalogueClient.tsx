"use client";

import { useSearchParams } from "next/navigation";
import { useMemo, useState } from "react";
import { motion } from "motion/react";
import {
  ArrowUpDown,
  LayoutGrid,
  MessageCircle,
  Search,
  X,
} from "lucide-react";
import {
  FARM_DATA,
  type CategoryId,
  buildWhatsAppUrl,
} from "@/data/farmData";
import { getSortablePrice } from "@/lib/cartUtils";
import { ProductCard } from "./ProductCard";
import { useStore } from "./StoreProvider";

type SortMode = "featured" | "price-asc" | "price-desc" | "name-asc";

export function CatalogueClient() {
  const { lang } = useStore();
  const params = useSearchParams();

  const initialCat = params.get("cat") as CategoryId | null;
  const validInitialCat: CategoryId | "all" =
    initialCat && FARM_DATA.categories.some((c) => c.id === initialCat)
      ? initialCat
      : "all";

  const [selectedCat, setSelectedCat] = useState<CategoryId | "all">(
    validInitialCat
  );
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
  }, [categoryMap, catalogOnly, photosOnly, pricedOnly, query, selectedCat, sortMode]);

  const hasFilters =
    selectedCat !== "all" ||
    query.trim().length > 0 ||
    photosOnly ||
    catalogOnly ||
    pricedOnly;

  const clearAll = () => {
    setSelectedCat("all");
    setQuery("");
    setPhotosOnly(false);
    setCatalogOnly(false);
    setPricedOnly(false);
    setSortMode("featured");
  };

  return (
    <div className="mfh-carbon-grid min-h-[75vh] bg-[var(--bg-page)] py-8 sm:py-12">
      <div className="mfh-container">
        {/* Page Header + Direct Vendor Catalogue Link */}
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <h1 className="font-[family-name:var(--font-heading)] text-[clamp(1.75rem,3.6vw,3rem)] font-bold leading-tight text-[var(--text-primary)]">
              {FARM_DATA.fishSection.heading[lang]}
            </h1>
            <p className="mt-1.5 max-w-2xl text-[14.5px] text-[var(--text-muted)]">
              {FARM_DATA.fishSection.intro[lang]}
            </p>
          </div>

          <a
            href={buildWhatsAppUrl(FARM_DATA.hero.catalogWhatsappMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="mfh-btn inline-flex h-10 shrink-0 items-center justify-center gap-2 rounded-[8px] bg-[var(--accent-green-btn)] px-4 text-[13.5px] font-semibold text-white hover:bg-[var(--accent-green-btn-hover)]"
          >
            <MessageCircle className="h-4 w-4" />
            <span>{FARM_DATA.vendorCatalog.cta[lang]}</span>
          </a>
        </div>

        {/* Search + Sort + Filter Controls */}
        <div className="mt-6 flex flex-col gap-3 lg:flex-row lg:items-center">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={FARM_DATA.fishSection.searchPlaceholder[lang]}
              aria-label="Search full catalogue"
              className="h-11 w-full rounded-[9px] border border-[var(--border-strong)] bg-[var(--bg-elevated)] pl-10 pr-10 text-[14.5px] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-magenta-bright)]"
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
                className="h-10 cursor-pointer rounded-[8px] border border-[var(--border-subtle)] bg-[var(--bg-elevated)] pl-8 pr-3 text-[13px] font-semibold text-[var(--text-primary)]"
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
              className={`mfh-btn h-10 cursor-pointer rounded-[8px] border px-3 text-[12.5px] font-semibold ${
                photosOnly
                  ? "border-[#0f8f11] bg-[#0b7a0e] text-white"
                  : "border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-secondary)]"
              }`}
            >
              {FARM_DATA.fishSection.photosOnlyLabel[lang]}
            </button>

            <button
              type="button"
              onClick={() => setCatalogOnly((v) => !v)}
              aria-pressed={catalogOnly}
              className={`mfh-btn inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-[8px] border px-3 text-[12.5px] font-semibold ${
                catalogOnly
                  ? "border-[var(--accent-magenta)] bg-[var(--accent-magenta)] text-white"
                  : "border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-secondary)]"
              }`}
            >
              <LayoutGrid className="h-3.5 w-3.5" />
              <span>{FARM_DATA.fishSection.catalogOnlyLabel[lang]}</span>
            </button>

            <button
              type="button"
              onClick={() => setPricedOnly((v) => !v)}
              aria-pressed={pricedOnly}
              className={`mfh-btn h-10 cursor-pointer rounded-[8px] border px-3 text-[12.5px] font-semibold ${
                pricedOnly
                  ? "border-[#3b4ff5] bg-[#111e9a] text-white"
                  : "border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-secondary)]"
              }`}
            >
              {lang === "ml" ? "വിലയുള്ളവ" : "Priced only"}
            </button>

            {hasFilters && (
              <button
                type="button"
                onClick={clearAll}
                className="cursor-pointer px-2 text-[13px] font-semibold text-[var(--accent-magenta-text)] underline underline-offset-4"
              >
                {FARM_DATA.fishSection.clearSearch[lang]}
              </button>
            )}
          </div>
        </div>

        {/* Category Tabs with animated layoutId underline */}
        <div className="mt-5 border-b border-[var(--border-subtle)]">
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
                  <span className="tabular-nums text-[11.5px] opacity-65">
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
          <div className="mt-8 rounded-[14px] border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-5 py-14 text-center">
            <h2 className="font-[family-name:var(--font-heading)] text-xl font-bold">
              {FARM_DATA.fishSection.noResultsTitle[lang]}
            </h2>
            <p className="mx-auto mt-2 max-w-md text-[14px] text-[var(--text-muted)]">
              {FARM_DATA.fishSection.noResultsBody[lang]}
            </p>
            <button
              type="button"
              onClick={clearAll}
              className="mfh-btn mt-5 h-10 cursor-pointer rounded-[8px] bg-[var(--accent-magenta)] px-5 text-[13.5px] font-semibold text-white"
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

        <p className="mt-8 max-w-3xl text-[13px] text-[var(--text-muted)]">
          {FARM_DATA.fishSection.priceDisclaimer[lang]}
        </p>
      </div>
    </div>
  );
}
