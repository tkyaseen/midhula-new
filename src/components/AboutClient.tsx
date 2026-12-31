"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  MapPin,
  MessageCircle,
  Play,
  Truck,
} from "lucide-react";
import { FARM_DATA, buildWhatsAppUrl } from "@/data/farmData";
import {
  FishBagIcon,
  InstagramGlyph as Instagram,
  PondRippleIcon,
} from "./BrandGlyphs";
import { LeadQuoteWidget } from "./LeadQuoteWidget";
import { SpotlightCard } from "./SpotlightCard";
import { useStore } from "./StoreProvider";

const FARM_OFFERINGS = [
  { en: "Guppies & show pairs", ml: "ഗപ്പികളും പെയറുകളും" },
  { en: "Swordtails & platies", ml: "സോഡ്‌ടെയിൽ & പ്ലാറ്റി" },
  { en: "Bettas & cichlids", ml: "ബെറ്റ & സിക്ലിഡ്" },
  { en: "Aquatic plants & moss", ml: "ജലസസ്യങ്ങൾ" },
  { en: "Live moina & flakes", ml: "മൊയ്ന & തീറ്റ" },
  { en: "Fry & edible fish", ml: "കുഞ്ഞുങ്ങൾ & ഭക്ഷ്യമത്സ്യം" },
];

const FARM_WINDOWS = [
  {
    src: FARM_DATA.farmStory.primaryImage.src,
    alt: FARM_DATA.farmStory.primaryImage.alt,
    caption: FARM_DATA.farmStory.primaryImage.caption,
  },
  {
    src: FARM_DATA.farmStory.secondaryImage.src,
    alt: FARM_DATA.farmStory.secondaryImage.alt,
    caption: FARM_DATA.farmStory.secondaryImage.caption,
  },
  {
    src: "/images/catalog/afr.webp",
    alt: {
      en: "AFR guppies in sunlit outdoor jar beside a banana leaf in Thrissur",
      ml: "വാഴയിലയ്ക്ക് മുന്നിലെ ജാറിലെ AFR ഗപ്പികൾ",
    },
    caption: {
      en: "Outdoor-bred guppies in Thrissur daylight",
      ml: "തൃശ്ശൂരിലെ പ്രകൃതിദത്ത വെളിച്ചത്തിൽ വളർത്തിയ ഗപ്പികൾ",
    },
  },
  {
    src: "/images/catalog/yello-tuxedo-new.webp",
    alt: {
      en: "Yellow tuxedo guppy in clear glass bowl surrounded by green foliage",
      ml: "പച്ചച്ചെടികൾക്ക് നടുവിലെ ഗ്ലാസ് ബൗളിലെ യെല്ലോ ടക്സീഡോ ഗപ്പി",
    },
    caption: {
      en: "Healthy pairs ready for home tanks",
      ml: "വീട്ടിലെ ടാങ്കുകൾക്ക് അനുയോജ്യമായ പെയറുകൾ",
    },
  },
];

export function AboutClient() {
  const { lang } = useStore();
  const waHref = buildWhatsAppUrl(FARM_DATA.hero.defaultWhatsappMessage);
  const addressLines =
    lang === "ml"
      ? FARM_DATA.business.addressMl
      : FARM_DATA.business.addressLines;

  return (
    <div className="mfh-ambient-canvas min-h-[75vh] py-9 sm:py-14">
      <div className="mfh-container">
        {/* Crisp top intro + quick navigation pills */}
        <motion.div
          initial={{ opacity: 1, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between"
        >
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-[var(--accent-aqua-text)]">
              <PondRippleIcon className="h-4 w-4" />
              <span>Nooluvally · Chembuchira · Thrissur</span>
            </p>
            <h1 className="mt-1 font-[family-name:var(--font-heading)] text-[clamp(1.85rem,3.8vw,3.1rem)] font-bold leading-tight text-[var(--text-primary)]">
              {lang === "ml" ? "ഓർഡർ, കൊറിയർ & ഫാം വിലാസം" : "Order, courier & visit"}
            </h1>
            <p className="mt-2 text-[14.5px] leading-relaxed text-[var(--text-secondary)] sm:text-[15.5px]">
              {lang === "ml"
                ? "ലഭ്യതയും കൊറിയർ നിരക്കും നേരിട്ട് വാട്സാപ്പിൽ ഉറപ്പാക്കാം. ഓർഡറുകൾ ഇന്ത്യയിലുടനീളം അയക്കാം."
                : "Confirm live stock and courier charges to your PIN code directly on WhatsApp, or visit our family-run farm in Thrissur."}
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <Link
              href="/catalogue"
              className="mfh-glass-pill inline-flex h-10 items-center gap-1.5 rounded-[11px] px-4 text-[13px] font-semibold text-[var(--text-primary)]"
            >
              <FishBagIcon className="h-4 w-4 text-[var(--accent-aqua-text)]" />
              <span>{lang === "ml" ? "കാറ്റലോഗ് (142)" : "Browse catalogue (142)"}</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
            <Link
              href="/journey"
              className="mfh-glass-pill inline-flex h-10 items-center gap-1.5 rounded-[11px] px-4 text-[13px] font-semibold text-[var(--text-primary)]"
            >
              <PondRippleIcon className="h-4 w-4 text-[var(--accent-magenta-text)]" />
              <span>{lang === "ml" ? "പാക്കിംഗ് രീതി" : "Pond to tank"}</span>
            </Link>
          </div>
        </motion.div>

        {/* Tightly balanced top row: Quote Widget (7) + Rich Farm Hub (5) — zero empty vertical voids */}
        <div className="mt-7 grid grid-cols-1 items-stretch gap-4 lg:grid-cols-12 lg:gap-5">
          <SpotlightCard
            spotColor="rgba(14, 165, 233, 0.16)"
            className="p-5 sm:p-7 lg:col-span-7"
          >
            <LeadQuoteWidget />
          </SpotlightCard>

          <SpotlightCard
            spotColor="rgba(171, 16, 118, 0.16)"
            className="flex flex-col gap-5 p-5 sm:p-7 lg:col-span-5"
          >
            <div className="relative z-10">
              <p className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-[var(--accent-magenta-text)]">
                <MapPin className="h-3.5 w-3.5" />
                <span>{FARM_DATA.visitSection.addressLabel[lang]}</span>
              </p>
              <h2 className="mt-1 font-[family-name:var(--font-heading)] text-2xl font-bold text-[var(--text-primary)]">
                {FARM_DATA.business.name}
              </h2>

              <address className="mt-2 not-italic text-[14px] leading-relaxed text-[var(--text-secondary)]">
                {addressLines.map((line) => (
                  <span key={line} className="block">{line}</span>
                ))}
              </address>

              <p className="mt-2.5 inline-flex items-center gap-1.5 text-[12.5px] font-medium text-[var(--text-muted)]">
                <Truck className="h-4 w-4 shrink-0 text-[var(--accent-green-text)]" />
                <span>{FARM_DATA.visitSection.courierTag[lang]}</span>
              </p>
            </div>

            {/* Verified Farm Offerings grid — fills card thoughtfully with useful facts */}
            <div className="relative z-10 border-t border-[var(--border-subtle)] pt-4">
              <p className="mb-2.5 text-[12px] font-semibold text-[var(--text-muted)]">
                {lang === "ml" ? "ഫാമിൽ ലഭ്യമായ വിഭാഗങ്ങൾ" : "What you can order here"}
              </p>
              <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-2">
                {FARM_OFFERINGS.map((item) => (
                  <span
                    key={item.en}
                    className="inline-flex items-center gap-1.5 rounded-[9px] border border-[var(--glass-border)] bg-[var(--glass-pill)] px-2.5 py-1.5 text-[12px] font-medium text-[var(--text-secondary)]"
                  >
                    <Check className="h-3.5 w-3.5 shrink-0 text-[var(--accent-green-text)]" />
                    <span className="truncate">{item[lang]}</span>
                  </span>
                ))}
              </div>
            </div>

            {/* Direct Action Buttons */}
            <div className="relative z-10 mt-auto grid grid-cols-2 gap-2.5">
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="mfh-btn col-span-2 inline-flex h-11 items-center justify-center gap-2 rounded-[12px] bg-[var(--accent-green-btn)] px-4 text-[14px] font-bold text-white hover:bg-[var(--accent-green-btn-hover)]"
              >
                <MessageCircle className="h-4.5 w-4.5" />
                <span>{FARM_DATA.business.whatsappDisplay}</span>
              </a>

              <a
                href={FARM_DATA.business.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mfh-glass-pill inline-flex h-10 items-center justify-center gap-1.5 rounded-[11px] px-3 text-[12.5px] font-semibold text-[var(--text-primary)]"
              >
                <MapPin className="h-3.5 w-3.5 text-[var(--accent-magenta-text)]" />
                <span>{lang === "ml" ? "മാപ്പ്" : "Google Maps"}</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>

              <a
                href={FARM_DATA.business.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mfh-glass-pill inline-flex h-10 items-center justify-center gap-1.5 rounded-[11px] px-3 text-[12.5px] font-semibold text-[var(--text-primary)]"
              >
                <Instagram className="h-3.5 w-3.5 text-[var(--accent-magenta-text)]" />
                <span>Instagram</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>

              <a
                href={FARM_DATA.business.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mfh-glass-pill col-span-2 inline-flex h-10 items-center justify-center gap-1.5 rounded-[11px] px-3 text-[12.5px] font-semibold text-[var(--text-primary)]"
              >
                <Play className="h-3.5 w-3.5 text-[var(--accent-aqua-text)]" />
                <span>{FARM_DATA.visitSection.youtubeLabel[lang]}</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </SpotlightCard>
        </div>

        {/* Balanced 4-tile real farm photo window */}
        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {FARM_WINDOWS.map((win) => (
            <figure
              key={win.src}
              className="mfh-glass-card group overflow-hidden rounded-[18px] p-1.5"
            >
              <div className="mfh-img-bg relative aspect-[16/10] w-full overflow-hidden rounded-[13px]">
                <Image
                  src={win.src}
                  alt={win.alt[lang]}
                  fill
                  sizes="(max-width: 639px) 94vw, (max-width: 1023px) 47vw, 24vw"
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />
              </div>
              <figcaption className="px-2.5 py-2 text-[12px] font-medium text-[var(--text-muted)]">
                {win.caption[lang]}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </div>
  );
}
