"use client";

import { useEffect, useState } from "react";
import {
  FARM_DATA,
  type Lang,
  buildWhatsAppUrl,
} from "@/data/farmData";
import { WhatsAppIcon } from "./Icons";

interface StickyWhatsAppProps {
  lang: Lang;
}

export function StickyWhatsApp({ lang }: StickyWhatsAppProps) {
  const [visible, setVisible] = useState(false);
  const href = buildWhatsAppUrl(FARM_DATA.hero.defaultWhatsappMessage);

  useEffect(() => {
    const hero = document.getElementById("top");
    if (!hero) {
      const id = requestAnimationFrame(() => setVisible(true));
      return () => cancelAnimationFrame(id);
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        setVisible(!entry.isIntersecting);
      },
      { threshold: 0.15 }
    );
    observer.observe(hero);
    return () => observer.disconnect();
  }, []);

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${FARM_DATA.hero.primaryCta[lang]} (${FARM_DATA.business.whatsappDisplay})`}
      aria-hidden={!visible}
      tabIndex={visible ? 0 : -1}
      style={{
        bottom: "max(1rem, env(safe-area-inset-bottom))",
      }}
      className={`fixed right-4 z-30 inline-flex h-11 items-center gap-1.5 rounded-full bg-[#0b6e0d] px-3.5 text-[13px] font-semibold text-white shadow-[0_6px_18px_rgba(0,0,0,0.34)] transition-all duration-200 hover:bg-[#08590a] md:hidden ${
        visible
          ? "translate-y-0 opacity-100"
          : "pointer-events-none translate-y-4 opacity-0"
      }`}
    >
      <WhatsAppIcon className="h-4 w-4 shrink-0" />
      <span>{FARM_DATA.nav.whatsapp[lang]}</span>
    </a>
  );
}
