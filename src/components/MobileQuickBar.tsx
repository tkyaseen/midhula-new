"use client";

import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, MessageCircle } from "lucide-react";
import { FARM_DATA, buildWhatsAppUrl } from "@/data/farmData";
import { formatRupees } from "@/lib/cartUtils";
import { FishBagIcon } from "./BrandGlyphs";
import { useStore } from "./StoreProvider";

export function MobileQuickBar() {
  const { lang, totalUnits, subtotal, setCartOpen } = useStore();
  const waHref = buildWhatsAppUrl(FARM_DATA.hero.defaultWhatsappMessage);

  return (
    <div
      style={{ bottom: "max(0.85rem, env(safe-area-inset-bottom))" }}
      className="pointer-events-none fixed inset-x-3 z-30 flex justify-end md:hidden"
    >
      <AnimatePresence mode="wait">
        {totalUnits > 0 ? (
          <motion.button
            key="cart-bar"
            type="button"
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            transition={{ type: "spring", stiffness: 420, damping: 30 }}
            onClick={() => setCartOpen(true)}
            className="mfh-btn pointer-events-auto flex h-12 w-full cursor-pointer items-center justify-between rounded-[16px] border border-white/25 bg-[#ab1076]/95 px-4 text-white shadow-[0_14px_34px_rgba(0,0,0,0.48)] backdrop-blur-md"
          >
            <div className="flex items-center gap-2.5 text-[13.5px] font-bold">
              <FishBagIcon className="h-5 w-5 shrink-0" />
              <span className="tabular-nums">
                {totalUnits} {lang === "ml" ? "ബാഗിൽ" : totalUnits === 1 ? "in bag" : "in bag"}
              </span>
              {subtotal > 0 && (
                <span className="font-semibold tabular-nums text-white/90">
                  · {formatRupees(subtotal)}
                </span>
              )}
            </div>
            <span className="inline-flex items-center gap-1 text-[13px] font-bold">
              {lang === "ml" ? "ഓർഡർ ചെയ്യൂ" : "Open bag"}
              <ArrowRight className="h-4 w-4" />
            </span>
          </motion.button>
        ) : (
          <motion.a
            key="wa-fab"
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            className="mfh-btn pointer-events-auto inline-flex h-11 items-center gap-1.5 rounded-full border border-white/20 bg-[#0b7a0e]/95 px-4 text-[13px] font-bold text-white shadow-[0_12px_28px_rgba(0,0,0,0.46)] backdrop-blur-md"
          >
            <MessageCircle className="h-4 w-4 shrink-0" />
            <span>{FARM_DATA.nav.whatsapp[lang]}</span>
          </motion.a>
        )}
      </AnimatePresence>
    </div>
  );
}
