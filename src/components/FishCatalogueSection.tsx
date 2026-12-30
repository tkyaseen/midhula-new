"use client";

import Image from "next/image";
import { useState } from "react";
import {
  FARM_DATA,
  type FishCategory,
  type Lang,
  buildFishWhatsAppUrl,
  buildWhatsAppUrl,
} from "@/data/farmData";
import { ArrowRightIcon, ChevronDownIcon, WhatsAppIcon } from "./Icons";

interface FishCatalogueSectionProps {
  lang: Lang;
}

const ACCENT_BORDER: Record<FishCategory["accent"], string> = {
  magenta: "border-[#ab1076]",
  green: "border-[#0b6e0d]",
  cobalt: "border-[#111e9a]",
};

const ACCENT_TEXT: Record<FishCategory["accent"], string> = {
  magenta: "text-[#ab1076]",
  green: "text-[#0b6e0d]",
  cobalt: "text-[#111e9a]",
};

const ACCENT_DOT: Record<FishCategory["accent"], string> = {
  magenta: "bg-[#ab1076]",
  green: "bg-[#0f8f11]",
  cobalt: "bg-[#111e9a]",
};

export function FishCatalogueSection({ lang }: FishCatalogueSectionProps) {
  const [activeId, setActiveId] = useState<string>(FARM_DATA.categories[0].id);
  const [expandedLists, setExpandedLists] = useState<Record<string, boolean>>({});

  const activeCategory =
    FARM_DATA.categories.find((cat) => cat.id === activeId) ??
    FARM_DATA.categories[0];

  const isPriceListOpen = Boolean(expandedLists[activeCategory.id]);

  const togglePriceList = () => {
    setExpandedLists((prev) => ({
      ...prev,
      [activeCategory.id]: !prev[activeCategory.id],
    }));
  };

  return (
    <section
      id="fish"
      className="scroll-mt-16 bg-[#edebec] px-4 py-16 text-[#222222] sm:px-6 sm:py-24"
    >
      <div className="mx-auto max-w-6xl">
        <div className="max-w-2xl">
          <h2 className="font-[family-name:var(--font-heading)] text-[clamp(1.75rem,4.8vw,2.65rem)] font-bold leading-[1.12] tracking-[-0.015em] text-[#0b0a0b]">
            {FARM_DATA.fishSection.heading[lang]}
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-[#464445] sm:text-base">
            {FARM_DATA.fishSection.intro[lang]}
          </p>
        </div>

        {/* Clean underline category strip — swipeable on mobile, zero card clutter */}
        <div className="mt-8 border-b border-[#ccc9ca]">
          <div
            role="tablist"
            aria-label="Fish categories"
            className="no-scrollbar -mb-px flex gap-5 overflow-x-auto pb-0 sm:gap-7"
          >
            {FARM_DATA.categories.map((cat) => {
              const selected = cat.id === activeCategory.id;
              return (
                <button
                  key={cat.id}
                  role="tab"
                  type="button"
                  id={`tab-${cat.id}`}
                  aria-selected={selected}
                  aria-controls={`panel-${cat.id}`}
                  onClick={() => setActiveId(cat.id)}
                  className={`flex shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap border-b-2 pb-3 pt-1 text-[14px] font-semibold transition-colors sm:text-[15px] ${
                    selected
                      ? `${ACCENT_BORDER[cat.accent]} text-[#0b0a0b]`
                      : "border-transparent text-[#555253] hover:text-[#0b0a0b]"
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`h-2 w-2 rounded-full ${ACCENT_DOT[cat.accent]} ${
                      selected ? "opacity-100" : "opacity-35"
                    }`}
                  />
                  <span>{cat.label[lang]}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Active category panel */}
        <div
          role="tabpanel"
          id={`panel-${activeCategory.id}`}
          aria-labelledby={`tab-${activeCategory.id}`}
          className="pt-8"
        >
          <p className="max-w-2xl text-[15px] leading-relaxed text-[#464445]">
            {activeCategory.summary[lang]}
          </p>

          {activeCategory.enquiryOnly ? (
            <div className="mt-7 border-y border-[#c9c6c7] py-8 sm:flex sm:items-center sm:justify-between sm:gap-8">
              <div className="max-w-xl">
                <h3 className="font-[family-name:var(--font-heading)] text-xl font-semibold text-[#0b0a0b]">
                  {activeCategory.label[lang]}
                </h3>
                <p className="mt-2 text-[15px] leading-relaxed text-[#464445]">
                  {activeCategory.summary[lang]}
                </p>
              </div>
              <a
                href={buildWhatsAppUrl(
                  `Hi Midhula Farm Hut, I would like to ask about ${
                    activeCategory.enquiryPrompt ?? activeCategory.label.en
                  }.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-[3px] bg-[#0b6e0d] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#08590a] sm:mt-0"
              >
                <WhatsAppIcon className="h-4 w-4" />
                <span>{FARM_DATA.fishSection.askLabel[lang]}</span>
              </a>
            </div>
          ) : (
            <>
              {/* Editorial lead plate + compact 2-column mobile grid (3 columns desktop) — zero card soup */}
              <div className="mt-8 grid grid-cols-2 gap-x-3.5 gap-y-7 sm:gap-x-7 sm:gap-y-10 lg:grid-cols-3">
                {activeCategory.featured.map((item, idx) => {
                  const isLeadMobile = idx === 0;
                  return (
                    <article
                      key={item.id}
                      className={`flex flex-col border-b border-[#c9c6c7] pb-4 sm:pb-5 ${
                        isLeadMobile ? "col-span-2 lg:col-span-1" : "col-span-1"
                      }`}
                    >
                      <div
                        className={`relative w-full overflow-hidden rounded-[2px] bg-[#dcd9da] ${
                          item.aspect === "landscape"
                            ? "aspect-[16/10]"
                            : isLeadMobile
                            ? "aspect-[16/10]"
                            : "aspect-[4/3] sm:aspect-[16/10]"
                        }`}
                      >
                        <Image
                          src={item.image}
                          alt={item.alt[lang]}
                          fill
                          sizes={
                            isLeadMobile
                              ? "(max-width: 1023px) 100vw, 33vw"
                              : "(max-width: 1023px) 50vw, 33vw"
                          }
                          style={{
                            objectPosition: item.objectPosition ?? "center center",
                          }}
                          className="object-cover"
                        />
                      </div>

                      <div
                        className={`mt-3 flex gap-2 ${
                          isLeadMobile
                            ? "flex-row items-baseline justify-between"
                            : "flex-col sm:flex-row sm:items-baseline sm:justify-between"
                        }`}
                      >
                        <h3
                          className={`font-[family-name:var(--font-heading)] font-semibold leading-snug text-[#0b0a0b] ${
                            isLeadMobile
                              ? "text-[19px]"
                              : "text-[15.5px] sm:text-[18px]"
                          }`}
                        >
                          {item.name}
                        </h3>
                        {item.price && (
                          <span
                            className={`shrink-0 font-semibold tabular-nums text-[#222222] ${
                              isLeadMobile
                                ? "text-[14px]"
                                : "text-[13px] sm:text-[14px]"
                            }`}
                          >
                            {item.price}
                          </span>
                        )}
                      </div>

                      <div className="mt-auto pt-2">
                        <a
                          href={buildFishWhatsAppUrl(item.name, item.price)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`inline-flex items-center gap-1 text-[13px] font-semibold transition-opacity hover:opacity-75 sm:gap-1.5 sm:text-[14px] ${ACCENT_TEXT[activeCategory.accent]}`}
                        >
                          <span className={isLeadMobile ? "" : "sm:hidden"}>
                            {isLeadMobile
                              ? FARM_DATA.fishSection.askLabel[lang]
                              : FARM_DATA.fishSection.askShort[lang]}
                          </span>
                          {!isLeadMobile && (
                            <span className="hidden sm:inline">
                              {FARM_DATA.fishSection.askLabel[lang]}
                            </span>
                          )}
                          <ArrowRightIcon className="h-3.5 w-3.5 shrink-0" />
                        </a>
                      </div>
                    </article>
                  );
                })}
              </div>

              {/* Collapsible complete WhatsApp price ledger */}
              {activeCategory.priceList && activeCategory.priceList.length > 0 && (
                <div className="mt-10 border-t border-[#bdbabc] pt-6">
                  <button
                    type="button"
                    onClick={togglePriceList}
                    aria-expanded={isPriceListOpen}
                    aria-controls={`pricelist-${activeCategory.id}`}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 py-1 text-left"
                  >
                    <span className="font-[family-name:var(--font-heading)] text-lg font-semibold text-[#0b0a0b] sm:text-xl">
                      {isPriceListOpen
                        ? FARM_DATA.fishSection.fullListToggleHide[lang]
                        : `${
                            activeCategory.priceListTitle?.[lang] ??
                            FARM_DATA.fishSection.fullListToggleShow[lang]
                          } (${activeCategory.priceList.length})`}
                    </span>
                    <ChevronDownIcon
                      className={`h-5 w-5 shrink-0 text-[#222222] transition-transform ${
                        isPriceListOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {isPriceListOpen && (
                    <div
                      id={`pricelist-${activeCategory.id}`}
                      className="mt-4 divide-y divide-[#d0cdce] border-y border-[#c9c6c7] md:grid md:grid-cols-2 md:gap-x-10 md:divide-y-0"
                    >
                      {activeCategory.priceList.map((row) => (
                        <div
                          key={row.name}
                          className="flex items-center justify-between gap-3 py-3 text-[14px] md:border-b md:border-[#d0cdce]"
                        >
                          <span className="min-w-0 font-medium text-[#1b1a1b]">
                            {row.name}
                          </span>
                          <div className="flex shrink-0 items-center gap-3">
                            <span className="tabular-nums text-[#3f3d3e]">
                              {row.price}
                            </span>
                            <a
                              href={buildFishWhatsAppUrl(row.name, row.price)}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={`${FARM_DATA.fishSection.askLabel[lang]}: ${row.name}`}
                              className="inline-flex items-center font-semibold text-[#0b6e0d] underline underline-offset-4 hover:text-[#08590a]"
                            >
                              {FARM_DATA.fishSection.askShort[lang]}
                            </a>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              <p className="mt-6 max-w-2xl text-[13px] leading-relaxed text-[#525051]">
                {FARM_DATA.fishSection.priceDisclaimer[lang]}
              </p>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
