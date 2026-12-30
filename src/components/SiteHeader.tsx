"use client";

import Image from "next/image";
import { useState } from "react";
import {
  FARM_DATA,
  type Lang,
  buildWhatsAppUrl,
} from "@/data/farmData";
import { CloseIcon, MenuIcon, WhatsAppIcon } from "./Icons";

interface SiteHeaderProps {
  lang: Lang;
  onToggleLang: (next: Lang) => void;
}

export function SiteHeader({ lang, onToggleLang }: SiteHeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems = [
    { href: "#fish", label: FARM_DATA.nav.fish[lang] },
    { href: "#journey", label: FARM_DATA.nav.journey[lang] },
    { href: "#farm", label: FARM_DATA.nav.farm[lang] },
    { href: "#instagram", label: FARM_DATA.nav.instagram[lang] },
    { href: "#visit", label: FARM_DATA.nav.visit[lang] },
  ];

  const whatsappHref = buildWhatsAppUrl(FARM_DATA.hero.defaultWhatsappMessage);

  return (
    <header className="dark-surface sticky top-0 z-40 border-b border-white/10 bg-[#0b0a0b]/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-2 px-3 sm:px-6">
        <a
          href="#top"
          className="flex min-w-0 items-center gap-2 text-[#edebec] transition-opacity hover:opacity-90"
          aria-label={FARM_DATA.business.name}
        >
          <Image
            src={FARM_DATA.business.logoPath}
            alt="Midhula Farm Hut logo"
            width={40}
            height={40}
            priority
            className="h-9 w-9 shrink-0 rounded-full sm:h-10 sm:w-10"
          />
          <span className="truncate font-[family-name:var(--font-heading)] text-[15px] font-bold leading-none tracking-[-0.01em] sm:text-lg">
            {FARM_DATA.business.name}
          </span>
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-6 lg:flex"
        >
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="whitespace-nowrap text-sm font-medium text-[#d2d1d1] transition-colors hover:text-[#edebec]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <div
            role="group"
            aria-label="Language switch"
            className="flex items-center border-b border-white/15 pb-0.5 text-xs font-semibold sm:text-[13px]"
          >
            <button
              type="button"
              onClick={() => onToggleLang("en")}
              aria-pressed={lang === "en"}
              className={`cursor-pointer px-1.5 py-1 transition-colors ${
                lang === "en"
                  ? "border-b-2 border-[#d6018d] text-[#edebec]"
                  : "border-b-2 border-transparent text-[#a5a3a4] hover:text-[#edebec]"
              }`}
            >
              EN
            </button>
            <span className="text-white/25" aria-hidden="true">
              /
            </span>
            <button
              type="button"
              onClick={() => onToggleLang("ml")}
              aria-pressed={lang === "ml"}
              className={`cursor-pointer px-1.5 py-1 transition-colors ${
                lang === "ml"
                  ? "border-b-2 border-[#d6018d] text-[#edebec]"
                  : "border-b-2 border-transparent text-[#a5a3a4] hover:text-[#edebec]"
              }`}
            >
              മല
            </button>
          </div>

          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${FARM_DATA.nav.whatsapp[lang]} ${FARM_DATA.business.whatsappDisplay}`}
            className="inline-flex h-9 items-center justify-center gap-1.5 rounded-[3px] bg-[#0b6e0d] px-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#08590a] sm:px-3.5 sm:text-sm"
          >
            <WhatsAppIcon className="h-4 w-4 shrink-0" />
            <span className="hidden sm:inline">{FARM_DATA.nav.whatsapp[lang]}</span>
          </a>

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
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-[3px] border border-white/15 text-[#edebec] transition-colors hover:bg-white/10 lg:hidden"
          >
            {menuOpen ? (
              <CloseIcon className="h-5 w-5" />
            ) : (
              <MenuIcon className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Mobile navigation"
          className="border-t border-white/10 bg-[#0b0a0b] px-4 py-3 lg:hidden"
        >
          <ul className="flex flex-col divide-y divide-white/10">
            {navItems.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="block py-3 text-[15px] font-medium text-[#edebec] transition-colors hover:text-white"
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
