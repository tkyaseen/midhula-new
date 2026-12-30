"use client";

import Image from "next/image";
import {
  FARM_DATA,
  type Lang,
  buildWhatsAppUrl,
} from "@/data/farmData";
import { ArrowUpRightIcon, CatalogIcon, WhatsAppIcon } from "./Icons";
import { TactileLink } from "./TactileLink";

interface VendorCatalogSectionProps {
  lang: Lang;
}

export function VendorCatalogSection({ lang }: VendorCatalogSectionProps) {
  const catalogHref = buildWhatsAppUrl(FARM_DATA.hero.catalogWhatsappMessage);

  return (
    <section
      id="catalog"
      className="scroll-mt-16 bg-[var(--bg-surface)] py-12 transition-colors duration-200 sm:py-16 lg:py-20"
    >
      <div className="mfh-container">
        <div className="always-dark mfh-carbon-grid-dark relative overflow-hidden rounded-[12px] border border-white/15 bg-[#161516] text-[#edebec] shadow-[var(--shadow-card)]">
          {/* Top logo-color triad accent stripe */}
          <div aria-hidden="true" className="flex h-[3px] w-full">
            <span className="h-full w-[45%] bg-[#d6018d]" />
            <span className="h-full w-[35%] bg-[#0f8f11]" />
            <span className="h-full w-[20%] bg-[#3145e8]" />
          </div>

          <div className="p-5 sm:p-8 lg:p-10 xl:p-12">
            {/* Clickable vendor catalog header card -> directly forwards to WhatsApp */}
            <TactileLink
              href={catalogHref}
              target="_blank"
              rel="noopener noreferrer"
              className="group block rounded-[8px] border border-white/10 bg-[#222222]/85 p-4 transition-colors hover:border-[#d6018d]/70 hover:bg-[#272627] sm:p-6"
            >
              <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
                <div className="flex flex-col items-start gap-3.5 sm:flex-row sm:gap-4">
                  <div className="flex items-center gap-3 sm:block">
                    <Image
                      src={FARM_DATA.business.logoPath}
                      alt="Midhula Farm Hut official WhatsApp Business logo"
                      width={64}
                      height={64}
                      className="h-12 w-12 shrink-0 rounded-full ring-2 ring-white/20 transition-transform duration-300 group-hover:scale-105 sm:h-16 sm:w-16"
                    />
                    <div className="flex items-center gap-1.5 text-xs font-semibold text-[#62db65] sm:hidden">
                      <CatalogIcon className="h-3.5 w-3.5 shrink-0" />
                      <span>{FARM_DATA.vendorCatalog.cardLabel[lang]}</span>
                    </div>
                  </div>
                  <div className="min-w-0">
                    <div className="hidden items-center gap-2 text-xs font-semibold text-[#62db65] sm:flex">
                      <CatalogIcon className="h-3.5 w-3.5 shrink-0" />
                      <span>{FARM_DATA.vendorCatalog.cardLabel[lang]}</span>
                    </div>
                    <h2 className="mt-0.5 font-[family-name:var(--font-heading)] text-[clamp(1.35rem,2.6vw,2.2rem)] font-bold leading-tight text-[#edebec] sm:mt-1">
                      {FARM_DATA.vendorCatalog.heading[lang]}
                    </h2>
                    <p className="mt-1.5 max-w-[60ch] text-[14px] leading-relaxed text-[#c9c7c8] sm:text-[15px]">
                      {FARM_DATA.vendorCatalog.subline[lang]}
                    </p>
                    <p className="mt-2 text-xs font-medium text-[#a19fa0]">
                      {FARM_DATA.vendorCatalog.metaEntries[lang]}
                    </p>
                  </div>
                </div>

                <div className="shrink-0">
                  <span className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-[5px] bg-[#0b6e0d] px-4 py-2.5 text-[14px] font-semibold text-white transition-colors group-hover:bg-[#0d8510] sm:w-auto">
                    <WhatsAppIcon className="h-4.5 w-4.5 shrink-0" />
                    <span>{FARM_DATA.vendorCatalog.cta[lang]}</span>
                    <ArrowUpRightIcon className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </span>
                </div>
              </div>
            </TactileLink>

            {/* Preview strip of real official catalog thumbnails — every tile forwards straight to WhatsApp */}
            <div className="mt-5 grid grid-cols-4 gap-2 sm:mt-6 sm:gap-3 lg:grid-cols-8">
              {FARM_DATA.vendorCatalog.previewItems.map((item) => {
                const tileHref = buildWhatsAppUrl(
                  `Hi Midhula Farm Hut, I tapped "${item.name}" in your website vendor catalogue. Could you share availability and details?`
                );
                return (
                  <a
                    key={item.id}
                    href={tileHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${item.name} — ${FARM_DATA.vendorCatalog.cta[lang]}`}
                    className="group relative aspect-square overflow-hidden rounded-[6px] border border-white/10 bg-[#1a191a] transition-all duration-200 hover:border-[#d6018d] active:scale-[0.96]"
                  >
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      sizes="(max-width: 1023px) 24vw, 12vw"
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                    <span className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 to-transparent px-1.5 pb-1 pt-4 text-[10px] font-medium leading-tight text-[#edebec] opacity-0 transition-opacity group-hover:opacity-100 sm:text-[11px]">
                      {item.name}
                    </span>
                  </a>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
