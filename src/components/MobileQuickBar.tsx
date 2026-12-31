"use client";

import { AnimatePresence, motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { FARM_DATA, buildWhatsAppUrl } from "@/data/farmData";
import { formatRupees } from "@/lib/cartUtils";
import { FishBagIcon, WhatsAppGlyph as MessageCircle } from "./BrandGlyphs";
import { useStore } from "./StoreProvider";

export function MobileQuickBar() {
  const { lang, totalUnits, subtotal, setCartOpen, lastAdded } = useStore();
  const waHref = buildWhatsAppUrl(FARM_DATA.hero.defaultWhatsappMessage);

  return (
    <div
      style={{ bottom: "max(0.85rem, env(safe-area-inset-bottom))" }}
      className="pointer-events-none fixed inset-x-3 z-30 flex justify-end md:hidden"
    >
      <AnimatePresence mode="wait">
        {totalUnits > 0 ? (
          <motion.button
            key={`cart-bar-${lastAdded?.ts ?? "init"}`}
            type="button"
            initial={{ opacity: 0, y: 18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.96 }}
            transition={{ type: "spring", stiffness: 440, damping: 30 }}
            onClick={() => setCartOpen(true)}
            className="mfh-btn-fab mfh-btn-bag pointer-events-auto flex h-12.5 w-full cursor-pointer items-center justify-between rounded-full border border-white/18 bg-[#0f1213]/92 px-2 pl-4 text-[#efefe9] backdrop-blur-lg"
          >
            <div className="flex items-center gap-2 text-[13px] font-medium">
              <FishBagIcon className="mfh-icon-bag h-4.5 w-4.5 shrink-0 text-[#9be15d]" />
              <span className="font-mono tabular-nums">
                {totalUnits} {lang === "ml" ? "ബാഗിൽ" : "in bag"}
              </span>
              {subtotal > 0 && (
                <span className="font-mono text-[#a6aba5] tabular-nums">
                  · {formatRupees(subtotal)}
                </span>
              )}
            </div>
            <span className="inline-flex h-9 items-center gap-1 rounded-full bg-[#9be15d] px-3.5 text-[12.5px] font-semibold text-[#091107]">
              {lang === "ml" ? "ഓർഡർ" : "Send bag"}
              <ArrowRight className="mfh-icon-arrow h-3.5 w-3.5" />
            </span>
          </motion.button>
        ) : (
          <motion.a
            key="wa-fab"
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, scale: 0.88 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.88 }}
            className="mfh-pill-primary mfh-btn-fab mfh-btn-wa pointer-events-auto inline-flex h-11 items-center gap-1.5 rounded-full px-4.5 text-[13px] font-semibold"
          >
            <MessageCircle className="mfh-icon-wa h-4 w-4 shrink-0" />
            <span>{FARM_DATA.nav.whatsapp[lang]}</span>
          </motion.a>
        )}
      </AnimatePresence>
    </div>
  );
}
