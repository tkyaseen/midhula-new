"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { Fish, Minus, Plus } from "lucide-react";
import {
  FARM_DATA,
  type FishItem,
  buildFishWhatsAppUrl,
} from "@/data/farmData";
import { hasMissingPriceUnit } from "@/lib/cartUtils";
import { FishBagIcon, WhatsAppGlyph as MessageCircle } from "./BrandGlyphs";
import { useStore } from "./StoreProvider";

interface ProductCardProps {
  item: FishItem;
  compact?: boolean;
}

export function ProductCard({ item, compact = false }: ProductCardProps) {
  const { lang, getQty, addToCart, setQty, setQuickViewItem } = useStore();
  const qty = getQty(item.id);
  const cat = FARM_DATA.categories.find((c) => c.id === item.category);
  const unitPending = hasMissingPriceUnit(item.price);

  return (
    <motion.article
      layout
      initial={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.22 }}
      className="group flex h-full flex-col overflow-hidden rounded-[16px] border border-[var(--border-subtle)] bg-[var(--bg-elevated)] transition-colors duration-200 hover:border-[var(--border-strong)]"
    >
      <button
        type="button"
        onClick={() => setQuickViewItem(item)}
        className="block w-full cursor-pointer text-left"
        aria-label={`Inspect ${item.name}`}
      >
        {item.image ? (
          <div className="mfh-img-bg relative aspect-[16/10] w-full overflow-hidden bg-[#0c0d0e]">
            <Image
              src={item.image}
              alt={item.alt?.[lang] ?? item.name}
              fill
              sizes={
                compact
                  ? "(max-width: 639px) 72vw, 290px"
                  : "(max-width: 639px) 48vw, (max-width: 1023px) 32vw, (max-width: 1535px) 23vw, 18vw"
              }
              style={{ objectPosition: item.objectPosition ?? "center center" }}
              className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
            />
            {item.inVendorCatalog && (
              <span className="absolute left-2.5 top-2.5 rounded-full border border-white/15 bg-black/70 px-2 py-0.5 font-mono text-[9.5px] uppercase tracking-wider text-[#efefe9] backdrop-blur-sm">
                {FARM_DATA.fishSection.vendorBadge[lang]}
              </span>
            )}
          </div>
        ) : (
          <div className="mfh-carbon-grid relative flex aspect-[16/10] w-full flex-col items-center justify-center gap-1.5 border-b border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 text-center">
            {item.inVendorCatalog && (
              <span className="absolute left-2.5 top-2.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-2 py-0.5 font-mono text-[9.5px] uppercase tracking-wider text-[var(--text-muted)]">
                {FARM_DATA.fishSection.vendorBadge[lang]}
              </span>
            )}
            <Fish className="h-5 w-5 text-[var(--text-muted)]" />
            <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
              {lang === "ml" ? "ചിത്രം വാട്സാപ്പിൽ" : "Photo on WhatsApp"}
            </span>
          </div>
        )}
      </button>

      <div className="flex flex-1 flex-col p-3.5 sm:p-4">
        {cat && (
          <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--text-muted)]">
            {cat.label[lang]}
          </span>
        )}

        <button
          type="button"
          onClick={() => setQuickViewItem(item)}
          className="mt-1 cursor-pointer text-left"
        >
          <h3 className="line-clamp-2 font-[family-name:var(--font-heading)] text-[15.5px] font-semibold leading-snug text-[var(--text-primary)] transition-colors group-hover:text-[var(--accent-green-text)] sm:text-[16.5px]">
            {item.name}
          </h3>
        </button>

        <div className="mt-1.5 flex flex-col">
          <span
            className={`font-mono text-[13.5px] font-medium tabular-nums sm:text-[14px] ${
              item.price
                ? "text-[var(--text-primary)]"
                : "text-[var(--text-muted)]"
            }`}
          >
            {item.price ?? FARM_DATA.fishSection.askPriceText[lang]}
          </span>
          {unitPending && (
            <span className="mt-0.5 text-[11px] text-[var(--text-muted)]">
              {lang === "ml" ? "യൂണിറ്റ് വാട്സാപ്പിൽ ഉറപ്പാക്കാം" : "Unit to confirm on WhatsApp"}
            </span>
          )}
        </div>

        {/* Clean matte action row: Enquire + Fish Bag pill */}
        <div className="mt-auto flex items-center gap-2 pt-3.5">
          {qty === 0 ? (
            <button
              type="button"
              onClick={() => addToCart(item.id, 1)}
              className="mfh-btn inline-flex h-9 flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-transparent px-2.5 text-[12px] font-medium text-[var(--text-primary)] hover:border-[var(--accent-primary)] hover:bg-[var(--accent-primary)] hover:text-[var(--accent-primary-ink)] sm:text-[12.5px]"
            >
              <FishBagIcon className="h-4 w-4 shrink-0" />
              <span className="whitespace-nowrap sm:hidden">
                {lang === "ml" ? "ബാഗിൽ" : "Bag"}
              </span>
              <span className="hidden whitespace-nowrap sm:inline">
                {lang === "ml" ? "ബാഗിൽ ചേർക്കൂ" : "Add to bag"}
              </span>
            </button>
          ) : (
            <div className="inline-flex h-9 flex-1 items-center justify-between rounded-full bg-[var(--accent-primary)] px-1 text-[var(--accent-primary-ink)]">
              <button
                type="button"
                onClick={() => setQty(item.id, qty - 1)}
                aria-label={`Decrease quantity of ${item.name}`}
                className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full hover:bg-black/15"
              >
                <Minus className="h-3.5 w-3.5" />
              </button>
              <span className="font-mono text-[12.5px] font-semibold tabular-nums">
                {qty}
              </span>
              <button
                type="button"
                onClick={() => setQty(item.id, qty + 1)}
                aria-label={`Increase quantity of ${item.name}`}
                className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full hover:bg-black/15"
              >
                <Plus className="h-3.5 w-3.5" />
              </button>
            </div>
          )}

          <a
            href={buildFishWhatsAppUrl(item.name, item.price)}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${FARM_DATA.fishSection.askLabel[lang]}: ${item.name}`}
            title={FARM_DATA.fishSection.askLabel[lang]}
            className="mfh-btn inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[var(--border-strong)] text-[var(--accent-green-text)] hover:border-[var(--accent-primary)] hover:bg-[var(--bg-elevated-2)]"
          >
            <MessageCircle className="h-4 w-4" />
          </a>
        </div>
      </div>
    </motion.article>
  );
}
