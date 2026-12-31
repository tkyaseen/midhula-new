"use client";

import { useState } from "react";
import { ArrowUpRight, MapPin, Sparkles } from "lucide-react";
import { buildWhatsAppUrl } from "@/data/farmData";
import { WhatsAppGlyph as MessageCircle } from "./BrandGlyphs";
import { useStore } from "./StoreProvider";

const INTEREST_OPTIONS = [
  { id: "guppies", en: "Guppies", ml: "ഗപ്പികൾ" },
  { id: "swordtails", en: "Swordtails", ml: "സോഡ്‌ടെയിൽ" },
  { id: "platies", en: "Platies", ml: "പ്ലാറ്റികൾ" },
  { id: "betta", en: "Bettas", ml: "ബെറ്റകൾ" },
  { id: "cichlids", en: "Cichlids & angel", ml: "സിക്ലിഡ് & എയ്ഞ്ചൽ" },
  { id: "inverts", en: "Shrimp & crayfish", ml: "ചെമ്മീൻ & ക്രേഫിഷ്" },
  { id: "plants", en: "Water plants", ml: "ജലസസ്യങ്ങൾ" },
  { id: "food", en: "Food, moina & nets", ml: "തീറ്റ & മൊയ്ന" },
  { id: "edible", en: "Fry / edible fish", ml: "കുഞ്ഞുങ്ങൾ / ഭക്ഷ്യമത്സ്യം" },
  { id: "bulk", en: "Bulk / wholesale", ml: "ബൾക്ക് / ഹോൾസെയിൽ" },
] as const;

const BUDGET_OPTIONS = [
  { id: "under300", en: "Under ₹300", ml: "₹300 വരെ" },
  { id: "300-800", en: "₹300–₹800", ml: "₹300–₹800" },
  { id: "800-1000", en: "₹800–₹1,000", ml: "₹800–₹1,000" },
  { id: "1000-1500", en: "₹1,000–₹1,500", ml: "₹1,000–₹1,500" },
  { id: "1500+", en: "₹1,500+", ml: "₹1,500+" },
  { id: "ask", en: "Bulk / Quote me", ml: "വില ചോദിക്കണം" },
] as const;

interface LeadQuoteWidgetProps {
  compact?: boolean;
}

/**
 * Zero-backend lead capture card that converts browsing intent into a structured WhatsApp enquiry
 * with interest, budget range, and optional delivery PIN code for courier checking.
 */
export function LeadQuoteWidget({ compact = false }: LeadQuoteWidgetProps) {
  const { lang } = useStore();
  const [interest, setInterest] = useState<string>("guppies");
  const [budget, setBudget] = useState<string>("300-800");
  const [pinOrCity, setPinOrCity] = useState("");
  const [note, setNote] = useState("");

  const activeInterest =
    INTEREST_OPTIONS.find((o) => o.id === interest) ?? INTEREST_OPTIONS[0];
  const activeBudget =
    BUDGET_OPTIONS.find((o) => o.id === budget) ?? BUDGET_OPTIONS[1];

  const trimmedPin = pinOrCity.trim();
  const isDigitsOnly = /^\d+$/.test(trimmedPin);
  const pinHint =
    isDigitsOnly && trimmedPin.length > 0 && trimmedPin.length !== 6
      ? lang === "ml"
        ? "പിൻ കോഡ് 6 അക്കങ്ങളായി നൽകൂ അല്ലെങ്കിൽ സ്ഥലപ്പേര് ടൈപ്പ് ചെയ്യൂ."
        : "Enter a 6-digit PIN code or type your city name."
      : null;

  const lines = [
    "Hi Midhula Farm Hut, I would like a quick stock check and quote:",
    `• Looking for: ${activeInterest.en}`,
    `• Budget range: ${activeBudget.en}`,
    ...(trimmedPin ? [`• Delivery city / PIN: ${trimmedPin}`] : []),
    ...(note.trim() ? [`• Details: ${note.trim()}`] : []),
    "",
    "Please share current availability and courier details.",
  ];

  const leadUrl = buildWhatsAppUrl(lines.join("\n"));

  return (
    <div className="relative z-10 flex h-full flex-col">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-[var(--accent-green-text)]">
            <Sparkles className="h-3.5 w-3.5" />
            <span>
              {lang === "ml" ? "വാട്സാപ്പ് ക്വിക്ക് ക്വോട്ട്" : "Quick quote & courier check"}
            </span>
          </p>
          <h3
            className={`mt-1 font-[family-name:var(--font-heading)] font-bold leading-tight text-[var(--text-primary)] ${
              compact ? "text-[clamp(1.3rem,2.1vw,1.75rem)]" : "text-[clamp(1.45rem,2.4vw,2rem)]"
            }`}
          >
            {lang === "ml"
              ? "നിങ്ങളുടെ ടാങ്കിന് അനുയോജ്യമായ ലിസ്റ്റ് ചോദിക്കൂ"
              : "Tell us what you need. Get live stock on WhatsApp."}
          </h3>
        </div>
      </div>

      {/* Interest chips */}
      <div className="mt-4">
        <p className="mb-2 text-[12px] font-medium text-[var(--text-muted)]">
          {lang === "ml" ? "ആവശ്യമുള്ള ഇനം" : "What are you looking for?"}
        </p>
        <div className="flex flex-wrap gap-1.5 sm:gap-2">
          {INTEREST_OPTIONS.map((opt) => {
            const active = interest === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => setInterest(opt.id)}
                aria-pressed={active}
                className={`mfh-chip cursor-pointer rounded-full border px-3 py-1.5 text-[12px] sm:text-[12.5px] ${
                  active
                    ? "border-[var(--accent-primary)] bg-[var(--accent-primary)] font-semibold text-[var(--accent-primary-ink)]"
                    : "border-[var(--border-subtle)] bg-[var(--bg-surface)] font-medium text-[var(--text-secondary)]"
                }`}
              >
                {opt[lang]}
              </button>
            );
          })}
        </div>
      </div>

      {/* Budget & PIN row */}
      <div className={`mt-4 grid grid-cols-1 gap-3 ${compact ? "sm:grid-cols-2" : "md:grid-cols-2"}`}>
        <div>
          <label
            htmlFor={compact ? "home-lead-budget" : "about-lead-budget"}
            className="mb-1.5 block text-[12px] font-medium text-[var(--text-muted)]"
          >
            {lang === "ml" ? "ബജറ്റ്" : "Budget range"}
          </label>
          <select
            id={compact ? "home-lead-budget" : "about-lead-budget"}
            value={budget}
            onChange={(e) => setBudget(e.target.value)}
            className="mfh-field h-10.5 w-full cursor-pointer rounded-[12px] border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 text-[13.5px] font-medium text-[var(--text-primary)]"
          >
            {BUDGET_OPTIONS.map((b) => (
              <option key={b.id} value={b.id}>
                {b[lang]}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor={compact ? "home-lead-pin" : "about-lead-pin"}
            className="mb-1.5 block text-[12px] font-medium text-[var(--text-muted)]"
          >
            {lang === "ml" ? "സ്ഥലം / പിൻ കോഡ് (കൊറിയറിന്)" : "City or PIN code (optional)"}
          </label>
          <div className="relative">
            <MapPin className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]" />
            <input
              id={compact ? "home-lead-pin" : "about-lead-pin"}
              type="text"
              value={pinOrCity}
              onChange={(e) => setPinOrCity(e.target.value)}
              aria-invalid={Boolean(pinHint)}
              aria-describedby={pinHint ? "lead-pin-hint" : undefined}
              placeholder={lang === "ml" ? "ഉദാ. 680684, കൊച്ചി" : "e.g. 680684, Kochi"}
              className="mfh-field h-10.5 w-full rounded-[12px] border border-[var(--border-strong)] bg-[var(--bg-surface)] pl-9 pr-3 text-[13.5px] text-[var(--text-primary)] placeholder:text-[var(--text-muted)]"
            />
          </div>
          {pinHint && (
            <p
              id="lead-pin-hint"
              className="mt-1 text-[11.5px] font-medium text-[var(--accent-green-text)]"
            >
              {pinHint}
            </p>
          )}
        </div>
      </div>

      {!compact && (
        <div className="mt-3">
          <label
            htmlFor="about-lead-note"
            className="mb-1.5 block text-[12px] font-medium text-[var(--text-muted)]"
          >
            {lang === "ml" ? "കൂടുതൽ വിവരങ്ങൾ (ഓപ്ഷണൽ)" : "Specific species or quantity (optional)"}
          </label>
          <input
            id="about-lead-note"
            type="text"
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder={
              lang === "ml"
                ? "ഉദാ. 3 പെയർ AFR ഗപ്പിയും കുറച്ച് ഫോക്സ്റ്റെയിലും"
                : "e.g. 3 pairs AFR guppy + foxtail pack"
            }
            className="mfh-field h-10.5 w-full rounded-[12px] border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 text-[13.5px] text-[var(--text-primary)] placeholder:text-[var(--text-muted)]"
          />
        </div>
      )}

      <div className="mt-5 flex flex-col gap-3 border-t border-[var(--border-subtle)] pt-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="font-mono text-[11.5px] text-[var(--text-muted)]">
          {lang === "ml"
            ? `${activeInterest.ml} · ${activeBudget.ml}${trimmedPin ? ` · ${trimmedPin}` : ""}`
            : `${activeInterest.en} · ${activeBudget.en}${trimmedPin ? ` · ${trimmedPin}` : ""}`}
        </p>

        <a
          href={leadUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mfh-pill-primary mfh-btn-wa inline-flex h-11 w-full shrink-0 items-center justify-center gap-2 rounded-full px-5.5 text-[14px] font-semibold sm:w-auto"
        >
          <MessageCircle className="mfh-icon-wa h-4 w-4 shrink-0" />
          <span>{lang === "ml" ? "വാട്സാപ്പിൽ അയക്കൂ" : "Send on WhatsApp"}</span>
          <ArrowUpRight className="mfh-icon-arrow h-4 w-4 shrink-0" />
        </a>
      </div>

      {!compact && (
        <div className="mt-5 grid grid-cols-1 gap-2 border-t border-[var(--border-subtle)] pt-4 sm:grid-cols-3">
          {[
            {
              title: lang === "ml" ? "തത്സമയ ലഭ്യത" : "Live stock check",
              sub: lang === "ml" ? "ഇന്നത്തെ ബാച്ച് ഉറപ്പാക്കാം" : "Confirm current farm batch first",
            },
            {
              title: lang === "ml" ? "വിലയും കൊറിയറും" : "Exact courier quote",
              sub: lang === "ml" ? "നിങ്ങളുടെ പിൻ കോഡിലേക്ക്" : "Calculated for your PIN code",
            },
            {
              title: lang === "ml" ? "നേരിട്ടുള്ള ചാറ്റ്" : "Direct with the family",
              sub: lang === "ml" ? "+91 81291 20437" : "No middlemen · +91 81291 20437",
            },
          ].map((note) => (
            <div
              key={note.title}
              className="rounded-[12px] border border-[var(--glass-border)] bg-[var(--glass-pill)] px-3 py-2.5"
            >
              <p className="text-[12.5px] font-bold text-[var(--text-primary)]">
                {note.title}
              </p>
              <p className="mt-0.5 text-[11.5px] text-[var(--text-muted)]">
                {note.sub}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
