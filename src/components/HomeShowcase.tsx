"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { motion } from "motion/react";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Camera,
  ChevronLeft,
  ChevronRight,
  Droplets,
  MapPin,
  Phone,
  Play,
  ShieldCheck,
  Sun,
  Truck,
} from "lucide-react";
import {
  FARM_DATA,
  VENDOR_CATALOG_COUNT,
  type CategoryId,
  buildWhatsAppUrl,
} from "@/data/farmData";
import {
  FishBagIcon,
  InstagramGlyph as Instagram,
  PondRippleIcon,
  WhatsAppGlyph as MessageCircle,
} from "./BrandGlyphs";
import { LeadQuoteWidget } from "./LeadQuoteWidget";
import { RevealBlock } from "./MotionPrimitives";
import { ProductCard } from "./ProductCard";
import { SectionRail } from "./SectionRail";
import { useStoreActions } from "./StoreProvider";

const VARIETY_TILES: { id: CategoryId; image: string }[] = [
  { id: "guppies", image: "/images/catalog/afr.webp" },
  { id: "swordtails", image: "/images/catalog/pineapple-short-body-layertail-swordtail.webp" },
  { id: "platies", image: "/images/catalog/midnight-platy.webp" },
  { id: "betta", image: "/images/catalog/beeta.webp" },
  { id: "zebra", image: "/images/catalog/parrot-green-vailtail-zebra.webp" },
  { id: "cichlids-angel", image: "/images/catalog/green-terror.webp" },
  { id: "shrimp-crayfish", image: "/images/catalog/pink-cray-fish.webp" },
  { id: "plants", image: "/images/catalog/hygrophilla.webp" },
  { id: "food-nets", image: "/images/catalog/flakes-food.webp" },
  { id: "fry-edible", image: "/images/catalog/yello-tuxedo-new.webp" },
];

// Every homepage featured item has a verified price with explicit unit and real farm photograph
const FEATURED_IDS = [
  "afr",
  "golden-yellow-tuxedo",
  "violet-king-cobra",
  "purple-berry-dragon",
  "chilli-mosaic-dumbo",
  "kohasu-koi-swordtail",
  "green-terror",
  "fancy-betta",
];

const WHY_ICONS = [Sun, Camera, Droplets, ShieldCheck] as const;

const VENDOR_MOSAIC = [
  { src: "/images/catalog/afr.webp", alt: "AFR guppies" },
  { src: "/images/catalog/golden-yellow-tuxedo.webp", alt: "Golden yellow tuxedo guppies" },
  { src: "/images/catalog/vilot-king-kobra.webp", alt: "Violet king cobra guppy" },
  { src: "/images/catalog/beeta.webp", alt: "Blue fancy betta" },
];

export function HomeShowcase() {
  const { lang } = useStoreActions();
  const [reducedMotion, setReducedMotion] = useState(false);
  const shelfRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  // Pause hero video whenever scrolled off-screen to save mobile CPU & battery
  useEffect(() => {
    if (reducedMotion) return;
    const video = videoRef.current;
    if (!video) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (!entry) return;
        if (entry.isIntersecting) {
          video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      { threshold: 0.05 }
    );
    obs.observe(video);
    return () => {
      obs.disconnect();
      video.pause();
    };
  }, [reducedMotion]);

  const { featuredItems, catCounts, totalCount, photoCount } = useMemo(() => {
    const map = new Map<CategoryId, number>();
    let photos = 0;
    for (const item of FARM_DATA.allItems) {
      map.set(item.category, (map.get(item.category) ?? 0) + 1);
      if (item.image) photos++;
    }
    const featured = FEATURED_IDS.map((id) =>
      FARM_DATA.allItems.find((item) => item.id === id)
    ).filter((x): x is NonNullable<typeof x> => Boolean(x));
    return {
      featuredItems: featured,
      catCounts: map,
      totalCount: FARM_DATA.allItems.length,
      photoCount: photos,
    };
  }, []);

  const scrollShelf = (dir: -1 | 1) => {
    shelfRef.current?.scrollBy({
      left: dir * Math.min(shelfRef.current.clientWidth * 0.78, 560),
      behavior: "smooth",
    });
  };

  const waHref = buildWhatsAppUrl(FARM_DATA.hero.defaultWhatsappMessage);
  const catalogHref = buildWhatsAppUrl(FARM_DATA.hero.catalogWhatsappMessage);
  const addressLines =
    lang === "ml"
      ? FARM_DATA.business.addressMl
      : FARM_DATA.business.addressLines;

  return (
    <div className="bg-[var(--bg-page)] text-[var(--text-primary)]">
      <SectionRail />

      {/* ── 01 · Hero (calm obsidian cinema frame, zero visual noise) ── */}
      <section
        id="sec-hero"
        className="relative overflow-hidden border-b border-white/[0.08] bg-black text-[#efefe9]"
      >
        <div className="mfh-container relative flex min-h-[calc(100svh-84px)] max-h-[880px] flex-col justify-between py-6 sm:py-10 lg:py-12">
          {/* Betta hero media */}
          <div className="relative -mx-[clamp(1rem,2.4vw,2.5rem)] h-[36svh] w-[calc(100%+2*clamp(1rem,2.4vw,2.5rem))] shrink-0 sm:h-[42svh] lg:pointer-events-none lg:absolute lg:inset-y-0 lg:right-0 lg:mx-0 lg:h-full lg:w-[58%]">
            {reducedMotion ? (
              <Image
                src={FARM_DATA.business.heroPosterPath}
                alt={FARM_DATA.hero.posterAlt[lang]}
                fill
                priority
                sizes="(max-width: 1023px) 100vw, 58vw"
                className="object-cover object-[66%_center]"
              />
            ) : (
              <video
                ref={videoRef}
                muted
                loop
                playsInline
                preload="metadata"
                poster={FARM_DATA.business.heroPosterPath}
                aria-label={FARM_DATA.hero.posterAlt[lang]}
                className="h-full w-full object-cover object-[66%_center] lg:object-center"
              >
                <source src={FARM_DATA.business.heroVideoPath} type="video/mp4" />
              </video>
            )}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_top,#000000_0%,rgba(0,0,0,0.22)_32%,transparent_72%)] lg:bg-[linear-gradient(to_right,#000000_0%,rgba(0,0,0,0.48)_20%,transparent_54%)]"
            />
          </div>

          <div className="hidden lg:block" />

          {/* Main editorial hero lockup */}
          <motion.div
            initial={{ opacity: 1, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 max-w-[min(92vw,720px)] pb-4 pt-2 lg:py-8"
          >
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-[#a2a8a1]">
              <span className="mr-2 inline-block h-1.5 w-1.5 rounded-full bg-[#9be15d] align-middle" />
              Nooluvally, Thrissur · Kerala
            </p>

            <h1
              className={`mt-4 font-[family-name:var(--font-heading)] text-[clamp(2.35rem,5.8vw,5.1rem)] font-bold tracking-[-0.03em] text-[#efefe9] ${
                lang === "ml" ? "leading-[1.18]" : "leading-[0.98]"
              }`}
            >
              {lang === "ml" ? (
                <>
                  തൃശ്ശൂരിൽ നിന്നുള്ള{" "}
                  <span className="text-[#9be15d]">അലങ്കാര മത്സ്യങ്ങൾ.</span>
                </>
              ) : (
                <>
                  Living colour.
                  <br />
                  <span className="text-[#9be15d]">Bred at the farm.</span>
                </>
              )}
            </h1>

            <p className="mt-4 max-w-[44ch] text-[15px] leading-relaxed text-[#b4b8b2] sm:text-[16.5px]">
              {lang === "ml"
                ? `${totalCount} ഇനം അലങ്കാര മത്സ്യങ്ങൾ, ജലസസ്യങ്ങൾ, തീറ്റ എന്നിവ. യഥാർത്ഥ ഫാം വിലയോടെ വാട്സാപ്പിൽ നേരിട്ട് ഓർഡർ ചെയ്യൂ.`
                : `Ornamental fish, aquatic plants and live feeds from our family farm. ${totalCount} listed lines starting at ₹10 — packed with oxygen for All-India courier.`}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href="#sec-varieties"
                className="mfh-pill-on-dark inline-flex h-12 items-center gap-2 rounded-full px-6 text-[14.5px] font-semibold"
              >
                <span>{lang === "ml" ? "ഇനങ്ങൾ കാണൂ" : "Explore varieties"}</span>
                <ArrowUpRight className="mfh-icon-arrow h-4 w-4" />
              </a>

              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="mfh-hero-wa mfh-btn-wa inline-flex h-12 items-center gap-2 rounded-full px-5.5 text-[14.5px] font-semibold"
              >
                <MessageCircle className="mfh-icon-wa h-4.5 w-4.5 text-[#4ade80]" />
                <span>{lang === "ml" ? "വാട്സാപ്പിൽ ചോദിക്കൂ" : "Ask on WhatsApp"}</span>
              </a>
            </div>
          </motion.div>

          {/* Bottom quiet editorial index bar */}
          <div className="relative z-10 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pb-20 pt-4 text-[12px] text-[#a6aba5] md:pb-0">
            <div className="flex flex-wrap items-center gap-x-5 gap-y-1 font-mono tabular-nums">
              <span>{lang === "ml" ? `${totalCount} ഇനങ്ങൾ` : `${totalCount} varieties`}</span>
              <span className="hidden text-white/25 sm:inline">/</span>
              <span>{lang === "ml" ? "₹10 മുതൽ" : "From ₹10"}</span>
              <span className="hidden text-white/25 sm:inline">/</span>
              <span>{lang === "ml" ? `${photoCount} ഫോട്ടോകൾ` : `${photoCount} real photos`}</span>
              <span className="hidden text-white/25 sm:inline">/</span>
              <span>{lang === "ml" ? "ഇന്ത്യയിലുടനീളം കൊറിയർ" : "All-India courier"}</span>
            </div>

            <a
              href="#sec-varieties"
              className="hidden items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[#b4b8b2] transition-colors hover:text-[#9be15d] sm:inline-flex"
            >
              <span>{lang === "ml" ? "താഴേക്ക്" : "Scroll"}</span>
              <ArrowDown className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </section>

      {/* ── 02 · Fish Varieties (layered elevation photo index grid) ── */}
      <section id="sec-varieties" className="scroll-mt-24 py-16 sm:py-22">
        <RevealBlock className="mfh-container">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="mfh-eyebrow">
                <span className="mr-2 inline-block h-1.5 w-1.5 rounded-full bg-[var(--accent-primary)] align-middle" />
                02 · {lang === "ml" ? "ഇനങ്ങൾ" : "Fish varieties"}
              </p>
              <h2 className="mt-2.5 font-[family-name:var(--font-heading)] text-[clamp(1.75rem,3.6vw,3rem)] font-bold leading-[1.08] tracking-[-0.025em]">
                {lang === "ml" ? "എല്ലാ ടാങ്കിനും ഇണങ്ങിയവ" : "Curated for every aquarium"}
              </h2>
            </div>

            <Link
              href="/catalogue"
              className="mfh-btn-outline inline-flex h-10.5 w-fit shrink-0 items-center gap-1.5 rounded-full px-4.5 text-[13.5px] font-medium"
            >
              <span>
                {lang === "ml" ? `മുഴുവൻ (${totalCount})` : `View all ${totalCount} items`}
              </span>
              <ArrowUpRight className="mfh-icon-arrow h-4 w-4" />
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-5">
            {VARIETY_TILES.map((tile) => {
              const cat = FARM_DATA.categories.find((c) => c.id === tile.id);
              if (!cat) return null;
              const count = catCounts.get(tile.id) ?? 0;
              return (
                <Link
                  key={tile.id}
                  href={`/catalogue?cat=${tile.id}`}
                  className="mfh-tile-lift mfh-clay-tile group relative aspect-[4/3] overflow-hidden rounded-[16px] border border-[var(--border-subtle)] bg-[#0c0d0e]"
                >
                  <Image
                    src={tile.image}
                    alt=""
                    fill
                    sizes="(max-width: 639px) 46vw, (max-width: 1023px) 31vw, 19vw"
                    className="mfh-card-media object-cover"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/88 via-black/26 to-transparent"
                  />
                  <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 p-3 sm:p-3.5">
                    <span className="mfh-card-title truncate font-[family-name:var(--font-heading)] text-[14.5px] font-semibold leading-tight text-[#efefe9] sm:text-[15.5px]">
                      {cat.label[lang]}
                    </span>
                    <span className="mfh-tile-count shrink-0 font-mono text-[11px] tabular-nums text-[#cfd4cf]">
                      {count}
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </RevealBlock>
      </section>

      {/* ── 03 · Highlighted Farm Stock (matte cards + FishBagIcon!) ── */}
      <section
        id="sec-featured"
        className="scroll-mt-24 border-t border-[var(--border-subtle)] bg-[var(--bg-surface)] py-16 sm:py-22"
      >
        <div className="mfh-container">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="mfh-eyebrow">
                <span className="mr-2 inline-block h-1.5 w-1.5 rounded-full bg-[var(--accent-primary)] align-middle" />
                03 · {lang === "ml" ? "പ്രധാന ഇനങ്ങൾ" : "Featured collection"}
              </p>
              <h2 className="mt-2.5 font-[family-name:var(--font-heading)] text-[clamp(1.75rem,3.6vw,3rem)] font-bold leading-[1.08] tracking-[-0.025em]">
                {lang === "ml" ? "ഫാമിൽ നിന്നുള്ള വിലവിവരങ്ങൾ" : "Highlighted farm stock"}
              </h2>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => scrollShelf(-1)}
                aria-label="Scroll left"
                className="mfh-btn-icon hidden h-9.5 w-9.5 cursor-pointer items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)] text-[var(--text-primary)] sm:inline-flex"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollShelf(1)}
                aria-label="Scroll right"
                className="mfh-btn-icon hidden h-9.5 w-9.5 cursor-pointer items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)] text-[var(--text-primary)] sm:inline-flex"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
              <Link
                href="/catalogue"
                className="ml-1 inline-flex items-center gap-1 text-[13.5px] font-semibold text-[var(--accent-green-text)] hover:underline underline-offset-4"
              >
                <span>{lang === "ml" ? "എല്ലാം കാണൂ" : `Full list (${totalCount})`}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div
            ref={shelfRef}
            className="no-scrollbar mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2"
          >
            {featuredItems.map((item) => (
              <div
                key={item.id}
                className="w-[72vw] max-w-[295px] shrink-0 snap-start sm:w-[272px] lg:w-[290px]"
              >
                <ProductCard item={item} compact />
              </div>
            ))}
          </div>

          {/* Quick price-band & catalogue discovery strip */}
          <div className="mt-6 flex flex-wrap items-center gap-2 border-t border-[var(--border-subtle)] pt-5">
            <span className="mr-1 font-mono text-[10.5px] uppercase tracking-[0.14em] text-[var(--text-muted)]">
              {lang === "ml" ? "വേഗത്തിൽ:" : "Shop by budget:"}
            </span>
            {[
              { href: "/catalogue?band=under100", label: lang === "ml" ? "₹100 & താഴെ" : "₹100 & under" },
              { href: "/catalogue?band=101-250", label: "₹101–₹250" },
              { href: "/catalogue?band=over250", label: "₹250+" },
              { href: "/catalogue?catalog=1", label: lang === "ml" ? `വെണ്ടർ കാറ്റലോഗ് (${VENDOR_CATALOG_COUNT})` : `Vendor catalogue (${VENDOR_CATALOG_COUNT})` },
            ].map((chip) => (
              <Link
                key={chip.href}
                href={chip.href}
                className="mfh-glass-pill inline-flex h-8.5 items-center rounded-full px-3.5 text-[12.5px] font-medium text-[var(--text-secondary)] hover:border-[var(--accent-primary)] hover:text-[var(--accent-green-text)]"
              >
                {chip.label}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── 04 · Official WhatsApp Vendor Catalogue (quiet dark editorial card) ── */}
      <section
        id="sec-catalogue"
        className="scroll-mt-24 border-t border-[var(--border-subtle)] py-14 sm:py-18"
      >
        <div className="mfh-container">
          <a
            href={catalogHref}
            target="_blank"
            rel="noopener noreferrer"
            className="mfh-tile-lift mfh-btn-wa group grid grid-cols-1 items-center gap-7 rounded-[20px] border border-[var(--border-strong)] bg-[#0f1112] p-6 text-[#efefe9] sm:p-8 lg:grid-cols-12 lg:p-10"
          >
            <div className="lg:col-span-5">
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#9be15d]">
                <span className="mr-2 inline-block h-1.5 w-1.5 rounded-full bg-[#9be15d] align-middle" />
                04 · WhatsApp Business Catalogue
              </p>
              <h2 className="mt-3 font-[family-name:var(--font-heading)] text-[clamp(1.6rem,2.9vw,2.45rem)] font-bold leading-[1.08] tracking-[-0.025em]">
                {FARM_DATA.vendorCatalog.heading[lang]}
              </h2>
              <p className="mt-2.5 max-w-[44ch] text-[14.5px] leading-relaxed text-[#a8aea8]">
                {lang === "ml"
                  ? `മിഥുലയുടെ വാട്സാപ്പ് ബിസിനസ് ശേഖരം (${VENDOR_CATALOG_COUNT} ഇനങ്ങൾ). ഇന്നത്തെ ലഭ്യത ചോദിക്കാൻ ടാപ്പ് ചെയ്യൂ.`
                  : `Browse Midhula’s WhatsApp Business selection (${VENDOR_CATALOG_COUNT} listed lines). Tap anywhere to ask about current availability on WhatsApp.`}
              </p>

              <span className="mfh-pill-on-dark mt-6 inline-flex h-11.5 items-center gap-2 rounded-full px-5.5 text-[14px] font-semibold">
                <MessageCircle className="mfh-icon-wa h-4 w-4" />
                <span>{FARM_DATA.vendorCatalog.cta[lang]}</span>
                <ArrowUpRight className="mfh-icon-arrow h-4 w-4" />
              </span>
            </div>

            <div className="grid grid-cols-4 gap-2.5 sm:gap-3 lg:col-span-7">
              {VENDOR_MOSAIC.map((shot) => (
                <div
                  key={shot.src}
                  className="relative aspect-[4/5] overflow-hidden rounded-[12px] border border-white/10 bg-black"
                >
                  <Image
                    src={shot.src}
                    alt={shot.alt}
                    fill
                    sizes="(max-width: 1023px) 22vw, 14vw"
                    className="mfh-card-media object-cover"
                  />
                </div>
              ))}
            </div>
          </a>
        </div>
      </section>

      {/* ── 05 · Why Choose Midhula Farm Hut (4 grounded, tactile cards) ── */}
      <section
        id="sec-why"
        className="scroll-mt-24 border-t border-[var(--border-subtle)] bg-[var(--bg-surface)] py-16 sm:py-20"
      >
        <RevealBlock className="mfh-container">
          <div className="max-w-2xl">
            <p className="mfh-eyebrow">
              <span className="mr-2 inline-block h-1.5 w-1.5 rounded-full bg-[var(--accent-primary)] align-middle" />
              05 · {lang === "ml" ? "എന്തുകൊണ്ട് മിഥുല?" : "Why Midhula Farm Hut"}
            </p>
            <h2 className="mt-2.5 font-[family-name:var(--font-heading)] text-[clamp(1.75rem,3.4vw,2.75rem)] font-bold leading-[1.08] tracking-[-0.025em]">
              {lang === "ml" ? "കാണുന്നത് തന്നെയാണ് വീട്ടിലെത്തുന്നത്" : "Honest breeding, straight from the farm"}
            </h2>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {FARM_DATA.whyChooseUs.map((card, i) => {
              const Icon = WHY_ICONS[i % WHY_ICONS.length];
              return (
                <div
                  key={card.id}
                  className="mfh-tile-lift group flex flex-col rounded-[16px] border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-5"
                >
                  <div className="mfh-tile-icon flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--accent-green-text)]">
                    <Icon className="h-4.5 w-4.5" />
                  </div>
                  <h3 className="mt-4 font-[family-name:var(--font-heading)] text-[17px] font-bold leading-snug text-[var(--text-primary)]">
                    {card.title[lang]}
                  </h3>
                  <p className="mt-1.5 text-[13.5px] leading-relaxed text-[var(--text-muted)]">
                    {card.body[lang]}
                  </p>
                </div>
              );
            })}
          </div>
        </RevealBlock>
      </section>

      {/* ── 06 · How to Order + Concise Origin Strip ── */}
      <section
        id="sec-order"
        className="scroll-mt-24 border-t border-[var(--border-subtle)] py-16 sm:py-22"
      >
        <RevealBlock className="mfh-container">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="mfh-eyebrow">
                <span className="mr-2 inline-block h-1.5 w-1.5 rounded-full bg-[var(--accent-primary)] align-middle" />
                06 · {lang === "ml" ? "ഓർഡർ ചെയ്യാൻ" : "How to order"}
              </p>
              <h2 className="mt-2.5 font-[family-name:var(--font-heading)] text-[clamp(1.75rem,3.6vw,3rem)] font-bold leading-[1.08] tracking-[-0.025em]">
                {lang === "ml" ? "മൂന്ന് ലളിതമായ ഘട്ടങ്ങൾ" : "Three calm, direct steps"}
              </h2>
            </div>

            <Link
              href="/journey"
              className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[var(--accent-green-text)] hover:underline underline-offset-4"
            >
              <PondRippleIcon className="h-4 w-4" />
              <span>{lang === "ml" ? "പാക്കിംഗ് യാത്ര കാണൂ" : "See pond to tank"}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">
            {[
              {
                num: "01",
                icon: FishBagIcon,
                title: lang === "ml" ? "ഫിഷ് ബാഗിൽ ചേർക്കൂ" : "Add fish to your bag",
                body:
                  lang === "ml"
                    ? "ഗപ്പി, ബെറ്റ, സസ്യങ്ങൾ, തീറ്റ തുടങ്ങി ആവശ്യമുള്ളവയെല്ലാം ഒന്നിച്ച് തിരഞ്ഞെടുക്കൂ."
                    : "Tap the oxygen bag icon on any variety, plant or feed pack to build one combined list.",
              },
              {
                num: "02",
                icon: MessageCircle,
                title: lang === "ml" ? "വാട്സാപ്പിൽ ഉറപ്പാക്കൂ" : "Confirm directly with the farm",
                body:
                  lang === "ml"
                    ? "ഒറ്റ ക്ലിക്കിൽ മുഴുവൻ ലിസ്റ്റും പിൻ കോഡും വാട്സാപ്പിൽ അയച്ച് ലഭ്യത ഉറപ്പാക്കാം."
                    : "Send your entire bag in one WhatsApp message to confirm live stock, courier charge, dispatch day & payment method.",
              },
              {
                num: "03",
                icon: Truck,
                title: lang === "ml" ? "ഓക്സിജൻ പാക്കിംഗ് & കൊറിയർ" : "Oxygen-packed dispatch",
                body:
                  lang === "ml"
                    ? "നൂലുവള്ളിയിലെ ഫാമിൽ നിന്ന് ഇന്ത്യയിലുടനീളം കൊറിയർ സൗകര്യമുണ്ട്."
                    : "Live fish are packed with oxygen for Kerala and All-India courier. Ask for arrival (DOA) terms before payment.",
              },
            ].map(({ num, icon: Icon, title, body }) => (
              <div
                key={num}
                className="mfh-tile-lift group flex flex-col rounded-[16px] border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-6"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[12px] font-semibold tracking-wider text-[var(--accent-green-text)]">
                    {num}
                  </span>
                  <div className="mfh-tile-icon flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-muted)] group-hover:text-[var(--accent-green-text)]">
                    <Icon className="h-4.5 w-4.5" />
                  </div>
                </div>
                <h3 className="mt-5 font-[family-name:var(--font-heading)] text-xl font-bold leading-tight">
                  {title}
                </h3>
                <p className="mt-2 text-[14px] leading-relaxed text-[var(--text-muted)]">
                  {body}
                </p>
              </div>
            ))}
          </div>

          {/* Concise farm origin & policy pointer */}
          <div className="mt-6 grid grid-cols-1 items-center gap-5 rounded-[18px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 sm:p-6 lg:grid-cols-12">
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[12px] border border-[var(--border-subtle)] lg:col-span-3">
              <Image
                src={FARM_DATA.farmStory.primaryImage.src}
                alt={FARM_DATA.farmStory.primaryImage.alt[lang]}
                fill
                sizes="(max-width: 1023px) 90vw, 24vw"
                className="object-cover"
              />
            </div>
            <div className="lg:col-span-6">
              <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-[var(--accent-green-text)]">
                {lang === "ml" ? "കുടുംബ സംരംഭം · തൃശ്ശൂർ" : "Family-run farm · Nooluvally, Thrissur"}
              </p>
              <p className="mt-1.5 text-[14px] leading-relaxed text-[var(--text-secondary)]">
                {FARM_DATA.farmStory.paragraphs[1][lang]}
              </p>
            </div>
            <div className="flex flex-wrap gap-2 lg:col-span-3 lg:justify-end">
              <Link
                href="/about"
                className="mfh-glass-pill inline-flex h-9.5 items-center gap-1.5 rounded-full px-4 text-[12.5px] font-medium text-[var(--text-primary)]"
              >
                <span>{lang === "ml" ? "ഡെലിവറി & പോളിസി" : "Delivery & policies"}</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <a
                href={FARM_DATA.business.originPostUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mfh-glass-pill inline-flex h-9.5 items-center gap-1 rounded-full px-3.5 text-[12px] font-medium text-[var(--text-muted)] hover:text-[var(--text-primary)]"
              >
                <span>{lang === "ml" ? "ഉത്ഭവ കുറിപ്പ്" : "Origin post"}</span>
                <ArrowUpRight className="mfh-icon-arrow h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </RevealBlock>
      </section>

      {/* ── 07 · Real Farm Gallery Preview ── */}
      <section
        id="sec-gallery"
        className="scroll-mt-24 border-t border-[var(--border-subtle)] bg-[var(--bg-surface)] py-16 sm:py-20"
      >
        <RevealBlock className="mfh-container">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="mfh-eyebrow">
                <span className="mr-2 inline-block h-1.5 w-1.5 rounded-full bg-[var(--accent-primary)] align-middle" />
                07 · {lang === "ml" ? "ഫോട്ടോ ഗാലറി" : "From the farm"}
              </p>
              <h2 className="mt-2.5 font-[family-name:var(--font-heading)] text-[clamp(1.75rem,3.4vw,2.75rem)] font-bold leading-[1.08] tracking-[-0.025em]">
                {lang === "ml" ? "യഥാർത്ഥ ഫാം ചിത്രങ്ങൾ" : "Real snapshots, no photo filters"}
              </h2>
            </div>

            <Link
              href="/gallery"
              className="mfh-btn-outline inline-flex h-10.5 w-fit shrink-0 items-center gap-1.5 rounded-full px-4.5 text-[13.5px] font-medium"
            >
              <span>{lang === "ml" ? `മുഴുവൻ ഗാലറി (${photoCount})` : `Open full gallery (${photoCount})`}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {FARM_DATA.galleryPreview.map((shot) => (
              <Link
                key={shot.id}
                href="/gallery"
                className="mfh-tile-lift group relative aspect-square overflow-hidden rounded-[14px] border border-[var(--border-subtle)] bg-black"
              >
                <Image
                  src={shot.src}
                  alt={shot.alt[lang]}
                  fill
                  sizes="(max-width: 639px) 46vw, (max-width: 1023px) 31vw, 16vw"
                  className="mfh-card-media object-cover"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/82 via-transparent to-transparent"
                />
                <span className="mfh-card-title absolute inset-x-2.5 bottom-2 truncate text-[12px] font-medium text-[#efefe9]">
                  {shot.label[lang]}
                </span>
              </Link>
            ))}
          </div>
        </RevealBlock>
      </section>

      {/* ── 08 · Verified Official YouTube Guides ── */}
      <section
        id="sec-guides"
        className="scroll-mt-24 border-t border-[var(--border-subtle)] py-16 sm:py-22"
      >
        <RevealBlock className="mfh-container">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="mfh-eyebrow">
                <span className="mr-2 inline-block h-1.5 w-1.5 rounded-full bg-[var(--accent-primary)] align-middle" />
                08 · {lang === "ml" ? "വീഡിയോ ഗൈഡുകൾ" : "Guides & reels"}
              </p>
              <h2 className="mt-2.5 font-[family-name:var(--font-heading)] text-[clamp(1.75rem,3.6vw,3rem)] font-bold leading-[1.08] tracking-[-0.025em]">
                {lang === "ml" ? "ഫാമിൽ നിന്നുള്ള പഠന വീഡിയോകൾ" : "Inside our tanks & guides"}
              </h2>
            </div>

            <a
              href={FARM_DATA.business.youtubeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mfh-btn-outline inline-flex h-10.5 w-fit shrink-0 items-center gap-1.5 rounded-full px-4.5 text-[13.5px] font-medium"
            >
              <span>YouTube · 729 videos</span>
              <ArrowUpRight className="mfh-icon-arrow h-4 w-4" />
            </a>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {FARM_DATA.business.youtubeGuides.map((guide) => (
              <a
                key={guide.id}
                href={guide.url}
                target="_blank"
                rel="noopener noreferrer"
                className="mfh-card-lift group overflow-hidden rounded-[16px] border border-[var(--border-subtle)] bg-[var(--bg-elevated)]"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-black">
                  <Image
                    src={guide.image}
                    alt={guide.title[lang]}
                    fill
                    sizes="(max-width: 639px) 92vw, (max-width: 1023px) 46vw, 31vw"
                    className="mfh-card-media object-cover"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-black/68 via-black/15 to-transparent"
                  />
                  <span className="mfh-card-badge absolute left-3 top-3 rounded-full border border-white/20 bg-black/82 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[#efefe9]">
                    {guide.views}
                  </span>
                  <span className="mfh-tile-icon absolute bottom-3 right-3 flex h-9 w-9 items-center justify-center rounded-full bg-[#9be15d] text-[#091107] shadow-[0_6px_16px_-4px_rgba(155,225,93,0.45)]">
                    <Play className="ml-0.5 h-4 w-4 fill-current" />
                  </span>
                </div>

                <div className="relative z-[3] p-4">
                  <p className="font-mono text-[10.5px] uppercase tracking-wider text-[var(--text-muted)]">
                    {guide.tag}
                  </p>
                  <h3 className="mfh-card-title mt-1 font-[family-name:var(--font-heading)] text-[17px] font-bold leading-snug text-[var(--text-primary)]">
                    {guide.title[lang]}
                  </h3>
                </div>
              </a>
            ))}
          </div>
        </RevealBlock>
      </section>

      {/* ── 09 · Verified Ratings & Community ── */}
      <section
        id="sec-community"
        className="scroll-mt-24 border-t border-[var(--border-subtle)] bg-[var(--bg-surface)] py-16 sm:py-20"
      >
        <RevealBlock className="mfh-container">
          <p className="mfh-eyebrow">
            <span className="mr-2 inline-block h-1.5 w-1.5 rounded-full bg-[var(--accent-primary)] align-middle" />
            09 · {lang === "ml" ? "വിശ്വാസ്യത" : "Community & ratings"}
          </p>
          <h2 className="mt-2.5 font-[family-name:var(--font-heading)] text-[clamp(1.65rem,3.2vw,2.65rem)] font-bold leading-[1.1] tracking-[-0.025em]">
            {lang === "ml" ? "ഇന്ത്യയിലുടനീളമുള്ള കസ്റ്റമർ പിന്തുണ" : "Verified ratings & following"}
          </h2>

          <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
            {FARM_DATA.business.verifiedStats.map((stat) => (
              <a
                key={stat.id}
                href={stat.url}
                target="_blank"
                rel="noopener noreferrer"
                className="mfh-tile-lift group flex flex-col justify-between rounded-[16px] border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-5"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[10.5px] uppercase tracking-wider text-[var(--text-muted)]">
                    {stat.platform}
                  </span>
                  <ArrowUpRight className="mfh-icon-arrow h-3.5 w-3.5 shrink-0 text-[var(--text-muted)] group-hover:text-[var(--accent-green-text)]" />
                </div>
                <p className="mt-4 font-[family-name:var(--font-heading)] text-[clamp(1.6rem,3vw,2.35rem)] font-bold tabular-nums leading-none text-[var(--text-primary)]">
                  {stat.value}
                </p>
                <p className="mt-2 text-[12.5px] text-[var(--text-muted)]">
                  {stat.meta}
                </p>
              </a>
            ))}
          </div>
        </RevealBlock>
      </section>

      {/* ── 10 · Order, Quick Enquiry & Visit (zero-void balanced 2-col layout) ── */}
      <section
        id="sec-contact"
        className="scroll-mt-24 border-t border-[var(--border-subtle)] py-16 sm:py-22"
      >
        <div className="mfh-container">
          <p className="mfh-eyebrow">
            <span className="mr-2 inline-block h-1.5 w-1.5 rounded-full bg-[var(--accent-primary)] align-middle" />
            10 · {lang === "ml" ? "ബന്ധപ്പെടുക" : "Order & visit"}
          </p>
          <h2 className="mt-2.5 font-[family-name:var(--font-heading)] text-[clamp(1.75rem,3.6vw,3rem)] font-bold leading-[1.08] tracking-[-0.025em]">
            {lang === "ml" ? "ഫാമുമായി നേരിട്ട് സംസാരിക്കൂ" : "Connect with Midhula Farm Hut"}
          </h2>

          <div className="mt-8 grid grid-cols-1 items-stretch gap-5 lg:grid-cols-12">
            {/* Left: Contact details (separate tel: & WhatsApp) + social pills + 6 real IG snapshots */}
            <div className="flex flex-col justify-between gap-6 rounded-[18px] border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-6 sm:p-7 lg:col-span-5">
              <div className="space-y-4">
                <div>
                  <p className="font-mono text-[10.5px] uppercase tracking-wider text-[var(--text-muted)]">
                    {FARM_DATA.visitSection.addressLabel[lang]}
                  </p>
                  <address className="mt-1.5 not-italic text-[15px] leading-relaxed text-[var(--text-primary)]">
                    {addressLines.map((line) => (
                      <span key={line} className="block">{line}</span>
                    ))}
                  </address>
                </div>

                <div>
                  <p className="font-mono text-[10.5px] uppercase tracking-wider text-[var(--text-muted)]">
                    {lang === "ml" ? "നേരിട്ട് വിളിക്കൂ" : "Call directly"}
                  </p>
                  <div className="mt-1.5 flex flex-wrap gap-x-4 gap-y-1.5 text-[14.5px] font-medium tabular-nums">
                    <a
                      href={`tel:+${FARM_DATA.business.whatsappNumber}`}
                      className="inline-flex items-center gap-1.5 hover:text-[var(--accent-green-text)]"
                    >
                      <Phone className="h-3.5 w-3.5 text-[var(--accent-green-text)]" />
                      {FARM_DATA.business.whatsappDisplay}
                    </a>
                    <a
                      href="tel:+918606428768"
                      className="inline-flex items-center gap-1.5 text-[var(--text-secondary)] hover:text-[var(--accent-green-text)]"
                    >
                      <Phone className="h-3.5 w-3.5 text-[var(--text-muted)]" />
                      {FARM_DATA.business.secondaryPhone}
                    </a>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 pt-1">
                  <a
                    href={waHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mfh-pill-primary inline-flex h-9.5 items-center gap-1.5 rounded-full px-4 text-[12.5px] font-semibold"
                  >
                    <MessageCircle className="h-3.5 w-3.5" />
                    <span>WhatsApp</span>
                  </a>
                  <a
                    href={FARM_DATA.business.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mfh-glass-pill inline-flex h-9.5 items-center gap-1.5 rounded-full px-3.5 text-[12.5px] font-medium text-[var(--text-primary)]"
                  >
                    <MapPin className="h-3.5 w-3.5 text-[var(--accent-green-text)]" />
                    <span>Maps</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                  <a
                    href={FARM_DATA.business.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mfh-glass-pill inline-flex h-9.5 items-center gap-1.5 rounded-full px-3.5 text-[12.5px] font-medium text-[var(--text-primary)]"
                  >
                    <Instagram className="h-3.5 w-3.5" />
                    <span>IG</span>
                  </a>
                  <a
                    href={FARM_DATA.business.youtubeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mfh-glass-pill inline-flex h-9.5 items-center gap-1.5 rounded-full px-3.5 text-[12.5px] font-medium text-[var(--text-primary)]"
                  >
                    <Play className="h-3.5 w-3.5" />
                    <span>YT</span>
                  </a>
                </div>
              </div>

              {/* Real 6-photo Instagram archive strip */}
              <div className="border-t border-[var(--border-subtle)] pt-4">
                <div className="mb-2.5 flex items-center justify-between text-[12px]">
                  <span className="font-mono uppercase tracking-wider text-[var(--text-muted)]">
                    {FARM_DATA.business.instagramHandle}
                  </span>
                  <a
                    href={FARM_DATA.business.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-[var(--accent-green-text)] hover:underline underline-offset-4"
                  >
                    Follow ↗
                  </a>
                </div>
                <div className="grid grid-cols-6 gap-1.5">
                  {FARM_DATA.instagramSection.posts.map((post) => (
                    <a
                      key={post.id}
                      href={post.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={post.caption[lang]}
                      className="group relative aspect-square overflow-hidden rounded-[8px] border border-[var(--border-subtle)]"
                    >
                      <Image
                        src={post.image}
                        alt={post.alt[lang]}
                        fill
                        sizes="90px"
                        className="object-cover transition-transform duration-300 group-hover:scale-110"
                      />
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Right: Matte WhatsApp quick enquiry builder */}
            <div className="rounded-[18px] border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-6 sm:p-7 lg:col-span-7">
              <LeadQuoteWidget />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
