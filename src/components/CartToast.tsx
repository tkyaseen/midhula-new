"use client";

import { useEffect } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, Check, X } from "lucide-react";
import { FishBagIcon } from "./BrandGlyphs";
import { useStore } from "./StoreProvider";

/**
 * Subtle frosted glass toast giving immediate confirmation whenever a customer
 * adds an item to the oxygen fish packing bag, without leaving their scroll position.
 */
export function CartToast() {
  const { lang, lastAdded, dismissToast, totalUnits, setCartOpen } = useStore();

  useEffect(() => {
    if (!lastAdded) return;
    const t = window.setTimeout(dismissToast, 2800);
    return () => window.clearTimeout(t);
  }, [lastAdded, dismissToast]);

  return (
    <div
      aria-live="polite"
      aria-atomic="true"
      className="pointer-events-none fixed inset-x-3 bottom-20 z-40 flex justify-center md:inset-x-auto md:bottom-6 md:right-6 md:justify-end"
    >
      <AnimatePresence mode="wait">
        {lastAdded && (
          <motion.div
            key={lastAdded.ts}
            initial={{ opacity: 0, y: 18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="mfh-glass-strong pointer-events-auto flex w-full max-w-[360px] items-center gap-3 rounded-full py-2 pl-2.5 pr-2 text-[var(--text-primary)]"
          >
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--accent-primary)] text-[var(--accent-primary-ink)]">
              <Check className="h-4 w-4 stroke-[2.5]" />
            </span>

            <div className="min-w-0 flex-1">
              <p className="truncate text-[12.5px] font-semibold leading-tight text-[var(--text-primary)]">
                {lastAdded.item.name}
              </p>
              <p className="mt-0.5 flex items-center gap-1 font-mono text-[10.5px] text-[var(--text-muted)] tabular-nums">
                <FishBagIcon className="h-3 w-3 text-[var(--accent-green-text)]" />
                <span>
                  {lang === "ml"
                    ? `ബാഗിൽ ചേർത്തു · ആകെ ${totalUnits}`
                    : `Added to bag · ${totalUnits} total`}
                </span>
              </p>
            </div>

            <button
              type="button"
              onClick={() => {
                dismissToast();
                setCartOpen(true);
              }}
              className="mfh-btn inline-flex h-8 shrink-0 cursor-pointer items-center gap-1 rounded-full bg-[var(--accent-primary-soft)] px-3 text-[11.5px] font-semibold text-[var(--accent-green-text)] hover:bg-[var(--accent-primary)] hover:text-[var(--accent-primary-ink)]"
            >
              <span>{lang === "ml" ? "ബാഗ്" : "View"}</span>
              <ArrowRight className="h-3 w-3" />
            </button>

            <button
              type="button"
              onClick={dismissToast}
              aria-label="Dismiss notification"
              className="mfh-btn-icon flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-full text-[var(--text-muted)] hover:bg-[var(--glass-pill-hover)] hover:text-[var(--text-primary)]"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
