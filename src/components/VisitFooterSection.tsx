import Image from "next/image";
import {
  FARM_DATA,
  type Lang,
  buildWhatsAppUrl,
} from "@/data/farmData";
import {
  ArrowUpRightIcon,
  InstagramIcon,
  MapPinIcon,
  WhatsAppIcon,
} from "./Icons";

interface VisitFooterSectionProps {
  lang: Lang;
}

export function VisitFooterSection({ lang }: VisitFooterSectionProps) {
  const whatsappHref = buildWhatsAppUrl(FARM_DATA.hero.defaultWhatsappMessage);
  const addressLines =
    lang === "ml"
      ? FARM_DATA.business.addressMl
      : FARM_DATA.business.addressLines;

  return (
    <footer
      id="visit"
      className="dark-surface scroll-mt-16 bg-[#0b0a0b] px-4 pt-16 text-[#edebec] sm:px-6 sm:pt-24 sm:pb-12"
    >
      <div className="mx-auto max-w-6xl">
        <div className="grid grid-cols-1 gap-12 pb-14 lg:grid-cols-12 lg:gap-10">
          {/* Primary contact */}
          <div className="lg:col-span-6">
            <h2 className="font-[family-name:var(--font-heading)] text-[clamp(1.85rem,5vw,2.75rem)] font-bold leading-[1.1] tracking-[-0.015em] text-[#edebec]">
              {FARM_DATA.visitSection.heading[lang]}
            </h2>
            <p className="mt-3 max-w-md text-[15px] leading-relaxed text-[#bebcbd] sm:text-base">
              {FARM_DATA.visitSection.intro[lang]}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-4">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-[3px] bg-[#0b6e0d] px-5 py-3 text-[15px] font-semibold text-white transition-colors hover:bg-[#08590a]"
              >
                <WhatsAppIcon className="h-5 w-5 shrink-0" />
                <span>{FARM_DATA.visitSection.whatsappCta[lang]}</span>
              </a>
            </div>

            <p className="mt-5 text-sm font-medium text-[#d2d1d1]">
              {FARM_DATA.visitSection.courierTag[lang]}
            </p>
          </div>

          {/* Structured contact details separated by clean hairlines */}
          <div className="divide-y divide-white/15 border-t border-white/15 lg:col-span-6 lg:border-t-0">
            <div className="flex flex-col gap-1 py-4 sm:flex-row sm:items-baseline sm:justify-between lg:pt-0">
              <span className="text-sm text-[#a5a3a4]">
                {FARM_DATA.visitSection.whatsappLabel[lang]}
              </span>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[16px] font-semibold tabular-nums text-[#edebec] underline decoration-white/30 underline-offset-4 transition-colors hover:decoration-[#0f8f11]"
              >
                <span>{FARM_DATA.business.whatsappDisplay}</span>
                <ArrowUpRightIcon className="h-4 w-4" />
              </a>
            </div>

            <div className="flex flex-col gap-1 py-4 sm:flex-row sm:items-baseline sm:justify-between">
              <span className="text-sm text-[#a5a3a4]">
                {FARM_DATA.visitSection.instagramLabel[lang]}
              </span>
              <a
                href={FARM_DATA.business.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[16px] font-semibold text-[#edebec] underline decoration-white/30 underline-offset-4 transition-colors hover:decoration-[#d6018d]"
              >
                <InstagramIcon className="h-4 w-4" />
                <span>{FARM_DATA.business.instagramHandle}</span>
              </a>
            </div>

            <div className="flex flex-col gap-1 py-4 sm:flex-row sm:items-baseline sm:justify-between">
              <span className="text-sm text-[#a5a3a4]">
                {FARM_DATA.visitSection.youtubeLabel[lang]}
              </span>
              <a
                href={FARM_DATA.business.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[15px] font-medium text-[#d2d1d1] underline decoration-white/25 underline-offset-4 transition-colors hover:text-[#edebec]"
              >
                <span>@Midhula_Farm_Hut</span>
                <ArrowUpRightIcon className="h-4 w-4" />
              </a>
            </div>

            <div className="flex flex-col gap-2 py-5 sm:flex-row sm:items-start sm:justify-between">
              <span className="text-sm text-[#a5a3a4]">
                {FARM_DATA.visitSection.addressLabel[lang]}
              </span>
              <div className="sm:text-right">
                <address className="not-italic text-[15px] leading-relaxed text-[#edebec]">
                  {addressLines.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </address>
                <a
                  href={FARM_DATA.business.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#edebec] underline decoration-[#d6018d] underline-offset-4 transition-opacity hover:opacity-80"
                >
                  <MapPinIcon className="h-4 w-4 shrink-0" />
                  <span>{FARM_DATA.visitSection.mapsCta[lang]}</span>
                  <ArrowUpRightIcon className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Minimal brand footer */}
        <div className="flex flex-col gap-4 border-t border-white/15 py-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <Image
              src={FARM_DATA.business.logoPath}
              alt="Midhula Farm Hut emblem"
              width={32}
              height={32}
              className="h-8 w-8 rounded-full"
            />
            <div className="leading-tight">
              <p className="font-[family-name:var(--font-heading)] text-[15px] font-bold text-[#edebec]">
                {FARM_DATA.business.name}
              </p>
              <p className="text-xs text-[#9c9a9b]">
                {FARM_DATA.business.tagline[lang]}
              </p>
            </div>
          </div>
          <p className="text-xs text-[#9c9a9b]">{FARM_DATA.footer.note[lang]}</p>
        </div>
      </div>
    </footer>
  );
}
