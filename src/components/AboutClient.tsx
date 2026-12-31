"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Clock,
  Info,
  MapPin,
  Phone,
  Play,
  Truck,
} from "lucide-react";
import { FARM_DATA, TOTAL_ITEM_COUNT, buildWhatsAppUrl } from "@/data/farmData";
import {
  FishBagIcon,
  InstagramGlyph as Instagram,
  PondRippleIcon,
  WhatsAppGlyph as MessageCircle,
} from "./BrandGlyphs";
import { LeadQuoteWidget } from "./LeadQuoteWidget";
import { useStoreActions } from "./StoreProvider";

const FARM_OFFERINGS = [
  { en: "Guppies & show pairs", ml: "ഗപ്പികളും പെയറുകളും" },
  { en: "Swordtails & platies", ml: "സോഡ്‌ടെയിൽ & പ്ലാറ്റി" },
  { en: "Bettas & cichlids", ml: "ബെറ്റ & സിക്ലിഡ്" },
  { en: "Aquatic plants & moss", ml: "ജലസസ്യങ്ങൾ" },
  { en: "Live moina & flakes", ml: "മൊയ്ന & തീറ്റ" },
  { en: "Fry & edible fish", ml: "കുഞ്ഞുങ്ങൾ & ഭക്ഷ്യമത്സ്യം" },
];

const ORIGIN_PHOTOS = [
  {
    src: FARM_DATA.farmStory.primaryImage.src,
    alt: FARM_DATA.farmStory.primaryImage.alt,
  },
  {
    src: FARM_DATA.farmStory.secondaryImage.src,
    alt: FARM_DATA.farmStory.secondaryImage.alt,
  },
];

const FARM_WINDOWS = [
  {
    src: "/images/catalog/afr.webp",
    alt: {
      en: "AFR guppies in sunlit outdoor jar beside a banana leaf in Thrissur",
      ml: "വാഴയിലയ്ക്ക് മുന്നിലെ ജാറിലെ AFR ഗപ്പികൾ",
    },
    caption: {
      en: "Outdoor-bred AFR guppies in Thrissur daylight",
      ml: "തൃശ്ശൂരിലെ പ്രകൃതിദത്ത വെളിച്ചത്തിൽ AFR ഗപ്പികൾ",
    },
  },
  {
    src: "/images/catalog/yello-tuxedo-new.webp",
    alt: {
      en: "Yellow tuxedo guppy in clear glass bowl surrounded by green foliage",
      ml: "പച്ചച്ചെടികൾക്ക് നടുവിലെ ഗ്ലാസ് ബൗളിലെ യെല്ലോ ടക്സീഡോ ഗപ്പി",
    },
    caption: {
      en: "Yellow tuxedo settled in clear planted water",
      ml: "ചെടിനിറഞ്ഞ ഗ്ലാസ് ബൗളിലെ യെല്ലോ ടക്സീഡോ",
    },
  },
  {
    src: "/images/catalog/purple-berry-dragon.webp",
    alt: {
      en: "Purple berry dragon guppy inside a fine-mesh scoop net",
      ml: "മെഷ് വലയ്ക്കുള്ളിലെ പർപ്പിൾ ബെറി ഡ്രാഗൺ ഗപ്പി",
    },
    caption: {
      en: "Gentle fine-mesh handling before dispatch",
      ml: "മൃദുവായ മെഷ് വലയിൽ സുരക്ഷിത പരിശോധന",
    },
  },
  {
    src: "/images/catalog/kohasu-koi-swordtail-black-eye.webp",
    alt: {
      en: "Kohaku koi swordtail pair with red and white markings",
      ml: "കൊഹാകു കോയി സോഡ്‌ടെയിൽ",
    },
    caption: {
      en: "Kohaku koi swordtail breeding pair",
      ml: "കൊഹാകു കോയി സോഡ്‌ടെയിൽ പെയർ",
    },
  },
];

export function AboutClient() {
  const { lang } = useStoreActions();
  const waHref = buildWhatsAppUrl(FARM_DATA.hero.defaultWhatsappMessage);
  const addressLines =
    lang === "ml"
      ? FARM_DATA.business.addressMl
      : FARM_DATA.business.addressLines;

  return (
    <div className="mfh-ambient-canvas min-h-[75vh] py-9 sm:py-14">
      <div className="mfh-container">
        {/* Crisp top intro + quick navigation pills */}
        <motion.div
          initial={{ opacity: 1, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between"
        >
          <div className="max-w-2xl">
            <p className="mfh-eyebrow">
              <span className="mr-2 inline-block h-1.5 w-1.5 rounded-full bg-[var(--accent-primary)] align-middle" />
              Nooluvally · Chembuchira · Thrissur
            </p>
            <h1 className="mt-2 font-[family-name:var(--font-heading)] text-[clamp(1.85rem,3.8vw,3.1rem)] font-bold leading-tight text-[var(--text-primary)]">
              {lang === "ml" ? "ഓർഡർ, കൊറിയർ & ഫാം വിലാസം" : "Order, courier & visit"}
            </h1>
            <p className="mt-2 text-[14.5px] leading-relaxed text-[var(--text-secondary)] sm:text-[15.5px]">
              {lang === "ml"
                ? "ലഭ്യതയും കൊറിയർ നിരക്കും നേരിട്ട് വാട്സാപ്പിൽ ഉറപ്പാക്കാം. ഓർഡറുകൾ ഇന്ത്യയിലുടനീളം അയക്കാം."
                : "Confirm live stock, dispatch days and courier charges directly on WhatsApp, call the farm directly, or plan a visit to Nooluvally."}
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <Link
              href="/catalogue"
              className="mfh-glass-pill inline-flex h-10 items-center gap-1.5 rounded-full px-4 text-[13px] font-medium text-[var(--text-primary)]"
            >
              <FishBagIcon className="h-4 w-4 text-[var(--accent-green-text)]" />
              <span>{lang === "ml" ? `കാറ്റലോഗ് (${TOTAL_ITEM_COUNT})` : `Browse catalogue (${TOTAL_ITEM_COUNT})`}</span>
              <ArrowRight className="mfh-icon-arrow h-3.5 w-3.5" />
            </Link>
            <Link
              href="/journey"
              className="mfh-glass-pill inline-flex h-10 items-center gap-1.5 rounded-full px-4 text-[13px] font-medium text-[var(--text-primary)]"
            >
              <PondRippleIcon className="h-4 w-4 text-[var(--accent-green-text)]" />
              <span>{lang === "ml" ? "പാക്കിംഗ് രീതി" : "Pond to tank"}</span>
            </Link>
          </div>
        </motion.div>

        {/* Balanced top row: Quote Widget (7) + Visit & Direct Call Hub (5) */}
        <div className="mt-7 grid grid-cols-1 items-stretch gap-5 lg:grid-cols-12">
          <div className="rounded-[20px] border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-5 sm:p-7 lg:col-span-7">
            <LeadQuoteWidget />
          </div>

          <div className="flex flex-col gap-5 rounded-[20px] border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-5 sm:p-7 lg:col-span-5">
            <div>
              <p className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--accent-green-text)]">
                <MapPin className="h-3.5 w-3.5" />
                <span>{FARM_DATA.visitSection.addressLabel[lang]}</span>
              </p>
              <h2 className="mt-1.5 font-[family-name:var(--font-heading)] text-2xl font-bold text-[var(--text-primary)]">
                {FARM_DATA.business.name}
              </h2>

              <address className="mt-2 not-italic text-[14.5px] leading-relaxed text-[var(--text-secondary)]">
                {addressLines.map((line) => (
                  <span key={line} className="block">{line}</span>
                ))}
              </address>

              <p className="mt-3 inline-flex items-center gap-1.5 text-[12.5px] font-medium text-[var(--text-muted)]">
                <Truck className="h-4 w-4 shrink-0 text-[var(--accent-green-text)]" />
                <span>{FARM_DATA.visitSection.courierTag[lang]}</span>
              </p>

              <p className="mt-1.5 inline-flex items-start gap-1.5 text-[12.5px] text-[var(--text-muted)]">
                <Clock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--text-muted)]" />
                <span>
                  {lang === "ml"
                    ? "ഫാം സന്ദർശന സമയം വരുന്നതിന് മുമ്പ് വാട്സാപ്പിൽ ഉറപ്പാക്കൂ."
                    : "Visiting hours not yet listed — please confirm a time on WhatsApp before arriving."}
                </span>
              </p>
            </div>

            {/* Verified Farm Offerings grid */}
            <div className="border-t border-[var(--border-subtle)] pt-4">
              <p className="mb-2.5 font-mono text-[10.5px] uppercase tracking-wider text-[var(--text-muted)]">
                {lang === "ml" ? "ഫാമിൽ ലഭ്യമായ വിഭാഗങ്ങൾ" : "What you can order here"}
              </p>
              <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-2">
                {FARM_OFFERINGS.map((item) => (
                  <span
                    key={item.en}
                    className="inline-flex items-center gap-1.5 rounded-[10px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 py-1.5 text-[12px] font-medium text-[var(--text-secondary)]"
                  >
                    <Check className="h-3.5 w-3.5 shrink-0 text-[var(--accent-green-text)]" />
                    <span className="truncate">{item[lang]}</span>
                  </span>
                ))}
              </div>
            </div>

            {/* Separated WhatsApp CTA & Phone Dialer (tel:) links (Audit F) */}
            <div className="mt-auto space-y-2.5 border-t border-[var(--border-subtle)] pt-4">
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="mfh-pill-primary inline-flex h-11 w-full items-center justify-center gap-2 rounded-full px-4 text-[14px] font-semibold"
              >
                <MessageCircle className="h-4.5 w-4.5" />
                <span>{lang === "ml" ? "വാട്സാപ്പിൽ ചാറ്റ് ചെയ്യൂ" : "Chat on WhatsApp"}</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>

              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                <a
                  href={`tel:+${FARM_DATA.business.whatsappNumber}`}
                  className="mfh-glass-pill inline-flex h-10 items-center justify-center gap-1.5 rounded-full px-3 font-mono text-[12px] font-medium tabular-nums text-[var(--text-primary)]"
                >
                  <Phone className="h-3.5 w-3.5 text-[var(--accent-green-text)]" />
                  <span>{FARM_DATA.business.whatsappDisplay}</span>
                </a>
                <a
                  href="tel:+918606428768"
                  className="mfh-glass-pill inline-flex h-10 items-center justify-center gap-1.5 rounded-full px-3 font-mono text-[12px] font-medium tabular-nums text-[var(--text-secondary)]"
                >
                  <Phone className="h-3.5 w-3.5 text-[var(--text-muted)]" />
                  <span>{FARM_DATA.business.secondaryPhone}</span>
                </a>
              </div>

              <div className="grid grid-cols-3 gap-2">
                <a
                  href={FARM_DATA.business.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mfh-glass-pill inline-flex h-9.5 items-center justify-center gap-1 rounded-full px-2 text-[12px] font-medium text-[var(--text-primary)]"
                >
                  <MapPin className="h-3.5 w-3.5 text-[var(--accent-green-text)]" />
                  <span>Maps</span>
                </a>
                <a
                  href={FARM_DATA.business.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mfh-glass-pill inline-flex h-9.5 items-center justify-center gap-1 rounded-full px-2 text-[12px] font-medium text-[var(--text-primary)]"
                >
                  <Instagram className="h-3.5 w-3.5" />
                  <span>IG</span>
                </a>
                <a
                  href={FARM_DATA.business.youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mfh-glass-pill inline-flex h-9.5 items-center justify-center gap-1 rounded-full px-2 text-[12px] font-medium text-[var(--text-primary)]"
                >
                  <Play className="h-3.5 w-3.5" />
                  <span>YT</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Honest Ordering, Packing & Delivery Policy Information (Audit E) */}
        <section className="mt-8 rounded-[20px] border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-6 sm:p-8">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="mfh-eyebrow">
                <span className="mr-2 inline-block h-1.5 w-1.5 rounded-full bg-[var(--accent-primary)] align-middle" />
                {lang === "ml" ? "ഓർഡർ & ഡെലിവറി വിവരങ്ങൾ" : "Ordering & delivery policy"}
              </p>
              <h2 className="mt-2 font-[family-name:var(--font-heading)] text-[clamp(1.35rem,2.4vw,1.9rem)] font-bold">
                {lang === "ml" ? "ഓർഡർ ചെയ്യുന്നതിന് മുമ്പ് അറിയേണ്ടവ" : "What to confirm before you pay"}
              </h2>
            </div>
            <p className="inline-flex items-center gap-1.5 text-[12.5px] text-[var(--text-muted)]">
              <Info className="h-4 w-4 shrink-0 text-[var(--accent-green-text)]" />
              <span>
                {lang === "ml"
                  ? "കൃത്യമായ വിവരങ്ങൾ വാട്സാപ്പിൽ ഉറപ്പാക്കാം."
                  : "Unconfirmed terms are never guessed here — confirm directly on WhatsApp."}
              </span>
            </p>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {FARM_DATA.orderingPolicies.map((policy) => (
              <div
                key={policy.id}
                className="flex flex-col rounded-[14px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[13px] font-semibold text-[var(--text-primary)]">
                    {policy.label[lang]}
                  </span>
                  <span
                    className={`shrink-0 rounded-full px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider ${
                      policy.confirmed
                        ? "bg-[var(--accent-primary)]/15 text-[var(--accent-green-text)]"
                        : "border border-[var(--border-strong)] text-[var(--text-muted)]"
                    }`}
                  >
                    {policy.confirmed
                      ? lang === "ml" ? "ഉറപ്പാക്കിയത്" : "Confirmed"
                      : lang === "ml" ? "ചോദിക്കാം" : "Confirm"}
                  </span>
                </div>
                <p className="mt-2 text-[13px] leading-relaxed text-[var(--text-secondary)]">
                  {policy.value[lang]}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Family Origin Story (verified from official YouTube post) */}
        <section className="mt-8 grid grid-cols-1 items-center gap-6 rounded-[20px] border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-6 sm:p-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="mfh-eyebrow">
              <span className="mr-2 inline-block h-1.5 w-1.5 rounded-full bg-[var(--accent-primary)] align-middle" />
              {lang === "ml" ? "ഞങ്ങളുടെ തുടക്കം" : "Our origin"}
            </p>
            <h2 className="mt-2 font-[family-name:var(--font-heading)] text-[clamp(1.4rem,2.6vw,2.1rem)] font-bold">
              {FARM_DATA.farmStory.heading[lang]}
            </h2>
            <div className="mt-3 space-y-3 text-[14.5px] leading-relaxed text-[var(--text-secondary)]">
              {FARM_DATA.farmStory.paragraphs.slice(0, 2).map((para) => (
                <p key={para.en}>{para[lang]}</p>
              ))}
            </div>
            <a
              href={FARM_DATA.business.originPostUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[var(--accent-green-text)] hover:underline underline-offset-4"
            >
              <span>
                {lang === "ml"
                  ? "ഔദ്യോഗിക യൂട്യൂബ് പോസ്റ്റ് കാണൂ"
                  : "Read the founder’s origin post on YouTube"}
              </span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
          <div className="grid grid-cols-2 gap-3 lg:col-span-5">
            {ORIGIN_PHOTOS.map((win) => (
              <div key={win.src} className="relative aspect-[4/3] overflow-hidden rounded-[14px] border border-[var(--border-subtle)]">
                <Image
                  src={win.src}
                  alt={win.alt[lang]}
                  fill
                  sizes="(max-width: 1023px) 45vw, 22vw"
                  className="object-cover"
                />
              </div>
            ))}
          </div>
        </section>

        {/* Balanced 4-tile real farm photo window */}
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {FARM_WINDOWS.map((win) => (
            <figure
              key={win.src}
              className="mfh-tile-lift group overflow-hidden rounded-[18px] border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-1.5"
            >
              <div className="mfh-img-bg relative aspect-[16/10] w-full overflow-hidden rounded-[13px]">
                <Image
                  src={win.src}
                  alt={win.alt[lang]}
                  fill
                  sizes="(max-width: 639px) 94vw, (max-width: 1023px) 47vw, 24vw"
                  className="mfh-card-media object-cover"
                />
              </div>
              <figcaption className="px-2.5 py-2 text-[12px] font-medium text-[var(--text-muted)]">
                {win.caption[lang]}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </div>
  );
}
