"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { ArrowUpRight, MapPin, MessageCircle, Play, Truck } from "lucide-react";
import { FARM_DATA, buildWhatsAppUrl } from "@/data/farmData";
import { InstagramGlyph as Instagram } from "./BrandGlyphs";
import { LeadQuoteWidget } from "./LeadQuoteWidget";
import { SpotlightCard } from "./SpotlightCard";
import { useStore } from "./StoreProvider";

export function AboutClient() {
  const { lang } = useStore();
  const waHref = buildWhatsAppUrl(FARM_DATA.hero.defaultWhatsappMessage);
  const addressLines =
    lang === "ml"
      ? FARM_DATA.business.addressMl
      : FARM_DATA.business.addressLines;

  return (
    <div className="mfh-ambient-canvas min-h-[75vh] py-10 sm:py-14">
      <div className="mfh-container">
        {/* Lean, action-first page header (zero long story filler) */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-3xl"
        >
          <h1 className="font-[family-name:var(--font-heading)] text-[clamp(1.85rem,3.9vw,3.2rem)] font-bold leading-tight text-[var(--text-primary)]">
            {lang === "ml" ? "ഓർഡർ, കൊറിയർ & ഫാം വിലാസം" : "Order, courier & visit"}
          </h1>
          <p className="mt-2.5 text-[15px] leading-relaxed text-[var(--text-secondary)] sm:text-[16px]">
            {lang === "ml"
              ? "നൂലുവള്ളി, ചെമ്പൂച്ചിറയിലെ കുടുംബ സംരംഭമായ അലങ്കാര-ഭക്ഷ്യ മത്സ്യ ഫാം. ലഭ്യതയും കൊറിയർ നിരക്കും നേരിട്ട് വാട്സാപ്പിൽ ഉറപ്പാക്കാം."
              : "Family-run ornamental and edible fish farm in Nooluvally, Thrissur. Check live stock, confirm courier charges to your PIN, or plan a pickup directly on WhatsApp."}
          </p>
        </motion.div>

        {/* Bento Layout: Interactive Lead Form + Direct Contact Hub + Real Farm Shots */}
        <div className="mt-8 grid grid-cols-1 gap-4 lg:grid-cols-12 lg:gap-5">
          {/* Interactive WhatsApp Lead / Quote Widget */}
          <SpotlightCard
            spotColor="rgba(67, 87, 255, 0.16)"
            className="p-6 sm:p-8 lg:col-span-7"
          >
            <LeadQuoteWidget />
          </SpotlightCard>

          {/* Direct Channels & Address Card */}
          <SpotlightCard
            spotColor="rgba(171, 16, 118, 0.15)"
            className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-5"
          >
            <div className="relative z-10">
              <p className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-[var(--accent-magenta-text)]">
                <MapPin className="h-3.5 w-3.5" />
                <span>{FARM_DATA.visitSection.addressLabel[lang]}</span>
              </p>
              <h2 className="mt-1 font-[family-name:var(--font-heading)] text-2xl font-bold text-[var(--text-primary)]">
                {FARM_DATA.business.name}
              </h2>

              <address className="mt-3 not-italic text-[14.5px] leading-relaxed text-[var(--text-secondary)]">
                {addressLines.map((line) => (
                  <span key={line} className="block">{line}</span>
                ))}
              </address>

              <p className="mt-3 inline-flex items-center gap-1.5 text-[13px] font-medium text-[var(--text-muted)]">
                <Truck className="h-4 w-4 shrink-0 text-[var(--accent-green-text)]" />
                <span>{FARM_DATA.visitSection.courierTag[lang]}</span>
              </p>
            </div>

            <div className="relative z-10 mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="mfh-btn inline-flex h-11 items-center justify-center gap-2 rounded-[12px] bg-[var(--accent-green-btn)] px-4 text-[14px] font-bold text-white hover:bg-[var(--accent-green-btn-hover)] sm:col-span-2"
              >
                <MessageCircle className="h-4.5 w-4.5" />
                <span>{FARM_DATA.business.whatsappDisplay}</span>
              </a>

              <a
                href={FARM_DATA.business.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mfh-glass-pill inline-flex h-10.5 items-center justify-center gap-1.5 rounded-[11px] px-3 text-[13px] font-semibold text-[var(--text-primary)]"
              >
                <MapPin className="h-4 w-4 text-[var(--accent-magenta-text)]" />
                <span>{lang === "ml" ? "ഗൂഗിൾ മാപ്പ്" : "Google Maps"}</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>

              <a
                href={FARM_DATA.business.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mfh-glass-pill inline-flex h-10.5 items-center justify-center gap-1.5 rounded-[11px] px-3 text-[13px] font-semibold text-[var(--text-primary)]"
              >
                <Instagram className="h-4 w-4 text-[var(--accent-magenta-text)]" />
                <span>Instagram</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>

              <a
                href={FARM_DATA.business.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mfh-glass-pill inline-flex h-10.5 items-center justify-center gap-1.5 rounded-[11px] px-3 text-[13px] font-semibold text-[var(--text-primary)] sm:col-span-2"
              >
                <Play className="h-4 w-4 text-[var(--accent-cobalt-text)]" />
                <span>{FARM_DATA.visitSection.youtubeLabel[lang]}</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </SpotlightCard>

          {/* Compact Real Farm Photo Strip (2 clean shots, no walls of text) */}
          <figure className="mfh-glass-card overflow-hidden rounded-[22px] p-2 lg:col-span-6">
            <div className="mfh-img-bg relative aspect-[16/10] w-full overflow-hidden rounded-[16px]">
              <Image
                src={FARM_DATA.farmStory.primaryImage.src}
                alt={FARM_DATA.farmStory.primaryImage.alt[lang]}
                fill
                sizes="(max-width: 1023px) 94vw, 48vw"
                className="object-cover"
              />
            </div>
            <figcaption className="px-3 py-2.5 text-[12.5px] font-medium text-[var(--text-muted)]">
              {FARM_DATA.farmStory.primaryImage.caption[lang]}
            </figcaption>
          </figure>

          <figure className="mfh-glass-card overflow-hidden rounded-[22px] p-2 lg:col-span-6">
            <div className="mfh-img-bg relative aspect-[16/10] w-full overflow-hidden rounded-[16px]">
              <Image
                src={FARM_DATA.farmStory.secondaryImage.src}
                alt={FARM_DATA.farmStory.secondaryImage.alt[lang]}
                fill
                sizes="(max-width: 1023px) 94vw, 48vw"
                className="object-cover"
              />
            </div>
            <figcaption className="px-3 py-2.5 text-[12.5px] font-medium text-[var(--text-muted)]">
              {FARM_DATA.farmStory.secondaryImage.caption[lang]}
            </figcaption>
          </figure>
        </div>
      </div>
    </div>
  );
}
