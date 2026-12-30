"use client";

import Image from "next/image";
import { useMemo, useState, type RefObject } from "react";
import {
  FARM_DATA,
  type CategoryId,
  type FishItem,
  type Lang,
  buildFishWhatsAppUrl,
  buildWhatsAppUrl,
} from "@/data/farmData";
import {
  ArrowRightIcon,
  CatalogIcon,
  CloseIcon,
  FishMarkIcon,
  SearchIcon,
  WhatsAppIcon,
} from "./Icons";
import { TactileLink } from "./TactileLink";

interface FishCatalogueSectionProps {
  lang: Lang;
  searchInputRef: RefObject<HTMLInputElement | null>;
}

const ACCENT_STRIPE: Record<"magenta" | "green" | "cobalt", string> = {
  magenta: "bg-[#ab1076]",
  green: "bg-[#0f8f11]",
  cobalt: "bg-[#111e9a]",
};

const ACCENT_TEXT_VAR: Record<"magenta" | "green" | "cobalt", string> = {
  magenta: "text-[var(--accent-magenta-text)]",
  green: "text-[var(--accent-green-text)]",
  cobalt: "text-[var(--accent-cobalt-text)]",
};

const INITIAL_VISIBLE_ALL = 24;

export function FishCatalogueSection({
  lang,
  searchInputRef,
}: FishCatalogueSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<CategoryId | "all">(
    "all"
  );
  const [query, setQuery] = useState("");
  const [photosOnly, setPhotosOnly] = useState(false);
  const [catalogOnly, setCatalogOnly] = useState(false);
  const [showAll, setShowAll] = useState(false);

  const categoryMap = useMemo(() => {
    const map = new Map<CategoryId, (typeof FARM_DATA.categories)[number]>();
    for (const c of FARM_DATA.categories) map.set(c.id, c);
    return map;
  }, []);

  const filteredItems = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    const tokens = normalized
      ? normalized.split(/\s+/).filter(Boolean)
      : [];

    return FARM_DATA.allItems.filter((item) => {
      if (selectedCategory !== "all" && item.category !== selectedCategory) {
        return false;
      }
      if (photosOnly && !item.image) return false;
      if (catalogOnly && !item.inVendorCatalog) return false;

      if (tokens.length === 0) return true;

      const cat = categoryMap.get(item.category);
      const haystack = [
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

      return tokens.every((tok) => haystack.includes(tok));
    });
  }, [categoryMap, catalogOnly, photosOnly, query, selectedCategory]);

  const isFiltered =
    selectedCategory !== "all" ||
    query.trim().length > 0 ||
    photosOnly ||
    catalogOnly;

  const visibleItems =
    isFiltered || showAll
      ? filteredItems
      : filteredItems.slice(0, INITIAL_VISIBLE_ALL);

  const remainingCount = filteredItems.length - visibleItems.length;

  const photoTotal = useMemo(
    () => FARM_DATA.allItems.filter((i) => Boolean(i.image)).length,
    []
  );
  const catalogTotal = useMemo(
    () => FARM_DATA.allItems.filter((i) => Boolean(i.inVendorCatalog)).length,
    []
  );

  const clearFilters = () => {
    setQuery("");
    setSelectedCategory("all");
    setPhotosOnly(false);
    setCatalogOnly(false);
    setShowAll(false);
  };

  return (
    <section
      id="fish"
      className="mfh-carbon-grid scroll-mt-16 border-t border-[var(--border-subtle)] bg-[var(--bg-page)] py-14 text-[var(--text-primary)] transition-colors duration-200 sm:py-20 lg:py-24"
    >
      <div className="mfh-container">
        {/* Heading + live result counter */}
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <h2 className="font-[family-name:var(--font-heading)] text-[clamp(1.75rem,3.6vw,3.1rem)] font-bold leading-[1.12] tracking-[-0.018em] text-[var(--text-primary)]">
              {FARM_DATA.fishSection.heading[lang]}
            </h2>
            <p className="mt-2.5 max-w-[65ch] text-[15px] leading-relaxed text-[var(--text-muted)] sm:text-base">
              {FARM_DATA.fishSection.intro[lang]}
            </p>
          </div>

          <p className="shrink-0 text-[13px] font-medium tabular-nums text-[var(--text-muted)] sm:text-[14px]">
            {FARM_DATA.fishSection.showingLabel[lang]}{" "}
            <strong className="font-semibold text-[var(--text-primary)]">
              {filteredItems.length}
            </strong>{" "}
            / {FARM_DATA.allItems.length} {FARM_DATA.fishSection.itemsLabel[lang]}
          </p>
        </div>

        {/* Search bar + instant scope toggles */}
        <div className="mt-7 flex flex-col gap-3 md:flex-row md:items-center">
          <div className="relative flex-1">
            <SearchIcon className="pointer-events-none absolute left-3.5 top-1/2 h-4.5 w-4.5 -translate-y-1/2 text-[var(--text-muted)]" />
            <input
              ref={searchInputRef}
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={FARM_DATA.fishSection.searchPlaceholder[lang]}
              aria-label={FARM_DATA.fishSection.searchPlaceholder[lang]}
              className="h-12 w-full rounded-[6px] border border-[var(--border-strong)] bg-[var(--bg-elevated)] pl-11 pr-10 text-[15px] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] transition-colors focus:border-[var(--accent-magenta-bright)]"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label={FARM_DATA.fishSection.clearSearch[lang]}
                className="absolute right-2.5 top-1/2 flex h-7 w-7 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full text-[var(--text-muted)] hover:bg-[var(--bg-elevated-2)] hover:text-[var(--text-primary)]"
              >
                <CloseIcon className="h-4 w-4" />
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setPhotosOnly((p) => !p)}
              aria-pressed={photosOnly}
              className={`mfh-btn inline-flex h-11 cursor-pointer items-center gap-1.5 rounded-[6px] border px-3.5 text-[13px] font-semibold ${
                photosOnly
                  ? "border-[var(--accent-green)] bg-[var(--accent-green-btn)] text-white"
                  : "border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-secondary)] hover:border-[var(--border-strong)]"
              }`}
            >
              <span>{FARM_DATA.fishSection.photosOnlyLabel[lang]}</span>
              <span className="tabular-nums opacity-75">({photoTotal})</span>
            </button>

            <button
              type="button"
              onClick={() => setCatalogOnly((c) => !c)}
              aria-pressed={catalogOnly}
              className={`mfh-btn inline-flex h-11 cursor-pointer items-center gap-1.5 rounded-[6px] border px-3.5 text-[13px] font-semibold ${
                catalogOnly
                  ? "border-[var(--accent-magenta)] bg-[var(--accent-magenta)] text-white"
                  : "border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-secondary)] hover:border-[var(--border-strong)]"
              }`}
            >
              <CatalogIcon className="h-3.5 w-3.5" />
              <span>{FARM_DATA.fishSection.catalogOnlyLabel[lang]}</span>
              <span className="tabular-nums opacity-75">({catalogTotal})</span>
            </button>

            {isFiltered && (
              <button
                type="button"
                onClick={clearFilters}
                className="mfh-btn h-11 cursor-pointer rounded-[6px] px-3 text-[13px] font-semibold text-[var(--accent-magenta-text)] underline underline-offset-4 hover:opacity-80"
              >
                {FARM_DATA.fishSection.clearSearch[lang]}
              </button>
            )}
          </div>
        </div>

        {/* Category horizontal strip with MFH triad dots */}
        <div className="mt-6 border-b border-[var(--border-subtle)]">
          <div
            role="tablist"
            aria-label="Fish categories"
            className="no-scrollbar -mb-px flex gap-4 overflow-x-auto sm:gap-6"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedCategory === "all"}
              onClick={() => {
                setSelectedCategory("all");
                setShowAll(false);
              }}
              className={`shrink-0 cursor-pointer whitespace-nowrap border-b-2 pb-3 pt-1 text-[14px] font-semibold transition-colors ${
                selectedCategory === "all"
                  ? "border-[var(--accent-magenta-bright)] text-[var(--text-primary)]"
                  : "border-transparent text-[var(--text-muted)] hover:text-[var(--text-primary)]"
              }`}
            >
              {FARM_DATA.fishSection.allLabel[lang]}{" "}
              <span className="tabular-nums text-[12px] opacity-70">
                {FARM_DATA.allItems.length}
              </span>
            </button>

            {FARM_DATA.categories.map((cat) => {
              const selected = selectedCategory === cat.id;
              const count = FARM_DATA.allItems.filter(
                (i) => i.category === cat.id
              ).length;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => {
                    setSelectedCategory(cat.id);
                  }}
                  className={`flex shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap border-b-2 pb-3 pt-1 text-[14px] font-semibold transition-colors ${
                    selected
                      ? "border-[var(--text-primary)] text-[var(--text-primary)]"
                      : "border-transparent text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`h-2 w-2 rounded-full ${ACCENT_STRIPE[cat.accent]} ${
                      selected ? "opacity-100" : "opacity-45"
                    }`}
                  />
                  <span>{cat.label[lang]}</span>
                  <span className="tabular-nums text-[12px] opacity-65">
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Active category helper summary */}
        {selectedCategory !== "all" && (
          <p className="mt-4 max-w-3xl text-[14px] leading-relaxed text-[var(--text-muted)]">
            {categoryMap.get(selectedCategory)?.summary[lang]}
          </p>
        )}

        {/* Fluid grid: 2-col phone -> 3-col tablet -> 4-col laptop (13"/15") -> 5-col (17"/desktop) -> 6-col TV */}
        {filteredItems.length === 0 ? (
          <div className="mfh-panel-in mt-10 rounded-[10px] border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-5 py-12 text-center">
            <h3 className="font-[family-name:var(--font-heading)] text-xl font-bold text-[var(--text-primary)]">
              {FARM_DATA.fishSection.noResultsTitle[lang]}
            </h3>
            <p className="mx-auto mt-2 max-w-md text-[14px] text-[var(--text-muted)]">
              {FARM_DATA.fishSection.noResultsBody[lang]}
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={clearFilters}
                className="mfh-btn h-11 cursor-pointer rounded-[5px] border border-[var(--border-strong)] px-4 text-sm font-semibold text-[var(--text-primary)] hover:bg-[var(--bg-elevated-2)]"
              >
                {FARM_DATA.fishSection.clearSearch[lang]}
              </button>
              <TactileLink
                href={buildWhatsAppUrl(
                  `Hi Midhula Farm Hut, I searched for "${query}" on your website. Do you have it available?`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center gap-2 rounded-[5px] bg-[var(--accent-green-btn)] px-4 text-sm font-semibold text-white hover:bg-[var(--accent-green-btn-hover)]"
              >
                <WhatsAppIcon className="h-4 w-4" />
                <span>{FARM_DATA.fishSection.askLabel[lang]}</span>
              </TactileLink>
            </div>
          </div>
        ) : (
          <div
            key={`${selectedCategory}-${photosOnly}-${catalogOnly}`}
            className="mfh-panel-in mt-7 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4 xl:gap-5 2xl:grid-cols-5 min-[1920px]:grid-cols-6"
          >
            {visibleItems.map((item) => (
              <FishCard
                key={item.id}
                item={item}
                lang={lang}
                cat={categoryMap.get(item.category)}
              />
            ))}
          </div>
        )}

        {/* Load more button on default "All" view */}
        {!isFiltered && remainingCount > 0 && (
          <div className="mt-9 flex justify-center">
            <button
              type="button"
              onClick={() => setShowAll(true)}
              className="mfh-btn inline-flex min-h-12 cursor-pointer items-center gap-2 rounded-[6px] border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-6 py-3 text-[14px] font-semibold text-[var(--text-primary)] hover:border-[var(--accent-magenta-bright)] hover:bg-[var(--bg-elevated-2)]"
            >
              <span>
                {lang === "ml"
                  ? `ബാക്കി ${remainingCount} ഇനങ്ങൾ കൂടി കാണൂ`
                  : `Show all ${filteredItems.length} items (+${remainingCount} more)`}
              </span>
              <ArrowRightIcon className="h-4 w-4" />
            </button>
          </div>
        )}

        <p className="mt-8 max-w-3xl text-[13px] leading-relaxed text-[var(--text-muted)]">
          {FARM_DATA.fishSection.priceDisclaimer[lang]}
        </p>
      </div>
    </section>
  );
}

interface FishCardProps {
  item: FishItem;
  lang: Lang;
  cat?: (typeof FARM_DATA.categories)[number];
}

function FishCard({ item, lang, cat }: FishCardProps) {
  const accent = cat?.accent ?? "green";
  const askHref = buildFishWhatsAppUrl(item.name, item.price);

  return (
    <article className="group flex flex-col overflow-hidden rounded-[8px] border border-[var(--border-subtle)] bg-[var(--bg-elevated)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--border-strong)] hover:shadow-[var(--shadow-card)]">
      {/* Subtle 2px category triad stripe */}
      <div aria-hidden="true" className={`h-[2.5px] w-full ${ACCENT_STRIPE[accent]}`} />

      {item.image ? (
        <div className="mfh-img-bg relative aspect-[16/10] w-full overflow-hidden">
          <Image
            src={item.image}
            alt={item.alt?.[lang] ?? item.name}
            fill
            sizes="(max-width: 639px) 48vw, (max-width: 1023px) 32vw, (max-width: 1535px) 24vw, 18vw"
            style={{ objectPosition: item.objectPosition ?? "center center" }}
            className="object-cover transition-transform duration-300 ease-out group-hover:scale-[1.04]"
          />
          {item.inVendorCatalog && (
            <span className="absolute left-2 top-2 rounded-[3px] bg-black/75 px-1.5 py-0.5 text-[10px] font-semibold text-[#edebec] backdrop-blur-sm">
              {FARM_DATA.fishSection.vendorBadge[lang]}
            </span>
          )}
        </div>
      ) : (
        <div className="mfh-carbon-grid flex items-center justify-between border-b border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-2.5 text-[var(--text-muted)]">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-medium">
            <FishMarkIcon className="h-3.5 w-3.5 shrink-0" />
            <span className="truncate">{cat?.label[lang]}</span>
          </span>
          {item.inVendorCatalog && (
            <span className="shrink-0 rounded-[3px] border border-[var(--border-strong)] px-1.5 py-0.5 text-[10px] font-semibold text-[var(--text-secondary)]">
              {FARM_DATA.fishSection.vendorBadge[lang]}
            </span>
          )}
        </div>
      )}

      <div className="flex flex-1 flex-col p-3 sm:p-3.5">
        {item.image && cat && (
          <span className="text-[11px] font-medium text-[var(--text-muted)]">
            {cat.label[lang]}
          </span>
        )}

        <h3 className="mt-0.5 font-[family-name:var(--font-heading)] text-[15px] font-semibold leading-snug text-[var(--text-primary)] sm:text-[16px]">
          {item.name}
        </h3>

        <div className="mt-2 flex flex-col gap-0.5">
          <span
            className={`text-[14px] font-bold tabular-nums ${
              item.price
                ? "text-[var(--text-primary)]"
                : "text-[var(--text-muted)]"
            }`}
          >
            {item.price ?? FARM_DATA.fishSection.askPriceText[lang]}
          </span>
          {item.catalogNote && (
            <span className="text-[11px] text-[var(--text-muted)]">
              {item.catalogNote[lang]}
            </span>
          )}
        </div>

        <div className="mt-auto pt-3">
          <TactileLink
            href={askHref}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex w-full items-center justify-center gap-1.5 rounded-[5px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 py-2 text-[12px] font-semibold hover:border-[var(--border-strong)] hover:bg-[var(--bg-elevated-2)] sm:text-[13px] ${ACCENT_TEXT_VAR[accent]}`}
          >
            <WhatsAppIcon className="h-3.5 w-3.5 shrink-0" />
            <span className="min-[480px]:hidden">
              {FARM_DATA.nav.whatsapp[lang]}
            </span>
            <span className="hidden truncate min-[480px]:inline">
              {FARM_DATA.fishSection.askLabel[lang]}
            </span>
          </TactileLink>
        </div>
      </div>
    </article>
  );
}
