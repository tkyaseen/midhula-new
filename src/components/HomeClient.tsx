"use client";

import { useEffect, useState } from "react";
import type { Lang } from "@/data/farmData";
import { FarmStorySection } from "./FarmStorySection";
import { FishCatalogueSection } from "./FishCatalogueSection";
import { HeroSection } from "./HeroSection";
import { InstagramSection } from "./InstagramSection";
import { PondToTankJourney } from "./PondToTankJourney";
import { SiteHeader } from "./SiteHeader";
import { StickyWhatsApp } from "./StickyWhatsApp";
import { VisitFooterSection } from "./VisitFooterSection";

export function HomeClient() {
  const [lang, setLang] = useState<Lang>("en");

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-50 focus:rounded-[3px] focus:bg-[#edebec] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#0b0a0b]"
      >
        Skip to content
      </a>

      <SiteHeader lang={lang} onToggleLang={setLang} />

      <main id="main-content" className="flex-1">
        <HeroSection lang={lang} />
        <FishCatalogueSection lang={lang} />
        <PondToTankJourney lang={lang} />
        <FarmStorySection lang={lang} />
        <InstagramSection lang={lang} />
      </main>

      <VisitFooterSection lang={lang} />
      <StickyWhatsApp lang={lang} />
    </>
  );
}
