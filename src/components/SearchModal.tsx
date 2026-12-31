"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, Check, Search, Tag, X } from "lucide-react";
import { FARM_DATA } from "@/data/farmData";
import { FishBagIcon } from "./BrandGlyphs";
import { useStore } from "./StoreProvider";

interface SearchModalProps {
  open: boolean;
  onClose: () => void;
}

const QUICK_JUMPS = [
  { href: "/catalogue?band=under100", en: "₹100 & under", ml: "₹100 വരെ" },
  { href: "/catalogue?cat=guppies", en: "Guppies", ml: "ഗപ്പികൾ" },
  { href: "/catalogue?cat=swordtails", en: "Swordtails", ml: "സോഡ്‌ടെയിൽ" },
  { href: "/catalogue?cat=betta", en: "Bettas", ml: "ബെറ്റ" },
  { href: "/catalogue?cat=plants", en: "Water plants", ml: "ജലസസ്യങ്ങൾ" },
  { href: "/catalogue?catalog=1", en: "Vendor catalogue", ml: "വെണ്ടർ കാറ്റലോഗ്" },
];

export function SearchModal({ open, onClose }: SearchModalProps) {
  const { lang, addToCart, getQty } = useStore();
  const router = useRouter();
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    const t = window.setTimeout(() => inputRef.current?.focus(), 40);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.clearTimeout(t);
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  const matches = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return FARM_DATA.allItems.filter((i) => i.image).slice(0, 6);
    const tokens = q.split(/\s+/).filter(Boolean);
    return FARM_DATA.allItems
      .filter((item) => {
        const hay = [item.name, item.price ?? "", ...item.keywords]
          .join(" ")
          .toLowerCase();
        return tokens.every((t) => hay.includes(t));
      })
      .slice(0, 8);
  }, [query]);

  const submitSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const q = query.trim();
    onClose();
    router.push(q ? `/catalogue?q=${encodeURIComponent(q)}` : "/catalogue");
  };

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center px-3 pt-16 sm:px-6 sm:pt-24"
          role="dialog"
          aria-modal="true"
          aria-label="Search fish, plants and food"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/72 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, y: -14, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.97 }}
            transition={{ type: "spring", stiffness: 420, damping: 32 }}
            className="mfh-glass-strong relative z-10 w-full max-w-2xl overflow-hidden rounded-[22px] text-[var(--text-primary)]"
          >
            {/* Search input row */}
            <form
              onSubmit={submitSearch}
              className="flex items-center gap-2.5 border-b border-[var(--border-subtle)] px-4 py-3.5 sm:px-5"
            >
              <Search className="h-5 w-5 shrink-0 text-[var(--accent-aqua-text)]" />
              <input
                ref={inputRef}
                type="text"
                inputMode="search"
                enterKeyHint="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={
                  lang === "ml"
                    ? "ഗപ്പി, ബെറ്റ, കോയി, ചെടി, ₹150… തിരയൂ"
                    : "Search guppy, betta, koi, swordtail, plant, ₹150…"
                }
                className="flex-1 bg-transparent text-[15px] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close search"
                className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[var(--glass-border)] text-[var(--text-muted)] hover:text-[var(--text-primary)]"
              >
                <X className="h-4 w-4" />
              </button>
            </form>

            {/* Quick jump chips */}
            <div className="no-scrollbar flex gap-1.5 overflow-x-auto border-b border-[var(--border-subtle)] px-4 py-2.5 sm:px-5">
              <span className="inline-flex shrink-0 items-center gap-1 pr-1 text-[11.5px] font-medium text-[var(--text-muted)]">
                <Tag className="h-3.5 w-3.5" />
                {lang === "ml" ? "വേഗത്തിൽ:" : "Quick:"}
              </span>
              {QUICK_JUMPS.map((jump) => (
                <Link
                  key={jump.href}
                  href={jump.href}
                  onClick={onClose}
                  className="mfh-glass-pill shrink-0 rounded-full px-3 py-1 text-[12px] font-semibold text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                >
                  {jump[lang]}
                </Link>
              ))}
            </div>

            {/* Live matches with quick Add to bag */}
            <div className="max-h-[52vh] overflow-y-auto px-2 py-2 sm:px-3">
              <p className="px-2 pb-1.5 pt-1 text-[11.5px] font-medium text-[var(--text-muted)]">
                {query.trim()
                  ? lang === "ml"
                    ? "ഫലങ്ങൾ"
                    : `Matches for "${query.trim()}"`
                  : lang === "ml"
                  ? "ജനപ്രിയ ഇനങ്ങൾ"
                  : "Popular from our farm"}
              </p>

              {matches.length === 0 ? (
                <p className="px-3 py-8 text-center text-[13.5px] text-[var(--text-muted)]">
                  {lang === "ml"
                    ? "ഈ പേരിൽ ഇനങ്ങളില്ല."
                    : "No direct matches — try a colour, fish type or price."}
                </p>
              ) : (
                <ul className="space-y-1">
                  {matches.map((item) => {
                    const qty = getQty(item.id);
                    return (
                      <li
                        key={item.id}
                        className="flex items-center gap-3 rounded-[14px] px-2.5 py-2 transition-colors hover:bg-[var(--bg-elevated-2)]"
                      >
                        <Link
                          href={`/catalogue?q=${encodeURIComponent(item.name)}`}
                          onClick={onClose}
                          className="flex min-w-0 flex-1 items-center gap-3"
                        >
                          <div className="relative h-11 w-14 shrink-0 overflow-hidden rounded-[9px] border border-[var(--glass-border)] bg-[var(--bg-surface)]">
                            {item.image ? (
                              <Image
                                src={item.image}
                                alt={item.name}
                                fill
                                sizes="56px"
                                className="object-cover"
                              />
                            ) : (
                              <div className="flex h-full w-full items-center justify-center text-[var(--text-muted)]">
                                <FishBagIcon className="h-4.5 w-4.5" />
                              </div>
                            )}
                          </div>
                          <div className="min-w-0 flex-1">
                            <p className="truncate text-[13.5px] font-semibold text-[var(--text-primary)]">
                              {item.name}
                            </p>
                            <p className="text-[12px] font-medium tabular-nums text-[var(--text-muted)]">
                              {item.price ?? FARM_DATA.fishSection.askPriceText[lang]}
                            </p>
                          </div>
                        </Link>

                        <button
                          type="button"
                          onClick={() => addToCart(item.id, 1)}
                          aria-label={`Add ${item.name} to fish bag`}
                          className={`mfh-btn mfh-btn-bag inline-flex h-8.5 shrink-0 cursor-pointer items-center gap-1 rounded-full border px-3 text-[12px] ${
                            qty > 0
                              ? "border-[var(--accent-primary)] bg-[var(--accent-primary)] font-semibold text-[var(--accent-primary-ink)]"
                              : "mfh-glass-pill font-medium text-[var(--text-primary)] hover:border-[var(--accent-primary)] hover:bg-[var(--accent-primary-soft)] hover:text-[var(--accent-green-text)]"
                          }`}
                        >
                          {qty > 0 ? (
                            <>
                              <Check className="h-3.5 w-3.5" />
                              <span className="tabular-nums">{qty}</span>
                            </>
                          ) : (
                            <>
                              <FishBagIcon className="mfh-icon-bag h-4 w-4" />
                              <span className="hidden sm:inline">
                                {lang === "ml" ? "ചേർക്കൂ" : "Bag"}
                              </span>
                            </>
                          )}
                        </button>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>

            {/* Footer view all CTA */}
            <button
              type="button"
              onClick={submitSearch}
              className="flex w-full cursor-pointer items-center justify-center gap-1.5 border-t border-[var(--border-subtle)] bg-[var(--bg-surface)]/80 py-3 text-[13px] font-bold text-[var(--accent-aqua-text)] transition-colors hover:bg-[var(--bg-elevated-2)]"
            >
              <span>
                {query.trim()
                  ? lang === "ml"
                    ? `"${query.trim()}" എല്ലാം കാണൂ`
                    : `View all results for "${query.trim()}"`
                  : lang === "ml"
                  ? `മുഴുവൻ ${FARM_DATA.allItems.length} ഇനങ്ങൾ കാണൂ`
                  : `Browse all ${FARM_DATA.allItems.length} varieties`}
              </span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
