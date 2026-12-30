"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { ArrowUpRight, MapPin, MessageCircle } from "lucide-react";
import { FARM_DATA, buildWhatsAppUrl } from "@/data/farmData";
import { InstagramGlyph as Instagram } from "./BrandGlyphs";
import { useStore } from "./StoreProvider";

export function AboutClient() {
  const { lang } = useStore();
  const waHref = buildWhatsAppUrl(FARM_DATA.hero.defaultWhatsappMessage);
  const addressLines =
    lang === "ml"
      ? FARM_DATA.business.addressMl
      : FARM_DATA.business.addressLines;

  return (
    <div className="mfh-carbon-grid bg-[var(--bg-page)] py-10 sm:py-16">
      <div className="mfh-container">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-14">
          <motion.figure
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-6"
          >
            <div className="mfh-img-bg relative aspect-[4/5] w-full overflow-hidden rounded-[12px] border border-[var(--border-strong)] shadow-[var(--shadow-card)] sm:aspect-[4/3] lg:aspect-[4/5]">
              <Image
                src={FARM_DATA.farmStory.primaryImage.src}
                alt={FARM_DATA.farmStory.primaryImage.alt[lang]}
                fill
                sizes="(max-width: 1023px) 94vw, 48vw"
                className="object-cover"
              />
            </div>
            <figcaption className="mt-2.5 text-[13px] text-[var(--text-muted)]">
              {FARM_DATA.farmStory.primaryImage.caption[lang]}
            </figcaption>
          </motion.figure>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="lg:col-span-6 lg:pt-2"
          >
            <h1 className="font-[family-name:var(--font-heading)] text-[clamp(1.85rem,3.8vw,3.1rem)] font-bold leading-tight text-[var(--text-primary)]">
              {FARM_DATA.farmStory.heading[lang]}
            </h1>

            <div className="mt-5 space-y-4 text-[15.5px] leading-relaxed text-[var(--text-secondary)]">
              {FARM_DATA.farmStory.paragraphs.map((p, i) => (
                <p key={i}>{p[lang]}</p>
              ))}
            </div>

            <figure className="mt-8 border-t border-[var(--border-subtle)] pt-6">
              <div className="mfh-img-bg relative aspect-[16/10] w-full overflow-hidden rounded-[10px] border border-[var(--border-subtle)]">
                <Image
                  src={FARM_DATA.farmStory.secondaryImage.src}
                  alt={FARM_DATA.farmStory.secondaryImage.alt[lang]}
                  fill
                  sizes="(max-width: 1023px) 94vw, 48vw"
                  className="object-cover"
                />
              </div>
              <figcaption className="mt-2 text-[13px] text-[var(--text-muted)]">
                {FARM_DATA.farmStory.secondaryImage.caption[lang]}
              </figcaption>
            </figure>

            {/* Contact & Directions card */}
            <div className="mt-10 rounded-[12px] border border-[var(--border-strong)] bg-[var(--bg-elevated)] p-6">
              <h2 className="font-[family-name:var(--font-heading)] text-xl font-bold text-[var(--text-primary)]">
                {FARM_DATA.visitSection.heading[lang]}
              </h2>
              <address className="mt-3 not-italic text-[14.5px] leading-relaxed text-[var(--text-secondary)]">
                {addressLines.map((line) => (
                  <span key={line} className="block">{line}</span>
                ))}
              </address>

              <div className="mt-5 flex flex-wrap gap-3">
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mfh-btn inline-flex h-11 items-center gap-2 rounded-[8px] bg-[#0b7a0e] px-4 text-[14px] font-semibold text-white"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>{FARM_DATA.business.whatsappDisplay}</span>
                </a>
                <a
                  href={FARM_DATA.business.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mfh-btn inline-flex h-11 items-center gap-1.5 rounded-[8px] border border-[var(--border-strong)] px-4 text-[14px] font-semibold text-[var(--text-primary)]"
                >
                  <MapPin className="h-4 w-4 text-[var(--accent-magenta-text)]" />
                  <span>{FARM_DATA.visitSection.mapsCta[lang]}</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
                <a
                  href={FARM_DATA.business.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mfh-btn inline-flex h-11 items-center gap-1.5 rounded-[8px] border border-[var(--border-strong)] px-4 text-[14px] font-semibold text-[var(--text-primary)]"
                >
                  <Instagram className="h-4 w-4" />
                  <span>{FARM_DATA.business.instagramHandle}</span>
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
