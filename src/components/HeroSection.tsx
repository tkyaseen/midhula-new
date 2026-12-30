"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import {
  FARM_DATA,
  type Lang,
  buildWhatsAppUrl,
} from "@/data/farmData";
import { SearchIcon, WhatsAppIcon } from "./Icons";
import { TactileLink } from "./TactileLink";

interface HeroSectionProps {
  lang: Lang;
  onOpenSearch: () => void;
}

export function HeroSection({ lang, onOpenSearch }: HeroSectionProps) {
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
      className="always-dark relative overflow-hidden bg-black text-[#edebec]"
    >
      {/* Subtle perforated carbon-disc backdrop accent along the bottom edge */}
      <div
        aria-hidden="true"
        className="mfh-carbon-grid-dark pointer-events-none absolute inset-x-0 bottom-0 h-28 opacity-70"
      />

      <div className="mfh-container relative flex min-h-[calc(100svh-4rem)] flex-col justify-end lg:min-h-[clamp(620px,78svh,880px)] lg:flex-row lg:items-center lg:justify-between">
        {/* Real swimming betta footage blended seamlessly into pure black */}
        <div
          className={`relative -mx-[clamp(0.875rem,2.8vw,3.5rem)] w-[calc(100%+2*clamp(0.875rem,2.8vw,3.5rem))] shrink-0 lg:pointer-events-none lg:absolute lg:inset-y-0 lg:right-0 lg:mx-0 lg:h-full lg:w-[66%] ${
            lang === "ml" ? "h-[35svh] sm:h-[42svh]" : "h-[43svh] sm:h-[48svh]"
          }`}
        >
          {prefersReducedMotion ? (
            <Image
              src={FARM_DATA.business.heroPosterPath}
              alt={FARM_DATA.hero.posterAlt[lang]}
              fill
              priority
              sizes="(max-width: 1023px) 100vw, 66vw"
              className="object-cover object-[66%_center]"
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
              className="h-full w-full object-cover object-[66%_center] lg:object-center"
            >
              <source src={FARM_DATA.business.heroVideoPath} type="video/mp4" />
            </video>
          )}

          {/* Smooth pure-black edge feathering */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_top,#000000_0%,rgba(0,0,0,0.22)_35%,transparent_68%)] lg:bg-[linear-gradient(to_right,#000000_0%,rgba(0,0,0,0.48)_20%,transparent_52%)]"
          />
        </div>

        {/* Fluid hero copy scaling effortlessly from 360px phone to 17" laptop & TV */}
        <div
          className={`relative z-10 flex flex-1 flex-col justify-end pt-2 sm:pb-12 lg:max-w-[min(46vw,680px)] lg:flex-none lg:py-20 ${
            lang === "ml" ? "pb-7" : "pb-10"
          }`}
        >
          {/* Official MFH logo triad rule (magenta / green / cobalt) */}
          <div
            aria-hidden="true"
            className="mb-5 flex h-[3.5px] w-28 overflow-hidden rounded-full"
          >
            <span className="h-full w-14 bg-[#d6018d]" />
            <span className="h-full w-8 bg-[#0f8f11]" />
            <span className="h-full w-6 bg-[#3145e8]" />
          </div>

          <h1
            className={`font-[family-name:var(--font-heading)] text-[clamp(1.95rem,4.9vw,4.9rem)] font-bold tracking-[-0.02em] text-[#edebec] ${
              lang === "ml" ? "leading-[1.22]" : "leading-[1.06]"
            }`}
          >
            {FARM_DATA.hero.headline[lang]}
          </h1>

          <p className="mt-4 text-[clamp(1.05rem,1.4vw,1.35rem)] font-medium text-[#e6e4e5]">
            {FARM_DATA.business.tagline[lang]}
          </p>

          <p className="mt-2.5 max-w-[46ch] text-[clamp(0.92rem,1.05vw,1.12rem)] leading-relaxed text-[#bebcbd]">
            {FARM_DATA.hero.subline[lang]}
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3.5 sm:gap-5">
            <TactileLink
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-[5px] bg-[#0b6e0d] px-5 py-3 text-[15px] font-semibold text-white hover:bg-[#0d8510]"
            >
              <WhatsAppIcon className="h-5 w-5 shrink-0" />
              <span>{FARM_DATA.hero.primaryCta[lang]}</span>
            </TactileLink>

            <button
              type="button"
              onClick={onOpenSearch}
              className="mfh-btn inline-flex min-h-12 cursor-pointer items-center gap-2 rounded-[5px] border border-white/25 bg-white/5 px-4 py-3 text-[15px] font-medium text-[#edebec] hover:border-[#d6018d] hover:bg-white/10"
            >
              <SearchIcon className="h-4 w-4 text-[#f376c6]" />
              <span>{FARM_DATA.hero.secondaryCta[lang]}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Crisp triad bottom edge separating hero cleanly in both Dark & Light modes */}
      <div aria-hidden="true" className="flex h-[2px] w-full">
        <span className="h-full w-1/3 bg-[#ab1076]" />
        <span className="h-full w-1/3 bg-[#0f8f11]" />
        <span className="h-full w-1/3 bg-[#111e9a]" />
      </div>
    </section>
  );
}
