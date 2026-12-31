"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  Minus,
  Plus,
  Trash2,
  X,
  MessageCircle,
} from "lucide-react";
import { FishBagIcon } from "./BrandGlyphs";
import {
  buildBulkOrderWhatsAppUrl,
  formatRupees,
  parseSingleUnitPrice,
} from "@/lib/cartUtils";
import { useStore } from "./StoreProvider";

export function CartDrawer() {
  const {
    lang,
    cartEntries,
    totalUnits,
    subtotal,
    unpricedOrRangeCount,
    isCartOpen,
    setCartOpen,
    setQty,
    removeFromCart,
    clearCart,
  } = useStore();

  const [customerName, setCustomerName] = useState("");
  const [pinOrCity, setPinOrCity] = useState("");

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setCartOpen(false);
    };
    if (isCartOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", onKey);
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [isCartOpen, setCartOpen]);

  const orderHref = buildBulkOrderWhatsAppUrl(
    cartEntries,
    customerName,
    pinOrCity
  );

  return (
    <AnimatePresence>
      {isCartOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="Order cart"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setCartOpen(false)}
            className="fixed inset-0 bg-black/65 backdrop-blur-xs"
          />

          {/* Spring slide-over drawer */}
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 360, damping: 34 }}
            className="mfh-glass-strong relative z-10 flex h-full w-full max-w-md flex-col border-l border-[var(--glass-border-strong)] text-[var(--text-primary)] shadow-[var(--shadow-pop)]"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-[var(--border-subtle)] px-5 py-4">
              <div className="flex items-center gap-2.5">
                <FishBagIcon className="h-5.5 w-5.5 text-[var(--accent-aqua-text)]" />
                <h2 className="font-[family-name:var(--font-heading)] text-xl font-bold">
                  {lang === "ml" ? "ഫിഷ് പാക്കിംഗ് ബാഗ്" : "Your packing bag"}
                </h2>
                {totalUnits > 0 && (
                  <span className="rounded-full bg-[var(--bg-surface)] px-2 py-0.5 text-xs font-bold tabular-nums text-[var(--text-secondary)]">
                    {totalUnits}
                  </span>
                )}
              </div>

              <button
                type="button"
                onClick={() => setCartOpen(false)}
                aria-label="Close packing bag"
                className="mfh-btn flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[var(--border-subtle)] hover:bg-[var(--bg-elevated-2)]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-5 py-4">
              {cartEntries.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center py-12 text-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full border border-[var(--glass-border-strong)] bg-[var(--glass-pill)] text-[var(--accent-aqua-text)]">
                    <FishBagIcon className="h-8 w-8" />
                  </div>
                  <h3 className="mt-4 font-[family-name:var(--font-heading)] text-lg font-bold">
                    {lang === "ml" ? "ബാഗ് ഒഴിഞ്ഞിരിക്കുന്നു" : "Your fish bag is empty"}
                  </h3>
                  <p className="mt-1.5 max-w-[28ch] text-[13.5px] text-[var(--text-muted)]">
                    {lang === "ml"
                      ? "ഇഷ്ടമുള്ള മീനുകൾ ചേർത്ത് ഒരൊറ്റ വാട്സാപ്പ് മെസ്സേജിൽ ഓർഡർ ചെയ്യൂ."
                      : "Add fish, plants or food to pack together in one WhatsApp order."}
                  </p>
                  <Link
                    href="/catalogue"
                    onClick={() => setCartOpen(false)}
                    className="mfh-btn mt-5 inline-flex h-10.5 items-center rounded-[11px] bg-[var(--accent-magenta)] px-5 text-[13.5px] font-bold text-white"
                  >
                    {lang === "ml" ? "കാറ്റലോഗ് കാണൂ" : "Browse catalogue"}
                  </Link>
                </div>
              ) : (
                <div className="space-y-3">
                  <AnimatePresence initial={false}>
                    {cartEntries.map(({ item, qty }) => {
                      const unit = parseSingleUnitPrice(item.price);
                      return (
                        <motion.div
                          key={item.id}
                          layout
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, x: 40 }}
                          transition={{ duration: 0.18 }}
                          className="flex gap-3 rounded-[10px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3"
                        >
                          <div className="relative h-16 w-20 shrink-0 overflow-hidden rounded-[6px] bg-[var(--bg-elevated)]">
                            {item.image ? (
                              <Image
                                src={item.image}
                                alt={item.name}
                                fill
                                sizes="80px"
                                className="object-cover"
                              />
                            ) : (
                              <div className="flex h-full w-full items-center justify-center text-[var(--accent-aqua-text)]/75">
                                <FishBagIcon className="h-6 w-6" />
                              </div>
                            )}
                          </div>

                          <div className="flex min-w-0 flex-1 flex-col">
                            <div className="flex items-start justify-between gap-2">
                              <h3 className="line-clamp-2 text-[13.5px] font-semibold leading-snug text-[var(--text-primary)]">
                                {item.name}
                              </h3>
                              <button
                                type="button"
                                onClick={() => removeFromCart(item.id)}
                                aria-label={`Remove ${item.name}`}
                                className="shrink-0 cursor-pointer text-[var(--text-muted)] transition-colors hover:text-[#e11d48]"
                              >
                                <Trash2 className="h-4 w-4" />
                              </button>
                            </div>

                            <p className="mt-0.5 text-[12px] tabular-nums text-[var(--text-muted)]">
                              {item.price ?? (lang === "ml" ? "വില ചോദിക്കാം" : "Price to confirm")}
                            </p>

                            <div className="mt-2.5 flex items-center justify-between gap-2">
                              <div className="inline-flex items-center rounded-[6px] border border-[var(--border-strong)] bg-[var(--bg-elevated)]">
                                <button
                                  type="button"
                                  onClick={() => setQty(item.id, qty - 1)}
                                  aria-label={`Decrease quantity of ${item.name}`}
                                  className="flex h-7 w-7 cursor-pointer items-center justify-center text-[var(--text-primary)] hover:bg-[var(--bg-elevated-2)]"
                                >
                                  <Minus className="h-3.5 w-3.5" />
                                </button>
                                <span className="min-w-7 text-center text-[13px] font-bold tabular-nums">
                                  {qty}
                                </span>
                                <button
                                  type="button"
                                  onClick={() => setQty(item.id, qty + 1)}
                                  aria-label={`Increase quantity of ${item.name}`}
                                  className="flex h-7 w-7 cursor-pointer items-center justify-center text-[var(--text-primary)] hover:bg-[var(--bg-elevated-2)]"
                                >
                                  <Plus className="h-3.5 w-3.5" />
                                </button>
                              </div>

                              {unit !== null && (
                                <span className="text-[13px] font-bold tabular-nums text-[var(--text-primary)]">
                                  {formatRupees(unit * qty)}
                                </span>
                              )}
                            </div>
                          </div>
                        </motion.div>
                      );
                    })}
                  </AnimatePresence>

                  {/* Optional courier details included inside the single WhatsApp message */}
                  <div className="mt-4 space-y-2.5 border-t border-[var(--border-subtle)] pt-4">
                    <p className="text-[12px] font-semibold text-[var(--text-secondary)]">
                      {lang === "ml"
                        ? "ഓപ്ഷണൽ: കൊറിയർ പരിശോധിക്കാൻ"
                        : "Optional: include for courier check"}
                    </p>
                    <input
                      type="text"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder={lang === "ml" ? "നിങ്ങളുടെ പേര്" : "Your name"}
                      className="h-9.5 w-full rounded-[7px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 text-[13px] text-[var(--text-primary)] placeholder:text-[var(--text-muted)]"
                    />
                    <input
                      type="text"
                      value={pinOrCity}
                      onChange={(e) => setPinOrCity(e.target.value)}
                      placeholder={
                        lang === "ml"
                          ? "സ്ഥലം / പിൻ കോഡ്"
                          : "City or PIN code"
                      }
                      className="h-9.5 w-full rounded-[7px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 text-[13px] text-[var(--text-primary)] placeholder:text-[var(--text-muted)]"
                    />
                  </div>
                </div>
              )}
            </div>

            {/* Footer totals + one-click bulk WhatsApp order */}
            {cartEntries.length > 0 && (
              <div className="border-t border-[var(--border-strong)] bg-[var(--bg-surface)] px-5 py-4">
                <div className="flex items-baseline justify-between gap-2">
                  <span className="text-[13.5px] text-[var(--text-muted)]">
                    {lang === "ml" ? "കണക്കാക്കിയ തുക" : "Estimated subtotal"}
                  </span>
                  <span className="font-[family-name:var(--font-heading)] text-xl font-bold tabular-nums text-[var(--text-primary)]">
                    {subtotal > 0 ? formatRupees(subtotal) : "—"}
                  </span>
                </div>
                {unpricedOrRangeCount > 0 && (
                  <p className="mt-1 text-[11.5px] text-[var(--text-muted)]">
                    {lang === "ml"
                      ? `+ ${unpricedOrRangeCount} ഇനത്തിന്റെ വില വാട്സാപ്പിൽ ഉറപ്പാക്കാം.`
                      : `+ ${unpricedOrRangeCount} range/unpriced item(s) to confirm on WhatsApp.`}
                  </p>
                )}

                <a
                  href={orderHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mfh-btn mt-3.5 inline-flex h-12 w-full items-center justify-center gap-2 rounded-[12px] bg-[var(--accent-green-btn)] px-4 text-[14.5px] font-bold text-white hover:bg-[var(--accent-green-btn-hover)]"
                >
                  <MessageCircle className="h-5 w-5 shrink-0" />
                  <span>
                    {lang === "ml"
                      ? `ബാഗിലുള്ളതെല്ലാം വാട്സാപ്പിൽ (${totalUnits})`
                      : `Order all in bag on WhatsApp (${totalUnits})`}
                  </span>
                </a>

                <button
                  type="button"
                  onClick={clearCart}
                  className="mt-2.5 w-full cursor-pointer py-1 text-center text-[12px] font-medium text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                >
                  {lang === "ml" ? "ബാഗ് കാലിയാക്കുക" : "Clear packing bag"}
                </button>
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
