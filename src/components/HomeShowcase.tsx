"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { motion } from "motion/react";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Images,
  MapPin,
  MessageCircle,
  Play,
  Sparkles,
  Tag,
  Truck,
} from "lucide-react";
import {
  FARM_DATA,
  type CategoryId,
  buildWhatsAppUrl,
} from "@/data/farmData";
import { matchesPriceBand } from "@/lib/cartUtils";
import {
  FishBagIcon,
  InstagramGlyph as Instagram,
  PondRippleIcon,
} from "./BrandGlyphs";
import { LeadQuoteWidget } from "./LeadQuoteWidget";
import { ProductCard } from "./ProductCard";
import { SpotlightCard } from "./SpotlightCard";
import { useStore } from "./StoreProvider";

const CATEGORY_STRIP: {
  id: CategoryId;
  image?: string;
}[] = [
  { id: "guppies", image: "/images/catalog/afr.webp" },
  { id: "swordtails", image: "/images/catalog/pineapple-short-body-layertail-swordtail.webp" },
  { id: "platies", image: "/images/catalog/midnight-platy.webp" },
  { id: "betta", image: "/images/catalog/beeta.webp" },
  { id: "zebra", image: "/images/catalog/parrot-green-vailtail-zebra.webp" },
  { id: "cichlids-angel", image: "/images/catalog/green-terror.webp" },
  { id: "shrimp-crayfish", image: "/images/catalog/pink-cray-fish.webp" },
  { id: "plants", image: "/images/catalog/hygrophilla.webp" },
  { id: "food-nets", image: "/images/catalog/flakes-food.webp" },
  { id: "fry-edible" },
];

const FEATURED_IDS = [
  "afr",
  "metal-red",
  "violet-king-cobra",
  "purple-berry-dragon",
  "chilli-mosaic-dumbo",
  "green-terror",
  "fancy-betta",
  "pineapple-short-body-lyretail",
  "valentine-pink-crayfish",
  "golden-yellow-tuxedo",
];

const HERO_QUICK_CHIPS = [
  { href: "/catalogue?band=under100", en: "₹100 & under", ml: "₹100 വരെ" },
  { href: "/catalogue?cat=guppies", en: "Guppies", ml: "ഗപ്പികൾ" },
  { href: "/catalogue?cat=swordtails", en: "Swordtails", ml: "സോഡ്‌ടെയിൽ" },
  { href: "/catalogue?cat=betta", en: "Bettas", ml: "ബെറ്റ" },
  { href: "/catalogue?cat=plants", en: "Plants", ml: "ജലസസ്യങ്ങൾ" },
  { href: "/catalogue?catalog=1", en: "Vendor catalogue", ml: "വെണ്ടർ കാറ്റലോഗ്" },
] as const;

const STARTER_PREVIEW = [
  { name: "Wild blue zebra", price: "₹10 / piece" },
  { name: "Red top platy", price: "₹50 / pair" },
  { name: "Red swordtail", price: "₹60 / pair" },
  { name: "Guppy grass", price: "₹50 / pack" },
];

const VENDOR_MOSAIC = [
  { src: "/images/catalog/afr.webp", alt: "AFR guppy pair" },
  { src: "/images/catalog/metal-red.webp", alt: "Metal red guppy" },
  { src: "/images/catalog/vilot-king-kobra.webp", alt: "Violet king cobra guppy" },
  { src: "/images/catalog/beeta.webp", alt: "Blue fancy betta" },
];

const HOME_OFFERINGS = [
  { en: "Ornamental pairs", ml: "അലങ്കാര മത്സ്യങ്ങൾ" },
  { en: "Water plants & moss", ml: "ജലസസ്യങ്ങൾ" },
  { en: "Live moina & flakes", ml: "മൊയ്ന & തീറ്റ" },
  { en: "Fry & edible fish", ml: "കുഞ്ഞുങ്ങൾ & ഭക്ഷ്യമത്സ്യം" },
];

const HERO_BUBBLES = [
  { left: "48%", size: 7, dur: 11, delay: 0 },
  { left: "58%", size: 11, dur: 14, delay: 2.5 },
  { left: "68%", size: 6, dur: 10, delay: 5 },
  { left: "77%", size: 13, dur: 16, delay: 1.2 },
  { left: "86%", size: 8, dur: 12, delay: 3.8 },
  { left: "93%", size: 6, dur: 13, delay: 6.1 },
];

export function HomeShowcase() {
  const { lang } = useStore();
  const [reducedMotion, setReducedMotion] = useState(false);
  const carouselRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const { featuredItems, counts } = useMemo(() => {
    const featured = FEATURED_IDS.map((id) =>
      FARM_DATA.allItems.find((item) => item.id === id)
    ).filter((x): x is NonNullable<typeof x> => Boolean(x));

    const under100 = FARM_DATA.allItems.filter((i) =>
      matchesPriceBand(i.price, "under100")
    ).length;
    const mid = FARM_DATA.allItems.filter((i) =>
      matchesPriceBand(i.price, "101-250")
    ).length;
    const premium = FARM_DATA.allItems.filter((i) =>
      matchesPriceBand(i.price, "over250")
    ).length;
    const photos = FARM_DATA.allItems.filter((i) => Boolean(i.image)).length;
    const guppies = FARM_DATA.allItems.filter((i) => i.category === "guppies").length;

    return {
      featuredItems: featured,
      counts: {
        total: FARM_DATA.allItems.length,
        under100,
        mid,
        premium,
        photos,
        guppies,
      },
    };
  }, []);

  const scrollCarousel = (dir: -1 | 1) => {
    const el = carouselRef.current;
    if (!el) return;
    el.scrollBy({
      left: dir * Math.min(el.clientWidth * 0.8, 600),
      behavior: "smooth",
    });
  };

  const waHref = buildWhatsAppUrl(FARM_DATA.hero.defaultWhatsappMessage);
  const catalogHref = buildWhatsAppUrl(FARM_DATA.hero.catalogWhatsappMessage);
  const addressShort =
    lang === "ml"
      ? "നൂലുവള്ളി, ചെമ്പൂച്ചിറ, തൃശ്ശൂർ 680684"
      : "Nooluvally, Chembuchira, Thrissur 680684";

  return (
    <div>
      {/* 1. Cinema Aquarium Hero — seamless betta + rising O2 bubbles + quick pills */}
      <section className="relative overflow-hidden bg-black text-[#f5f3f6]">
        {/* Ambient low-opacity triad & aqua pools */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-24 top-8 h-72 w-72 rounded-full bg-[#ab1076]/24 blur-[110px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-4 left-1/4 h-64 w-64 rounded-full bg-[#0ea5e9]/16 blur-[110px]"
        />

        {/* Delicate rising O2 bubbles behind the betta */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          {HERO_BUBBLES.map((b, idx) => (
            <span
              key={idx}
              className="mfh-hero-bubble"
              style={{
                left: b.left,
                width: `${b.size}px`,
                height: `${b.size}px`,
                animationDuration: `${b.dur}s`,
                animationDelay: `${b.delay}s`,
              }}
            />
          ))}
        </div>

        <div className="mfh-container relative flex min-h-[70svh] flex-col justify-end lg:min-h-[clamp(540px,74svh,770px)] lg:justify-between">
          {/* Betta hero media (pure #000 blends seamlessly into ambient glow) */}
          <div className="relative -mx-[clamp(0.875rem,2.5vw,3rem)] h-[36svh] w-[calc(100%+2*clamp(0.875rem,2.5vw,3rem))] shrink-0 mix-blend-screen sm:h-[42svh] lg:pointer-events-none lg:absolute lg:inset-y-0 lg:right-0 lg:mx-0 lg:h-full lg:w-[64%]">
            {reducedMotion ? (
              <Image
                src={FARM_DATA.business.heroPosterPath}
                alt={FARM_DATA.hero.posterAlt[lang]}
                fill
                priority
                sizes="(max-width: 1023px) 100vw, 64vw"
                className="object-cover object-[66%_center]"
              />
            ) : (
              <video
                autoPlay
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
              className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_top,#000000_0%,rgba(0,0,0,0.22)_30%,transparent_66%)] lg:bg-[linear-gradient(to_right,#000000_0%,rgba(0,0,0,0.52)_18%,transparent_48%)]"
            />
          </div>

          {/* Copy + primary conversion CTAs */}
          <motion.div
            initial={{ opacity: 1, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex flex-1 flex-col justify-end pb-7 pt-2 lg:max-w-[min(48vw,650px)] lg:justify-center lg:py-16"
          >
            <div
              aria-hidden="true"
              className="mb-4 flex h-[3.5px] w-24 overflow-hidden rounded-full"
            >
              <span className="h-full w-10 bg-[#e11d9c]" />
              <span className="h-full w-7 bg-[#0ea5e9]" />
              <span className="h-full w-7 bg-[#0f8f11]" />
            </div>

            <h1
              className={`font-[family-name:var(--font-heading)] text-[clamp(2rem,4.9vw,4.6rem)] font-bold tracking-[-0.025em] text-[#f5f3f6] ${
                lang === "ml" ? "leading-[1.2]" : "leading-[1.03]"
              }`}
            >
              {lang === "ml"
                ? "തൃശ്ശൂരിൽ നിന്നുള്ള അലങ്കാര മത്സ്യങ്ങൾ"
                : "Rare freshwater fish. Direct from Thrissur."}
            </h1>

            <p className="mt-3 max-w-[46ch] text-[14.5px] leading-relaxed text-[#cfccd4] sm:text-[16px]">
              {lang === "ml"
                ? `നൂലുവള്ളിയിലെ ഫാമിൽ നിന്നുള്ള ${counts.total} ഇനങ്ങൾ. ഫിഷ് ബാഗിൽ ചേർത്ത് വാട്സാപ്പിൽ നേരിട്ട് ഓർഡർ ചെയ്യൂ.`
                : `${counts.total} ornamental, plant & feed lines starting at ₹10. Pack them into your fish bag and order all at once on WhatsApp.`}
            </p>

            {/* Primary conversion buttons */}
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="mfh-btn inline-flex min-h-11.5 items-center gap-2 rounded-[12px] bg-[#0b7a0e] px-5 py-2.5 text-[14.5px] font-bold text-white shadow-[0_12px_30px_-10px_rgba(11,122,14,0.75)] hover:bg-[#0e9612]"
              >
                <MessageCircle className="h-4.5 w-4.5 shrink-0" />
                <span>{FARM_DATA.hero.primaryCta[lang]}</span>
              </a>

              <Link
                href="/catalogue"
                className="mfh-btn mfh-glass inline-flex min-h-11.5 items-center gap-2 rounded-[12px] border border-white/22 bg-white/10 px-4.5 py-2.5 text-[14.5px] font-semibold text-[#f5f3f6] hover:border-[#56ccf2] hover:bg-white/16"
              >
                <FishBagIcon className="h-4.5 w-4.5 text-[#56ccf2]" />
                <span>
                  {lang === "ml"
                    ? `കാറ്റലോഗ് (${counts.total})`
                    : `Shop catalogue (${counts.total})`}
                </span>
              </Link>
            </div>

            {/* Frosted quick-jump pills */}
            <div className="no-scrollbar mt-5 flex gap-2 overflow-x-auto pb-1">
              {HERO_QUICK_CHIPS.map((chip) => (
                <Link
                  key={chip.href}
                  href={chip.href}
                  className="mfh-glass shrink-0 rounded-full border border-white/18 bg-white/[0.08] px-3.5 py-1.5 text-[12px] font-semibold text-[#e6e3ea] transition-all hover:border-[#56ccf2]/60 hover:bg-white/16"
                >
                  {chip[lang]}
                </Link>
              ))}
            </div>
          </motion.div>

          {/* Compact frosted fact bar (verified real facts only) */}
          <div className="relative z-10 hidden pb-7 lg:block">
            <div className="mfh-glass inline-flex flex-wrap items-center gap-x-6 gap-y-2 rounded-[16px] border border-white/16 bg-white/[0.07] px-5 py-3 text-[13px] text-[#e1dee6]">
              <span className="inline-flex items-center gap-2 font-semibold">
                <Tag className="h-4 w-4 text-[#f782cf]" />
                {lang === "ml" ? "വില തുടക്കം ₹10" : "Starting from ₹10 / piece"}
              </span>
              <span className="h-3.5 w-px bg-white/18" aria-hidden="true" />
              <span className="inline-flex items-center gap-2 font-semibold">
                <Images className="h-4 w-4 text-[#6ee672]" />
                {lang === "ml"
                  ? `${counts.photos} യഥാർത്ഥ ഫോട്ടോകൾ`
                  : `${counts.photos} real farm photos`}
              </span>
              <span className="h-3.5 w-px bg-white/18" aria-hidden="true" />
              <span className="inline-flex items-center gap-2 font-semibold">
                <Truck className="h-4 w-4 text-[#56ccf2]" />
                {lang === "ml"
                  ? "ഇന്ത്യയിലുടനീളം കൊറിയർ"
                  : "Courier across India"}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Flipkart-speed Category Quick Rail */}
      <section className="border-b border-[var(--border-subtle)] bg-[var(--bg-surface)]/80 py-4 sm:py-5">
        <div className="mfh-container">
          <div className="no-scrollbar flex gap-3 overflow-x-auto pb-1 sm:gap-5 lg:justify-between">
            {CATEGORY_STRIP.map((entry) => {
              const cat = FARM_DATA.categories.find((c) => c.id === entry.id);
              if (!cat) return null;
              return (
                <Link
                  key={cat.id}
                  href={`/catalogue?cat=${cat.id}`}
                  className="group flex w-[74px] shrink-0 flex-col items-center gap-1.5 text-center sm:w-[88px]"
                >
                  <div className="relative h-14 w-14 overflow-hidden rounded-[16px] border border-[var(--glass-border-strong)] bg-[var(--bg-elevated)] shadow-sm transition-all duration-200 group-hover:-translate-y-0.5 group-hover:border-[var(--accent-aqua-text)] group-hover:shadow-md sm:h-16 sm:w-16">
                    {entry.image ? (
                      <Image
                        src={entry.image}
                        alt={cat.label[lang]}
                        fill
                        sizes="64px"
                        className="object-cover transition-transform duration-300 group-hover:scale-110"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#0ea5e9]/20 via-transparent to-[#ab1076]/20 text-[var(--accent-aqua-text)]">
                        <Sparkles className="h-5 w-5" />
                      </div>
                    )}
                  </div>
                  <span className="line-clamp-2 text-[11px] font-semibold leading-tight text-[var(--text-secondary)] group-hover:text-[var(--text-primary)] sm:text-[12px]">
                    {cat.label[lang]}
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Signature Asymmetric Liquid-Glass Bento Grid */}
      <section className="mfh-ambient-canvas py-10 sm:py-14 lg:py-16">
        <div className="mfh-container">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2 className="font-[family-name:var(--font-heading)] text-[clamp(1.55rem,3vw,2.45rem)] font-bold leading-tight text-[var(--text-primary)]">
                {lang === "ml" ? "വേഗത്തിൽ തിരഞ്ഞെടുക്കാം" : "Explore & order faster"}
              </h2>
              <p className="mt-1 text-[13.5px] text-[var(--text-muted)] sm:text-[15px]">
                {lang === "ml"
                  ? "വില നോക്കി ഫിഷ് ബാഗിൽ ചേർക്കൂ, അല്ലെങ്കിൽ നേരിട്ട് വാട്സാപ്പിൽ ചോദിക്കൂ."
                  : "Browse verified prices, open our WhatsApp catalogue, or request a live quote."}
              </p>
            </div>
            <Link
              href="/catalogue"
              className="inline-flex items-center gap-1.5 text-[13.5px] font-bold text-[var(--accent-magenta-text)] underline-offset-4 hover:underline"
            >
              <span>
                {lang === "ml" ? `മുഴുവൻ ${counts.total} ഇനങ്ങൾ` : `All ${counts.total} varieties`}
              </span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-6 lg:grid-cols-12 lg:gap-5">
            {/* Tile A: Outdoor Guppy Spotlight (7 cols) */}
            <div className="md:col-span-6 lg:col-span-7">
              <div className="group relative flex min-h-[300px] h-full flex-col justify-end overflow-hidden rounded-[22px] border border-[var(--glass-border-strong)] bg-[#0e0d10] p-6 text-[#f5f3f6] shadow-[var(--shadow-card)] sm:min-h-[340px] sm:p-8">
                <Image
                  src="/images/catalog/afr.webp"
                  alt="AFR guppies swimming in sunlit outdoor jar beside a banana leaf in Thrissur"
                  fill
                  sizes="(max-width: 1023px) 95vw, 56vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_top,rgba(6,7,10,0.9)_0%,rgba(6,7,10,0.46)_46%,rgba(6,7,10,0.08)_100%)]"
                />
                <div className="relative z-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                  <div className="max-w-md">
                    <span className="mfh-glass inline-flex items-center rounded-full border border-white/24 bg-white/12 px-3 py-1 text-[11.5px] font-semibold text-[#f5f3f6]">
                      {lang === "ml"
                        ? `${counts.guppies} ഗപ്പി ഇനങ്ങൾ · ₹120 മുതൽ`
                        : `${counts.guppies} guppy lines · From ₹120 / pair`}
                    </span>
                    <h3 className="mt-3 font-[family-name:var(--font-heading)] text-[clamp(1.6rem,3vw,2.4rem)] font-bold leading-tight">
                      {lang === "ml"
                        ? "ഔട്ട്ഡോർ ഗപ്പി പെയറുകൾ"
                        : "Show-grade guppy pairs"}
                    </h3>
                    <p className="mt-1 text-[13.5px] text-white/85 sm:text-[14.5px]">
                      {lang === "ml"
                        ? "AFR, മെറ്റൽ റെഡ്, ഡംബോ, കോയി തുടങ്ങി തൃശ്ശൂരിൽ വളർത്തിയ ഇനങ്ങൾ."
                        : "AFR, Metal Red, Dumbo Ears, Koi Tuxedo, Dragon & Ribbon lines."}
                    </p>
                  </div>

                  <Link
                    href="/catalogue?cat=guppies"
                    className="mfh-btn inline-flex h-11 w-fit shrink-0 items-center gap-2 rounded-[12px] bg-[#ab1076] px-4.5 text-[13.5px] font-bold text-white hover:bg-[#c51287]"
                  >
                    <span>{lang === "ml" ? "ഗപ്പികൾ കാണൂ" : "Shop guppies"}</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </div>

            {/* Tile B: Official WhatsApp Vendor Catalogue Pass (5 cols) */}
            <div className="md:col-span-6 lg:col-span-5">
              <a
                href={catalogHref}
                target="_blank"
                rel="noopener noreferrer"
                className="mfh-triad-border group block h-full rounded-[23px] p-[1.5px] shadow-[var(--shadow-card)] transition-transform duration-300 hover:-translate-y-0.5"
              >
                <div className="mfh-carbon-grid-dark flex h-full flex-col justify-between gap-4 rounded-[21.5px] bg-[#101218] p-5 text-[#f5f3f6] sm:p-6">
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <Image
                          src={FARM_DATA.business.logoPath}
                          alt="Midhula Farm Hut logo"
                          width={44}
                          height={44}
                          className="h-11 w-11 shrink-0 rounded-full ring-1 ring-white/25"
                        />
                        <div>
                          <p className="text-[11.5px] font-semibold text-[#6ee672]">
                            {FARM_DATA.vendorCatalog.cardLabel[lang]}
                          </p>
                          <p className="text-[12px] text-[#b4b8c4]">
                            +91 81291 20437
                          </p>
                        </div>
                      </div>
                      <ArrowUpRight className="h-5 w-5 shrink-0 text-[#d7d5dc] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white" />
                    </div>

                    <h3 className="mt-4 font-[family-name:var(--font-heading)] text-[clamp(1.35rem,2.3vw,1.85rem)] font-bold leading-tight">
                      {FARM_DATA.vendorCatalog.heading[lang]}
                    </h3>

                    <div className="mt-4 grid grid-cols-4 gap-2">
                      {VENDOR_MOSAIC.map((shot) => (
                        <div
                          key={shot.src}
                          className="relative aspect-square overflow-hidden rounded-[10px] border border-white/15 bg-black"
                        >
                          <Image
                            src={shot.src}
                            alt={shot.alt}
                            fill
                            sizes="96px"
                            className="object-cover transition-transform duration-300 group-hover:scale-110"
                          />
                        </div>
                      ))}
                    </div>
                  </div>

                  <span className="mfh-btn inline-flex h-11.5 w-full items-center justify-center gap-2 rounded-[12px] bg-[#0b7a0e] px-4 text-[14px] font-bold text-white group-hover:bg-[#0e9612]">
                    <MessageCircle className="h-4.5 w-4.5 shrink-0" />
                    <span>{FARM_DATA.vendorCatalog.cta[lang]}</span>
                  </span>
                </div>
              </a>
            </div>

            {/* Tile C: Under ₹100 Starter Picks (4 cols) */}
            <SpotlightCard
              spotColor="rgba(15, 143, 17, 0.16)"
              className="flex flex-col justify-between gap-4 p-5 sm:p-6 md:col-span-3 lg:col-span-4"
            >
              <div className="relative z-10">
                <p className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-[var(--accent-green-text)]">
                  <Tag className="h-3.5 w-3.5" />
                  <span>{lang === "ml" ? "ബജറ്റ് തിരഞ്ഞെടുപ്പ്" : "Starter picks"}</span>
                </p>
                <h3 className="mt-1 font-[family-name:var(--font-heading)] text-2xl font-bold leading-tight text-[var(--text-primary)]">
                  {lang === "ml"
                    ? `${counts.under100} ഇനങ്ങൾ ₹100 വരെ`
                    : `${counts.under100} picks at ₹100 & under`}
                </h3>

                <ul className="mt-3.5 divide-y divide-[var(--border-subtle)] text-[13.5px]">
                  {STARTER_PREVIEW.map((row) => (
                    <li
                      key={row.name}
                      className="flex items-center justify-between gap-2 py-2"
                    >
                      <span className="truncate font-medium text-[var(--text-secondary)]">
                        {row.name}
                      </span>
                      <span className="shrink-0 font-bold tabular-nums text-[var(--text-primary)]">
                        {row.price}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <Link
                href="/catalogue?band=under100"
                className="relative z-10 inline-flex items-center gap-1.5 text-[13.5px] font-bold text-[var(--accent-green-text)] underline-offset-4 hover:underline"
              >
                <span>
                  {lang === "ml" ? "₹100 വരെയുള്ളവ കാണൂ" : "Browse ₹100 & under"}
                </span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </SpotlightCard>

            {/* Tile D: Real Photo Gallery Fan (4 cols) */}
            <SpotlightCard
              spotColor="rgba(225, 29, 156, 0.16)"
              className="md:col-span-3 lg:col-span-4"
            >
              <Link
                href="/gallery"
                className="group relative z-10 flex h-full flex-col justify-between gap-4 p-5 sm:p-6"
              >
                <div>
                  <p className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-[var(--accent-magenta-text)]">
                    <Images className="h-3.5 w-3.5" />
                    <span>{lang === "ml" ? "യഥാർത്ഥ ഫോട്ടോകൾ" : "Zero stock photos"}</span>
                  </p>
                  <h3 className="mt-1 font-[family-name:var(--font-heading)] text-2xl font-bold leading-tight text-[var(--text-primary)]">
                    {lang === "ml"
                      ? `${counts.photos} ഫാം ചിത്രങ്ങൾ`
                      : `${counts.photos} real farm shots`}
                  </h3>
                  <p className="mt-1 text-[13px] text-[var(--text-muted)]">
                    {lang === "ml"
                      ? "ജാറിലും ടബിലും പകർത്തിയ വ്യക്തമായ ഫോട്ടോകൾ."
                      : "Full lightbox from jars, wet palms & tubs."}
                  </p>
                </div>

                <div className="relative flex h-28 items-center justify-center sm:h-32">
                  {[
                    {
                      src: "/images/catalog/pink-cray-fish.webp",
                      alt: "Valentine pink crayfish",
                      cls: "-translate-x-10 -rotate-6 group-hover:-translate-x-14 group-hover:-rotate-10",
                    },
                    {
                      src: "/images/catalog/green-terror.webp",
                      alt: "Green terror cichlid",
                      cls: "translate-x-10 rotate-6 group-hover:translate-x-14 group-hover:rotate-10",
                    },
                    {
                      src: "/images/catalog/jet-black.webp",
                      alt: "Jet black guppy",
                      cls: "z-10 scale-105 group-hover:-translate-y-1.5",
                    },
                  ].map((card) => (
                    <div
                      key={card.src}
                      className={`absolute h-24 w-28 overflow-hidden rounded-[12px] border border-white/25 bg-black shadow-lg transition-transform duration-300 ease-out sm:h-28 sm:w-32 ${card.cls}`}
                    >
                      <Image
                        src={card.src}
                        alt={card.alt}
                        fill
                        sizes="128px"
                        className="object-cover"
                      />
                    </div>
                  ))}
                </div>

                <span className="inline-flex items-center gap-1.5 text-[13.5px] font-bold text-[var(--accent-magenta-text)]">
                  <span>{lang === "ml" ? "ഗാലറി തുറക്കൂ" : "Open gallery"}</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            </SpotlightCard>

            {/* Tile E: Pond to Tank Journey (4 cols) */}
            <div className="md:col-span-6 lg:col-span-4">
              <Link
                href="/journey"
                className="group relative flex min-h-[250px] h-full flex-col justify-end overflow-hidden rounded-[22px] border border-[var(--glass-border-strong)] bg-[#071522] p-5 text-[#f5f3f6] shadow-[var(--shadow-card)] sm:p-6"
              >
                <Image
                  src="/images/catalog/yello-tuxedo-new.webp"
                  alt="Yellow tuxedo guppy inside clear glass bowl surrounded by green foliage"
                  fill
                  sizes="(max-width: 1023px) 95vw, 32vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_top,rgba(3,105,161,0.88)_0%,rgba(8,14,24,0.52)_52%,transparent_100%)]"
                />
                <div className="relative z-10">
                  <p className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-[#bae6fd]">
                    <PondRippleIcon className="h-4 w-4" />
                    <span>{lang === "ml" ? "4 ഘട്ടങ്ങൾ" : "4 photographed steps"}</span>
                  </p>
                  <h3 className="mt-1 font-[family-name:var(--font-heading)] text-2xl font-bold leading-tight">
                    {lang === "ml"
                      ? "കുളത്തിൽ നിന്ന് ടാങ്കിലേക്ക്"
                      : "Pond to tank"}
                  </h3>
                  <span className="mt-3 inline-flex items-center gap-1.5 text-[13.5px] font-bold">
                    <span>{lang === "ml" ? "യാത്ര കാണൂ" : "See how we pack"}</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            </div>

            {/* Tile F: Interactive Quick Quote & PIN Courier Check (7 cols) */}
            <SpotlightCard
              spotColor="rgba(14, 165, 233, 0.16)"
              className="p-5 sm:p-7 md:col-span-6 lg:col-span-7"
            >
              <LeadQuoteWidget compact />
            </SpotlightCard>

            {/* Tile G: Direct Line & Visit Hub (5 cols — balanced, zero empty gap!) */}
            <SpotlightCard
              spotColor="rgba(171, 16, 118, 0.15)"
              className="flex flex-col justify-between gap-4 p-5 sm:p-7 md:col-span-6 lg:col-span-5"
            >
              <div className="relative z-10">
                <p className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-[var(--accent-aqua-text)]">
                  <MapPin className="h-3.5 w-3.5" />
                  <span>{lang === "ml" ? "നേരിട്ട് ബന്ധപ്പെടാം" : "Direct line & farm visit"}</span>
                </p>
                <h3 className="mt-1 font-[family-name:var(--font-heading)] text-2xl font-bold leading-tight text-[var(--text-primary)]">
                  {FARM_DATA.business.whatsappDisplay}
                </h3>
                <p className="mt-1 text-[13.5px] leading-relaxed text-[var(--text-secondary)]">
                  {addressShort}
                </p>

                <div className="mt-3.5 grid grid-cols-2 gap-1.5">
                  {HOME_OFFERINGS.map((chip) => (
                    <span
                      key={chip.en}
                      className="inline-flex items-center gap-1.5 rounded-[9px] border border-[var(--glass-border)] bg-[var(--glass-pill)] px-2.5 py-1.5 text-[11.5px] font-medium text-[var(--text-secondary)]"
                    >
                      <Check className="h-3 w-3 shrink-0 text-[var(--accent-green-text)]" />
                      <span className="truncate">{chip[lang]}</span>
                    </span>
                  ))}
                </div>
              </div>

              <div className="relative z-10 grid grid-cols-2 gap-2.5">
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mfh-btn col-span-2 inline-flex h-11 items-center justify-center gap-2 rounded-[12px] bg-[var(--accent-green-btn)] px-4 text-[14px] font-bold text-white hover:bg-[var(--accent-green-btn-hover)]"
                >
                  <MessageCircle className="h-4.5 w-4.5" />
                  <span>{FARM_DATA.visitSection.whatsappCta[lang]}</span>
                </a>
                <a
                  href={FARM_DATA.business.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mfh-glass-pill inline-flex h-10 items-center justify-center gap-1.5 rounded-[11px] px-3 text-[13px] font-semibold text-[var(--text-primary)]"
                >
                  <MapPin className="h-3.5 w-3.5 text-[var(--accent-magenta-text)]" />
                  <span>{lang === "ml" ? "മാപ്പ്" : "Maps"}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                <a
                  href={FARM_DATA.business.youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mfh-glass-pill inline-flex h-10 items-center justify-center gap-1.5 rounded-[11px] px-3 text-[13px] font-semibold text-[var(--text-primary)]"
                >
                  <Play className="h-3.5 w-3.5 text-[var(--accent-aqua-text)]" />
                  <span>YouTube</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </SpotlightCard>
          </div>
        </div>
      </section>

      {/* 4. Smooth Horizontal Featured Shelf ("Fill your fish bag") */}
      <section className="mfh-carbon-grid border-t border-[var(--border-subtle)] bg-[var(--bg-surface)]/55 py-12 sm:py-16">
        <div className="mfh-container">
          <div className="mb-5 flex items-end justify-between gap-4">
            <div>
              <h2 className="inline-flex items-center gap-2 font-[family-name:var(--font-heading)] text-[clamp(1.5rem,2.9vw,2.35rem)] font-bold leading-tight text-[var(--text-primary)]">
                <FishBagIcon className="h-6 w-6 text-[var(--accent-aqua-text)] sm:h-7 sm:w-7" />
                <span>
                  {lang === "ml" ? "നിങ്ങളുടെ ഫിഷ് ബാഗിൽ ചേർക്കൂ" : "Fill your fish bag"}
                </span>
              </h2>
              <p className="mt-1 text-[13.5px] text-[var(--text-muted)] sm:text-[14.5px]">
                {lang === "ml"
                  ? "പല ഇനങ്ങളും ഒന്നിച്ച് ബാഗിൽ ചേർത്ത് ഒരു മെസ്സേജിൽ ഓർഡർ ചെയ്യാം."
                  : "Add pairs, plants or feed packs to one oxygen-packed WhatsApp order."}
              </p>
            </div>

            <div className="flex shrink-0 items-center gap-2">
              <button
                type="button"
                onClick={() => scrollCarousel(-1)}
                aria-label="Scroll left"
                className="mfh-btn mfh-glass-pill hidden h-9.5 w-9.5 cursor-pointer items-center justify-center rounded-full text-[var(--text-primary)] sm:inline-flex"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollCarousel(1)}
                aria-label="Scroll right"
                className="mfh-btn mfh-glass-pill hidden h-9.5 w-9.5 cursor-pointer items-center justify-center rounded-full text-[var(--text-primary)] sm:inline-flex"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
              <Link
                href="/catalogue"
                className="inline-flex items-center gap-1 text-[13.5px] font-bold text-[var(--accent-magenta-text)] underline-offset-4 hover:underline"
              >
                <span>{lang === "ml" ? "എല്ലാം കാണൂ" : `All ${counts.total}`}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div
            ref={carouselRef}
            className="no-scrollbar flex snap-x snap-mandatory gap-3.5 overflow-x-auto pb-2 sm:gap-4"
          >
            {featuredItems.map((item) => (
              <div
                key={item.id}
                className="w-[66vw] max-w-[268px] shrink-0 snap-start sm:w-[248px] lg:w-[262px]"
              >
                <ProductCard item={item} compact />
              </div>
            ))}
          </div>

          {/* 3-Step Oxygen-Bag Ordering Ribbon */}
          <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-3">
            {[
              {
                icon: FishBagIcon,
                step: "01",
                title: lang === "ml" ? "ബാഗിലേക്ക് ചേർക്കൂ" : "Add to fish bag",
                body:
                  lang === "ml"
                    ? "ആവശ്യമുള്ള മത്സ്യങ്ങളും ചെടികളും തിരഞ്ഞെടുക്കൂ."
                    : "Pick multiple varieties, plants & feed together.",
              },
              {
                icon: MessageCircle,
                step: "02",
                title: lang === "ml" ? "വാട്സാപ്പിൽ അയക്കൂ" : "Send one WhatsApp list",
                body:
                  lang === "ml"
                    ? "വിലയും പിൻ കോഡും സഹിതം ഒരൊറ്റ മെസ്സേജായി എത്തും."
                    : "Confirm live stock & courier cost directly with us.",
              },
              {
                icon: Truck,
                step: "03",
                title: lang === "ml" ? "പാക്ക് ചെയ്ത് അയക്കാം" : "Packed & couriered",
                body:
                  lang === "ml"
                    ? "തൃശ്ശൂരിൽ നിന്ന് ഇന്ത്യയിലുടനീളം കൊറിയർ സൗകര്യം."
                    : "Netted from Nooluvally & shipped across India.",
              },
            ].map(({ icon: Icon, step, title, body }) => (
              <div
                key={step}
                className="mfh-glass-card flex items-start gap-3.5 rounded-[16px] px-4 py-3.5"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[12px] border border-[var(--glass-border-strong)] bg-[var(--glass-pill)] text-[var(--accent-aqua-text)]">
                  <Icon className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <p className="text-[13.5px] font-bold text-[var(--text-primary)]">
                    <span className="mr-1.5 font-mono text-[11px] text-[var(--accent-magenta-text)]">
                      {step}
                    </span>
                    {title}
                  </p>
                  <p className="mt-0.5 text-[12.5px] leading-snug text-[var(--text-muted)]">
                    {body}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Price-Band Conversion Portals */}
      <section className="py-10 sm:py-12">
        <div className="mfh-container">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 lg:gap-4">
            {[
              {
                href: "/catalogue?band=under100",
                title: lang === "ml" ? "₹100 & അതിൽ താഴെ" : "₹100 & under",
                sub:
                  lang === "ml"
                    ? `${counts.under100} തുടക്ക ഇനങ്ങൾ`
                    : `${counts.under100} starter fish, plants & packs`,
                grad: "from-[#0f8f11]/18 via-transparent to-transparent",
                accentText: "text-[var(--accent-green-text)]",
              },
              {
                href: "/catalogue?band=101-250",
                title: "₹101 – ₹250",
                sub:
                  lang === "ml"
                    ? `${counts.mid} പ്രദർശന പെയറുകൾ`
                    : `${counts.mid} guppy, swordtail & betta lines`,
                grad: "from-[#ab1076]/20 via-transparent to-transparent",
                accentText: "text-[var(--accent-magenta-text)]",
              },
              {
                href: "/catalogue?band=over250",
                title: lang === "ml" ? "₹250+" : "Collector ₹250+",
                sub:
                  lang === "ml"
                    ? `${counts.premium} അപൂർവ്വ ഇനങ്ങൾ`
                    : `${counts.premium} rare pairs, cichlids & crayfish`,
                grad: "from-[#0ea5e9]/20 via-transparent to-transparent",
                accentText: "text-[var(--accent-aqua-text)]",
              },
            ].map((band) => (
              <Link
                key={band.href}
                href={band.href}
                className={`mfh-glass-card group flex items-center justify-between gap-4 rounded-[18px] bg-gradient-to-br ${band.grad} px-5 py-4.5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--glass-border-strong)]`}
              >
                <div>
                  <h3 className={`font-[family-name:var(--font-heading)] text-xl font-bold tabular-nums ${band.accentText}`}>
                    {band.title}
                  </h3>
                  <p className="mt-0.5 text-[13px] text-[var(--text-muted)]">
                    {band.sub}
                  </p>
                </div>
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[var(--glass-border-strong)] bg-[var(--glass-pill)] text-[var(--text-primary)] transition-transform group-hover:translate-x-0.5">
                  <ArrowRight className="h-4 w-4" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Compact Instagram 6-Shot Strip */}
      <section className="border-t border-[var(--border-subtle)] bg-[var(--bg-surface)]/75 py-10 sm:py-12">
        <div className="mfh-container">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <Instagram className="h-4.5 w-4.5 text-[var(--accent-magenta-text)]" />
              <h2 className="font-[family-name:var(--font-heading)] text-[clamp(1.25rem,2.3vw,1.75rem)] font-bold text-[var(--text-primary)]">
                {FARM_DATA.business.instagramHandle}
              </h2>
            </div>

            <a
              href={FARM_DATA.business.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-[13px] font-semibold text-[var(--text-secondary)] hover:text-[var(--accent-magenta-text)]"
            >
              <span>{lang === "ml" ? "ഇൻസ്റ്റാഗ്രാം തുറക്കൂ" : "Open Instagram"}</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>

          <div className="grid grid-cols-3 gap-2 sm:gap-3 lg:grid-cols-6">
            {FARM_DATA.instagramSection.posts.map((post) => (
              <a
                key={post.id}
                href={post.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={post.caption[lang]}
                className="mfh-img-bg group relative aspect-square overflow-hidden rounded-[12px] border border-[var(--glass-border)] transition-all hover:border-[var(--accent-aqua-text)]"
              >
                <Image
                  src={post.image}
                  alt={post.alt[lang]}
                  fill
                  sizes="(max-width: 1023px) 32vw, 16vw"
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </a>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
