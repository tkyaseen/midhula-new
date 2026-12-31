"use client";

import Image from "next/image";
import { motion } from "motion/react";
import {
  Fish,
  MessageCircle,
  Minus,
  Plus,
} from "lucide-react";
import { FishBagIcon } from "./BrandGlyphs";
import {
  FARM_DATA,
  type FishItem,
  buildFishWhatsAppUrl,
} from "@/data/farmData";
import { useStore } from "./StoreProvider";

const ACCENT_TOP = {
  magenta: "bg-[#ab1076]",
  green: "bg-[#0f8f11]",
  cobalt: "bg-[#111e9a]",
};

interface ProductCardProps {
  item: FishItem;
  compact?: boolean;
}

export function ProductCard({ item, compact = false }: ProductCardProps) {
  const { lang, getQty, addToCart, setQty, setQuickViewItem } = useStore();
  const qty = getQty(item.id);
  const cat = FARM_DATA.categories.find((c) => c.id === item.category);
  const accent = cat?.accent ?? "green";

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
      className="mfh-glass-card group flex h-full flex-col overflow-hidden rounded-[18px] transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--glass-border-strong)]"
    >
      <div aria-hidden="true" className={`h-[2.5px] w-full ${ACCENT_TOP[accent]}`} />

      <button
        type="button"
        onClick={() => setQuickViewItem(item)}
        className="block w-full cursor-pointer text-left"
        aria-label={`Inspect ${item.name}`}
      >
        {item.image ? (
          <div className="mfh-img-bg relative aspect-[16/10] w-full overflow-hidden">
            <Image
              src={item.image}
              alt={item.alt?.[lang] ?? item.name}
              fill
              sizes={
                compact
                  ? "(max-width: 639px) 66vw, 265px"
                  : "(max-width: 639px) 48vw, (max-width: 1023px) 32vw, (max-width: 1535px) 23vw, 18vw"
              }
              style={{ objectPosition: item.objectPosition ?? "center center" }}
              className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
            />
            {item.inVendorCatalog && (
              <span className="absolute left-2 top-2 rounded-full border border-white/20 bg-black/65 px-2 py-0.5 text-[10px] font-semibold text-[#f4f2f4] backdrop-blur-md">
                {FARM_DATA.fishSection.vendorBadge[lang]}
              </span>
            )}
          </div>
        ) : (
          <div className="mfh-carbon-grid relative flex aspect-[16/10] w-full flex-col items-center justify-center gap-1.5 border-b border-[var(--border-subtle)] bg-gradient-to-br from-[var(--bg-surface)] via-[var(--bg-page)] to-[var(--bg-surface)] px-3 text-center">
            {item.inVendorCatalog && (
              <span className="absolute left-2 top-2 rounded-full border border-[var(--glass-border-strong)] bg-[var(--glass-bg)] px-2 py-0.5 text-[10px] font-semibold text-[var(--text-secondary)]">
                {FARM_DATA.fishSection.vendorBadge[lang]}
              </span>
            )}
            <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--glass-border-strong)] bg-[var(--glass-pill)] text-[var(--text-muted)] transition-transform duration-300 group-hover:scale-105 group-hover:text-[var(--accent-magenta-text)]">
              <Fish className="h-5 w-5" />
            </div>
            <span className="text-[11px] font-medium text-[var(--text-muted)]">
              {cat?.label[lang]} · {lang === "ml" ? "ചിത്രം വാട്സാപ്പിൽ" : "Photo on WhatsApp"}
            </span>
          </div>
        )}
      </button>

      <div className="flex flex-1 flex-col p-3 sm:p-3.5">
        {item.image && cat && (
          <span className="text-[11px] font-medium text-[var(--text-muted)]">
            {cat.label[lang]}
          </span>
        )}

        <button
          type="button"
          onClick={() => setQuickViewItem(item)}
          className="mt-0.5 cursor-pointer text-left"
        >
          <h3 className="line-clamp-2 font-[family-name:var(--font-heading)] text-[14.5px] font-semibold leading-snug text-[var(--text-primary)] transition-colors group-hover:text-[var(--accent-magenta-text)] sm:text-[15.5px]">
            {item.name}
          </h3>
        </button>

        <div className="mt-1.5 flex flex-col">
          <span
            className={`text-[14px] font-bold tabular-nums sm:text-[15px] ${
              item.price
                ? "text-[var(--text-primary)]"
                : "text-[var(--text-muted)]"
            }`}
          >
            {item.price ?? FARM_DATA.fishSection.askPriceText[lang]}
          </span>
          {item.catalogNote && (
            <span className="mt-0.5 text-[10.5px] text-[var(--text-muted)]">
              {item.catalogNote[lang]}
            </span>
          )}
        </div>

        {/* Cart Add / Stepper + Quick WhatsApp icon */}
        <div className="mt-auto flex items-center gap-1.5 pt-3">
          {qty === 0 ? (
            <motion.button
              whileTap={{ scale: 0.94 }}
              type="button"
              onClick={() => addToCart(item.id, 1)}
              className="mfh-btn inline-flex h-9 flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-[10px] bg-[var(--glass-pill)] px-2 text-[12px] font-semibold text-[var(--text-primary)] ring-1 ring-[var(--glass-border-strong)] hover:bg-[var(--accent-magenta)] hover:text-white hover:ring-[var(--accent-magenta)] sm:text-[12.5px]"
            >
              <FishBagIcon className="h-4 w-4 shrink-0" />
              <span className="whitespace-nowrap sm:hidden">
                {lang === "ml" ? "ബാഗിൽ" : "Bag"}
              </span>
              <span className="hidden whitespace-nowrap sm:inline">
                {lang === "ml" ? "ബാഗിൽ ചേർക്കൂ" : "Add to bag"}
              </span>
            </motion.button>
          ) : (
            <motion.div
              initial={{ scale: 0.92 }}
              animate={{ scale: 1 }}
              className="inline-flex h-9 flex-1 items-center justify-between rounded-[10px] bg-[var(--accent-magenta)] px-1 text-white"
            >
              <button
                type="button"
                onClick={() => setQty(item.id, qty - 1)}
                aria-label={`Decrease quantity of ${item.name}`}
                className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-[7px] hover:bg-black/20"
              >
                <Minus className="h-3.5 w-3.5" />
              </button>
              <span className="text-[13px] font-bold tabular-nums">{qty}</span>
              <button
                type="button"
                onClick={() => setQty(item.id, qty + 1)}
                aria-label={`Increase quantity of ${item.name}`}
                className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-[7px] hover:bg-black/20"
              >
                <Plus className="h-3.5 w-3.5" />
              </button>
            </motion.div>
          )}

          <a
            href={buildFishWhatsAppUrl(item.name, item.price)}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${FARM_DATA.fishSection.askLabel[lang]}: ${item.name}`}
            title={FARM_DATA.fishSection.askLabel[lang]}
            className="mfh-btn inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] bg-[var(--accent-green-btn)] text-white hover:bg-[var(--accent-green-btn-hover)]"
          >
            <MessageCircle className="h-4 w-4" />
          </a>
        </div>
      </div>
    </motion.article>
  );
}
