"use client";

import Image from "next/image";
import { ArrowUpRight, Fish, Minus, Plus } from "lucide-react";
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

/**
 * Tactile layered product card:
 * Pure CSS GPU-composited elevation on a semantic <article> (no conflicting Motion
 * inline transform style). Outer card lifts smoothly while inner media, badge,
 * specular sheen, title, price, quick-view hint, and buttons react independently.
 */
export function ProductCard({ item, compact = false }: ProductCardProps) {
  const { lang, getQty, addToCart, setQty, setQuickViewItem } = useStore();
  const qty = getQty(item.id);
  const cat = FARM_DATA.categories.find((c) => c.id === item.category);
  const unitPending = hasMissingPriceUnit(item.price);

  return (
    <article className="mfh-card-lift group flex h-full flex-col overflow-hidden rounded-[16px] border border-[var(--border-subtle)] bg-[var(--bg-elevated)]">
      <button
        type="button"
        onClick={() => setQuickViewItem(item)}
        className="relative block w-full cursor-pointer text-left focus-visible:outline-offset-[-2px]"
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
              className="mfh-card-media object-cover"
            />
            <span
              aria-hidden="true"
              className="mfh-card-sheen pointer-events-none absolute inset-y-0 left-0 w-2/3 bg-gradient-to-r from-transparent via-white/14 to-transparent"
            />
            {item.inVendorCatalog && (
              <span className="mfh-card-badge absolute left-2.5 top-2.5 rounded-full border border-white/18 bg-black/72 px-2 py-0.5 font-mono text-[9.5px] uppercase tracking-wider text-[#efefe9] backdrop-blur-xs">
                {FARM_DATA.fishSection.vendorBadge[lang]}
              </span>
            )}
            <span
              aria-hidden="true"
              className="mfh-card-hint absolute bottom-2 right-2 inline-flex items-center gap-0.5 rounded-full border border-white/22 bg-black/75 px-2.5 py-0.5 font-mono text-[9.5px] uppercase tracking-wider text-[#efefe9] backdrop-blur-xs"
            >
              <span>{lang === "ml" ? "കാണൂ" : "Quick view"}</span>
              <ArrowUpRight className="h-2.5 w-2.5" />
            </span>
          </div>
        ) : (
          <div className="mfh-carbon-grid relative flex aspect-[16/10] w-full flex-col items-center justify-center gap-1.5 border-b border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 text-center">
            {item.inVendorCatalog && (
              <span className="mfh-card-badge absolute left-2.5 top-2.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-2 py-0.5 font-mono text-[9.5px] uppercase tracking-wider text-[var(--text-muted)]">
                {FARM_DATA.fishSection.vendorBadge[lang]}
              </span>
            )}
            <Fish className="mfh-card-media h-5 w-5 text-[var(--text-muted)]" />
            <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
              {lang === "ml" ? "ചിത്രം വാട്സാപ്പിൽ" : "Photo on WhatsApp"}
            </span>
          </div>
        )}
      </button>

      <div className="relative z-[3] flex flex-1 flex-col p-3.5 sm:p-4">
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
          <h3 className="mfh-card-title line-clamp-2 font-[family-name:var(--font-heading)] text-[15.5px] font-semibold leading-snug text-[var(--text-primary)] sm:text-[16.5px]">
            {item.name}
          </h3>
        </button>

        <div className="mt-1.5 flex flex-col">
          <span
            className={`mfh-card-price font-mono text-[13.5px] font-medium tabular-nums sm:text-[14px] ${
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

        {/* Coordinated tactile action row: Bag button + WhatsApp quick-ask */}
        <div className="mt-auto flex items-center gap-2 pt-3.5">
          {qty === 0 ? (
            <button
              type="button"
              onClick={() => addToCart(item.id, 1)}
              className="mfh-card-cta mfh-btn mfh-btn-bag inline-flex h-9 flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-transparent px-2.5 text-[12px] font-medium text-[var(--text-primary)] sm:text-[12.5px]"
            >
              <FishBagIcon className="mfh-icon-bag h-4 w-4 shrink-0" />
              <span className="whitespace-nowrap sm:hidden">
                {lang === "ml" ? "ബാഗിൽ" : "Bag"}
              </span>
              <span className="hidden whitespace-nowrap sm:inline">
                {lang === "ml" ? "ബാഗിൽ ചേർക്കൂ" : "Add to bag"}
              </span>
            </button>
          ) : (
            <div className="mfh-clay-active mfh-bag-pulse inline-flex h-9 flex-1 items-center justify-between rounded-full px-1">
              <button
                type="button"
                onClick={() => setQty(item.id, qty - 1)}
                aria-label={`Decrease quantity of ${item.name}`}
                className="mfh-btn-icon flex h-7 w-7 cursor-pointer items-center justify-center rounded-full hover:bg-black/15"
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
                className="mfh-btn-icon flex h-7 w-7 cursor-pointer items-center justify-center rounded-full hover:bg-black/15"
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
            className="mfh-btn-icon mfh-btn-wa inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[var(--border-strong)] text-[var(--accent-green-text)] hover:bg-[var(--accent-primary-soft)]"
          >
            <MessageCircle className="mfh-icon-wa h-4 w-4" />
          </a>
        </div>
      </div>
    </article>
  );
}
