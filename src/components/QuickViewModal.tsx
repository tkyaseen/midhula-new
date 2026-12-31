"use client";

import Image from "next/image";
import { useEffect } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  Check,
  LayoutGrid,
  Minus,
  Plus,
  X,
} from "lucide-react";
import { hasMissingPriceUnit } from "@/lib/cartUtils";
import { FishBagIcon, WhatsAppGlyph as MessageCircle } from "./BrandGlyphs";
import { FARM_DATA, buildFishWhatsAppUrl } from "@/data/farmData";
import { useStore } from "./StoreProvider";

export function QuickViewModal() {
  const {
    lang,
    quickViewItem,
    setQuickViewItem,
    getQty,
    addToCart,
    setQty,
    setCartOpen,
  } = useStore();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setQuickViewItem(null);
    };
    if (quickViewItem) window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [quickViewItem, setQuickViewItem]);

  const item = quickViewItem;
  const qty = item ? getQty(item.id) : 0;
  const cat = item
    ? FARM_DATA.categories.find((c) => c.id === item.category)
    : undefined;
  const unitPending = item ? hasMissingPriceUnit(item.price) : false;

  return (
    <AnimatePresence>
      {item && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={item.name}
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setQuickViewItem(null)}
            className="fixed inset-0 bg-black/72 backdrop-blur-xs"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 8 }}
            transition={{ type: "spring", stiffness: 420, damping: 32 }}
            className="mfh-glass-strong relative z-10 w-full max-w-2xl overflow-hidden rounded-[22px] shadow-[var(--shadow-pop)]"
          >
            <button
              type="button"
              onClick={() => setQuickViewItem(null)}
              aria-label="Close preview"
              className="absolute right-3 top-3 z-20 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-black/70 text-white backdrop-blur-xs hover:bg-black/90"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="grid grid-cols-1 sm:grid-cols-2">
              <div className="mfh-img-bg relative aspect-[4/3] w-full bg-[var(--bg-surface)] sm:aspect-auto sm:min-h-[320px]">
                {item.image ? (
                  <Image
                    src={item.image}
                    alt={item.alt?.[lang] ?? item.name}
                    fill
                    sizes="(max-width: 639px) 92vw, 340px"
                    style={{ objectPosition: item.objectPosition ?? "center center" }}
                    className="object-cover"
                  />
                ) : (
                  <div className="mfh-carbon-grid flex h-full min-h-[200px] flex-col items-center justify-center gap-2 text-[var(--text-muted)]">
                    <LayoutGrid className="h-8 w-8" />
                    <span className="text-xs font-medium">{cat?.label[lang]}</span>
                  </div>
                )}
              </div>

              <div className="flex flex-col p-5 sm:p-6">
                <div className="flex flex-wrap items-center gap-2">
                  {cat && (
                    <span className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-[var(--accent-green-text)]">
                      {cat.label[lang]}
                    </span>
                  )}
                  {item.inVendorCatalog && (
                    <span className="rounded-full border border-[var(--border-strong)] px-2 py-0.5 font-mono text-[9.5px] uppercase tracking-wider text-[var(--text-muted)]">
                      {FARM_DATA.fishSection.vendorBadge[lang]}
                    </span>
                  )}
                </div>

                <h3 className="mt-2 font-[family-name:var(--font-heading)] text-2xl font-bold leading-tight text-[var(--text-primary)]">
                  {item.name}
                </h3>

                <p className="mt-2 font-mono text-xl font-semibold tabular-nums text-[var(--text-primary)]">
                  {item.price ?? FARM_DATA.fishSection.askPriceText[lang]}
                </p>

                {unitPending && (
                  <p className="mt-0.5 text-[12px] text-[var(--text-muted)]">
                    {lang === "ml"
                      ? "ഈ വിലയുടെ യൂണിറ്റ് (ജോഡി / എണ്ണം / പാക്ക്) വാട്സാപ്പിൽ ഉറപ്പാക്കാം."
                      : "Please confirm the pricing unit (pair / piece / pack) on WhatsApp."}
                  </p>
                )}

                <p className="mt-3 text-[13.5px] leading-relaxed text-[var(--text-secondary)]">
                  {lang === "ml"
                    ? "നൂലുവള്ളി, തൃശ്ശൂർ ഫാമിൽ നിന്ന് ഇന്ത്യയിലുടനീളം ഓക്സിജൻ പാക്കിംഗിൽ കൊറിയർ സൗകര്യം. ഓർഡർ ചെയ്യുന്നതിന് മുമ്പ് ഇപ്പോഴത്തെ ലഭ്യത ഉറപ്പാക്കൂ."
                    : "Supplied from Nooluvally, Thrissur with oxygen-packed courier across India. Confirm live stock, dispatch day and courier charge on WhatsApp."}
                </p>

                <div className="mt-auto space-y-2.5 pt-6">
                  {qty === 0 ? (
                    <button
                      type="button"
                      onClick={() => addToCart(item.id, 1)}
                      className="mfh-pill-primary inline-flex h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-full text-[14px] font-semibold"
                    >
                      <FishBagIcon className="h-4.5 w-4.5" />
                      <span>{lang === "ml" ? "ബാഗിലേക്ക് ചേർക്കൂ" : "Add to bag"}</span>
                    </button>
                  ) : (
                    <div className="flex items-center gap-2">
                      <div className="inline-flex h-11 flex-1 items-center justify-between rounded-full border border-[var(--accent-primary)] bg-[var(--bg-surface)] px-2">
                        <button
                          type="button"
                          onClick={() => setQty(item.id, qty - 1)}
                          aria-label="Decrease"
                          className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full hover:bg-[var(--bg-elevated-2)]"
                        >
                          <Minus className="h-4 w-4" />
                        </button>
                        <span className="inline-flex items-center gap-1 font-mono text-[14px] font-semibold tabular-nums">
                          <Check className="h-3.5 w-3.5 text-[var(--accent-green-text)]" />
                          {qty}
                        </span>
                        <button
                          type="button"
                          onClick={() => setQty(item.id, qty + 1)}
                          aria-label="Increase"
                          className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full hover:bg-[var(--bg-elevated-2)]"
                        >
                          <Plus className="h-4 w-4" />
                        </button>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          setQuickViewItem(null);
                          setCartOpen(true);
                        }}
                        className="mfh-pill-primary h-11 cursor-pointer rounded-full px-4.5 text-[13.5px] font-semibold"
                      >
                        {lang === "ml" ? "ബാഗ്" : "View bag"}
                      </button>
                    </div>
                  )}

                  <a
                    href={buildFishWhatsAppUrl(item.name, item.price)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mfh-btn inline-flex h-10.5 w-full items-center justify-center gap-2 rounded-full border border-[var(--border-strong)] text-[13.5px] font-medium text-[var(--text-primary)] hover:border-[var(--accent-primary)] hover:text-[var(--accent-green-text)]"
                  >
                    <MessageCircle className="h-4 w-4 text-[var(--accent-green-text)]" />
                    <span>{FARM_DATA.fishSection.askLabel[lang]}</span>
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
