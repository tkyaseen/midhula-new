"use client";

import Image from "next/image";
import { useState } from "react";
import {
  FARM_DATA,
  type Lang,
  type ThemeMode,
  buildWhatsAppUrl,
} from "@/data/farmData";
import {
  CloseIcon,
  MenuIcon,
  MoonIcon,
  SearchIcon,
  SunIcon,
  WhatsAppIcon,
} from "./Icons";
import { TactileLink } from "./TactileLink";

interface SiteHeaderProps {
  lang: Lang;
  theme: ThemeMode;
  onToggleLang: (next: Lang) => void;
  onToggleTheme: () => void;
  onOpenSearch: () => void;
}

export function SiteHeader({
  lang,
  theme,
  onToggleLang,
  onToggleTheme,
  onOpenSearch,
}: SiteHeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems = [
    { href: "#catalog", label: FARM_DATA.nav.catalog[lang] },
    { href: "#fish", label: FARM_DATA.nav.fish[lang] },
    { href: "#journey", label: FARM_DATA.nav.journey[lang] },
    { href: "#farm", label: FARM_DATA.nav.farm[lang] },
    { href: "#instagram", label: FARM_DATA.nav.instagram[lang] },
    { href: "#visit", label: FARM_DATA.nav.visit[lang] },
  ];

  const whatsappHref = buildWhatsAppUrl(FARM_DATA.hero.defaultWhatsappMessage);

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--border-subtle)] bg-[var(--bg-header)] backdrop-blur-md transition-colors duration-200">
      {/* Subtle branded loading sweep in exact MFH logo triad */}
      <div
        aria-hidden="true"
        className="mfh-load-bar pointer-events-none absolute inset-x-0 top-0 h-[2.5px]"
      />

      <div className="mfh-container flex h-16 items-center justify-between gap-2">
        <a
          href="#top"
          className="flex min-w-0 items-center gap-2 text-[var(--text-primary)] transition-opacity hover:opacity-85 sm:gap-2.5"
          aria-label={FARM_DATA.business.name}
        >
          <Image
            src={FARM_DATA.business.logoPath}
            alt="Midhula Farm Hut logo"
            width={42}
            height={42}
            priority
            className="h-9 w-9 shrink-0 rounded-full ring-1 ring-[var(--border-strong)] sm:h-10 sm:w-10"
          />
          <span className="truncate font-[family-name:var(--font-heading)] text-[14px] font-bold leading-none tracking-[-0.01em] sm:text-[17px]">
            <span className="hidden min-[400px]:inline">
              {FARM_DATA.business.name}
            </span>
            <span className="min-[400px]:hidden">Midhula</span>
          </span>
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-5 lg:flex xl:gap-7"
        >
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="whitespace-nowrap text-[14px] font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2.5">
          {/* Quick search trigger */}
          <button
            type="button"
            onClick={onOpenSearch}
            aria-label={FARM_DATA.nav.search[lang]}
            className="mfh-btn inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-[5px] border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-primary)] hover:border-[var(--border-strong)] hover:bg-[var(--bg-elevated-2)]"
          >
            <SearchIcon className="h-4 w-4" />
          </button>

          {/* Dark / Light theme toggle */}
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={
              theme === "dark"
                ? FARM_DATA.nav.lightMode[lang]
                : FARM_DATA.nav.darkMode[lang]
            }
            title={
              theme === "dark"
                ? FARM_DATA.nav.lightMode[lang]
                : FARM_DATA.nav.darkMode[lang]
            }
            className="mfh-btn inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-[5px] border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-primary)] hover:border-[var(--border-strong)] hover:bg-[var(--bg-elevated-2)]"
          >
            {theme === "dark" ? (
              <SunIcon className="h-4 w-4" />
            ) : (
              <MoonIcon className="h-4 w-4" />
            )}
          </button>

          {/* Language toggle */}
          <div
            role="group"
            aria-label="Language switch"
            className="flex items-center border-b border-[var(--border-strong)] pb-0.5 text-[12px] font-semibold"
          >
            <button
              type="button"
              onClick={() => onToggleLang("en")}
              aria-pressed={lang === "en"}
              className={`cursor-pointer px-1.5 py-1 transition-colors ${
                lang === "en"
                  ? "border-b-2 border-[var(--accent-magenta-bright)] text-[var(--text-primary)]"
                  : "border-b-2 border-transparent text-[var(--text-muted)] hover:text-[var(--text-primary)]"
              }`}
            >
              EN
            </button>
            <span className="text-[var(--text-muted)]/40" aria-hidden="true">
              /
            </span>
            <button
              type="button"
              onClick={() => onToggleLang("ml")}
              aria-pressed={lang === "ml"}
              className={`cursor-pointer px-1.5 py-1 transition-colors ${
                lang === "ml"
                  ? "border-b-2 border-[var(--accent-magenta-bright)] text-[var(--text-primary)]"
                  : "border-b-2 border-transparent text-[var(--text-muted)] hover:text-[var(--text-primary)]"
              }`}
            >
              മല
            </button>
          </div>

          <TactileLink
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${FARM_DATA.nav.whatsapp[lang]} ${FARM_DATA.business.whatsappDisplay}`}
            className="inline-flex h-9 items-center justify-center gap-1.5 rounded-[5px] bg-[var(--accent-green-btn)] px-2.5 text-[13px] font-semibold text-white hover:bg-[var(--accent-green-btn-hover)] sm:px-3.5"
          >
            <WhatsAppIcon className="h-4 w-4 shrink-0" />
            <span className="hidden sm:inline">
              {FARM_DATA.nav.whatsapp[lang]}
            </span>
          </TactileLink>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={
              menuOpen
                ? FARM_DATA.nav.menuClose[lang]
                : FARM_DATA.nav.menuOpen[lang]
            }
            className="mfh-btn inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-[5px] border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-primary)] hover:bg-[var(--bg-elevated-2)] lg:hidden"
          >
            {menuOpen ? (
              <CloseIcon className="h-4.5 w-4.5" />
            ) : (
              <MenuIcon className="h-4.5 w-4.5" />
            )}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Mobile navigation"
          className="mfh-panel-in border-t border-[var(--border-subtle)] bg-[var(--bg-page)] px-4 py-3 lg:hidden"
        >
          <ul className="flex flex-col divide-y divide-[var(--border-subtle)]">
            {navItems.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="block py-3 text-[15px] font-medium text-[var(--text-primary)] transition-colors hover:text-[var(--accent-magenta-text)]"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
