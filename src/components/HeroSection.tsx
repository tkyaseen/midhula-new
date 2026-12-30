"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import {
  FARM_DATA,
  type Lang,
  buildWhatsAppUrl,
} from "@/data/farmData";
import { ArrowRightIcon, WhatsAppIcon } from "./Icons";

interface HeroSectionProps {
  lang: Lang;
}

export function HeroSection({ lang }: HeroSectionProps) {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setPrefersReducedMotion(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const whatsappHref = buildWhatsAppUrl(FARM_DATA.hero.defaultWhatsappMessage);

  return (
    <section
      id="top"
      className="dark-surface relative overflow-hidden bg-black text-[#edebec]"
    >
      {/* Mobile-first composition: video clearly fills the upper stage, text anchors below */}
      <div className="relative mx-auto flex min-h-[calc(100svh-4rem)] max-w-6xl flex-col justify-end lg:min-h-[680px] lg:flex-row lg:items-center lg:justify-between lg:px-6">
        {/* Real swimming betta footage blended seamlessly into pure #000000 */}
        <div
          className={`relative w-full shrink-0 lg:pointer-events-none lg:absolute lg:inset-y-0 lg:right-0 lg:h-full lg:w-[68%] ${
            lang === "ml" ? "h-[36svh] sm:h-[42svh]" : "h-[44svh] sm:h-[48svh]"
          }`}
        >
          {prefersReducedMotion ? (
            <Image
              src={FARM_DATA.business.heroPosterPath}
              alt={FARM_DATA.hero.posterAlt[lang]}
              fill
              priority
              sizes="(max-width: 1023px) 100vw, 68vw"
              className="object-cover object-[68%_center]"
            />
          ) : (
            <video
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              poster={FARM_DATA.business.heroPosterPath}
              aria-label={FARM_DATA.hero.posterAlt[lang]}
              className="h-full w-full object-cover object-[68%_center] lg:object-center"
            >
              <source src={FARM_DATA.business.heroVideoPath} type="video/mp4" />
            </video>
          )}

          {/* Edge feathering into solid black so there are zero hard frame seams */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_top,#000000_0%,rgba(0,0,0,0.22)_34%,transparent_68%)] lg:bg-[linear-gradient(to_right,#000000_0%,rgba(0,0,0,0.45)_22%,transparent_50%)]"
          />
        </div>

        {/* Calm, direct copy */}
        <div
          className={`relative z-10 flex flex-1 flex-col justify-end px-4 pt-2 sm:px-6 sm:pb-14 lg:max-w-[540px] lg:flex-none lg:px-0 lg:py-20 ${
            lang === "ml" ? "pb-8" : "pb-10"
          }`}
        >
          {/* Midhula logo color triad rule (magenta / green / cobalt) */}
          <div
            aria-hidden="true"
            className="mb-5 flex h-[3px] w-24 overflow-hidden"
          >
            <span className="h-full w-12 bg-[#ab1076]" />
            <span className="h-full w-7 bg-[#0f8f11]" />
            <span className="h-full w-5 bg-[#111e9a]" />
          </div>

          <h1
            className={`font-[family-name:var(--font-heading)] text-[clamp(2rem,6.6vw,3.85rem)] font-bold tracking-[-0.015em] text-[#edebec] ${
              lang === "ml" ? "leading-[1.22]" : "leading-[1.09]"
            }`}
          >
            {FARM_DATA.hero.headline[lang]}
          </h1>

          <p className="mt-4 text-[17px] font-medium text-[#e4e1e2] sm:text-lg">
            {FARM_DATA.business.tagline[lang]}
          </p>

          <p className="mt-2.5 max-w-[44ch] text-[15px] leading-relaxed text-[#bdbbbb]">
            {FARM_DATA.hero.subline[lang]}
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-4">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-[3px] bg-[#0b6e0d] px-5 py-3 text-[15px] font-semibold text-white transition-colors hover:bg-[#08590a]"
            >
              <WhatsAppIcon className="h-5 w-5 shrink-0" />
              <span>{FARM_DATA.hero.primaryCta[lang]}</span>
            </a>

            <a
              href="#fish"
              className="inline-flex items-center gap-1.5 border-b border-white/40 pb-1 text-[15px] font-medium text-[#edebec] transition-colors hover:border-[#d6018d] hover:text-white"
            >
              <span>{FARM_DATA.hero.secondaryCta[lang]}</span>
              <ArrowRightIcon className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
