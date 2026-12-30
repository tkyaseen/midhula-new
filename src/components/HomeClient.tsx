"use client";

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import type { Lang, ThemeMode } from "@/data/farmData";
import { FarmStorySection } from "./FarmStorySection";
import { FishCatalogueSection } from "./FishCatalogueSection";
import { HeroSection } from "./HeroSection";
import { InstagramSection } from "./InstagramSection";
import { PondToTankJourney } from "./PondToTankJourney";
import { SiteHeader } from "./SiteHeader";
import { StickyWhatsApp } from "./StickyWhatsApp";
import { VendorCatalogSection } from "./VendorCatalogSection";
import { VisitFooterSection } from "./VisitFooterSection";

const themeListeners = new Set<() => void>();

function subscribeTheme(callback: () => void) {
  themeListeners.add(callback);
  return () => {
    themeListeners.delete(callback);
  };
}

function getClientThemeSnapshot(): ThemeMode {
  const attr = document.documentElement.getAttribute("data-theme");
  return attr === "light" ? "light" : "dark";
}

function getServerThemeSnapshot(): ThemeMode {
  return "dark";
}

export function HomeClient() {
  const [lang, setLang] = useState<Lang>("en");
  const theme = useSyncExternalStore(
    subscribeTheme,
    getClientThemeSnapshot,
    getServerThemeSnapshot
  );
  const searchInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const toggleTheme = useCallback(() => {
    const next: ThemeMode =
      getClientThemeSnapshot() === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    try {
      localStorage.setItem("mfh-theme", next);
    } catch {
      // Ignore storage errors in restricted browsing modes
    }
    themeListeners.forEach((listener) => listener());
  }, []);

  const handleOpenSearch = useCallback(() => {
    const fishEl = document.getElementById("fish");
    fishEl?.scrollIntoView({ behavior: "smooth" });
    window.setTimeout(() => {
      searchInputRef.current?.focus({ preventScroll: true });
    }, 350);
  }, []);

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-50 focus:rounded-[4px] focus:bg-[#edebec] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#0b0a0b]"
      >
        Skip to content
      </a>

      <SiteHeader
        lang={lang}
        theme={theme}
        onToggleLang={setLang}
        onToggleTheme={toggleTheme}
        onOpenSearch={handleOpenSearch}
      />

      <main id="main-content" className="flex-1">
        <HeroSection lang={lang} onOpenSearch={handleOpenSearch} />
        <VendorCatalogSection lang={lang} />
        <FishCatalogueSection lang={lang} searchInputRef={searchInputRef} />
        <PondToTankJourney lang={lang} />
        <FarmStorySection lang={lang} />
        <InstagramSection lang={lang} />
      </main>

      <VisitFooterSection lang={lang} />
      <StickyWhatsApp lang={lang} />
    </>
  );
}
