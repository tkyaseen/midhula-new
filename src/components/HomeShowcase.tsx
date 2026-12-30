"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import {
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Images,
  LayoutGrid,
  MessageCircle,
  Sparkles,
  Waves,
} from "lucide-react";
import { InstagramGlyph as Instagram } from "./BrandGlyphs";
import {
  FARM_DATA,
  type CategoryId,
  buildWhatsAppUrl,
} from "@/data/farmData";
import { ProductCard } from "./ProductCard";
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

const MARQUEE_WORDS = [
  "Guppies",
  "Swordtails",
  "Platies",
  "Bettas",
  "Veiltail zebras",
  "Cichlids",
  "Crayfish",
  "Aquatic plants",
  "Live moina",
  "Nooluvally, Thrissur",
  "Courier across India",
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

  const featuredItems = FEATURED_IDS.map((id) =>
    FARM_DATA.allItems.find((item) => item.id === id)
  ).filter((x): x is NonNullable<typeof x> => Boolean(x));

  const scrollCarousel = (dir: -1 | 1) => {
    const el = carouselRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * Math.min(el.clientWidth * 0.78, 580), behavior: "smooth" });
  };

  const waHref = buildWhatsAppUrl(FARM_DATA.hero.defaultWhatsappMessage);
  const catalogHref = buildWhatsAppUrl(FARM_DATA.hero.catalogWhatsappMessage);

  return (
    <div>
      {/* 1. Cinema Hero (compact, punchy, seamless black betta video) */}
      <section className="relative overflow-hidden bg-black text-[#f2f0f1]">
        <div
          aria-hidden="true"
          className="mfh-carbon-grid-dark pointer-events-none absolute inset-x-0 bottom-0 h-24 opacity-60"
        />
        <div className="mfh-container relative flex min-h-[72svh] flex-col justify-end lg:min-h-[clamp(520px,68svh,760px)] lg:flex-row lg:items-center lg:justify-between">
          <div className="relative -mx-[clamp(0.875rem,2.5vw,3.25rem)] h-[38svh] w-[calc(100%+2*clamp(0.875rem,2.5vw,3.25rem))] shrink-0 sm:h-[42svh] lg:pointer-events-none lg:absolute lg:inset-y-0 lg:right-0 lg:mx-0 lg:h-full lg:w-[64%]">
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
              className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_top,#000000_0%,rgba(0,0,0,0.22)_34%,transparent_70%)] lg:bg-[linear-gradient(to_right,#000000_0%,rgba(0,0,0,0.45)_22%,transparent_54%)]"
            />
          </div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex flex-1 flex-col justify-end pb-9 pt-2 lg:max-w-[min(46vw,640px)] lg:flex-none lg:py-16"
          >
            <div
              aria-hidden="true"
              className="mb-4 flex h-[3.5px] w-24 overflow-hidden rounded-full"
            >
              <span className="h-full w-12 bg-[#e11d9c]" />
              <span className="h-full w-7 bg-[#0f8f11]" />
              <span className="h-full w-5 bg-[#3b4ff5]" />
            </div>

            <h1
              className={`font-[family-name:var(--font-heading)] text-[clamp(2rem,4.7vw,4.5rem)] font-bold tracking-[-0.02em] text-[#f2f0f1] ${
                lang === "ml" ? "leading-[1.2]" : "leading-[1.06]"
              }`}
            >
              {FARM_DATA.hero.headline[lang]}
            </h1>

            <p className="mt-3 text-[clamp(1.02rem,1.3vw,1.25rem)] font-medium text-[#e4e1e2]">
              {FARM_DATA.business.tagline[lang]}
            </p>

            <p className="mt-2 max-w-[44ch] text-[14.5px] leading-relaxed text-[#bdbbbb] sm:text-[15.5px]">
              {FARM_DATA.hero.subline[lang]}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="mfh-btn inline-flex min-h-11 items-center gap-2 rounded-[9px] bg-[#0b7a0e] px-5 py-2.5 text-[14.5px] font-bold text-white hover:bg-[#0e9612]"
              >
                <MessageCircle className="h-4.5 w-4.5" />
                <span>{FARM_DATA.hero.primaryCta[lang]}</span>
              </a>
              <Link
                href="/catalogue"
                className="mfh-btn inline-flex min-h-11 items-center gap-1.5 rounded-[9px] border border-white/25 bg-white/8 px-4 py-2.5 text-[14.5px] font-semibold text-[#f2f0f1] hover:border-[#e11d9c] hover:bg-white/14"
              >
                <LayoutGrid className="h-4 w-4 text-[#f77bcc]" />
                <span>
                  {lang === "ml" ? "കാറ്റലോഗ് (142)" : "Browse catalogue (142)"}
                </span>
              </Link>
            </div>
          </motion.div>
        </div>
        <div aria-hidden="true" className="flex h-[2px] w-full">
          <span className="h-full w-1/3 bg-[#ab1076]" />
          <span className="h-full w-1/3 bg-[#0f8f11]" />
          <span className="h-full w-1/3 bg-[#111e9a]" />
        </div>
      </section>

      {/* 2. Flipkart-style Category Thumbnail Quick Rail */}
      <section className="border-b border-[var(--border-subtle)] bg-[var(--bg-elevated)] py-4 sm:py-5">
        <div className="mfh-container">
          <div className="no-scrollbar flex gap-3 overflow-x-auto pb-1 sm:gap-5 lg:justify-between">
            {CATEGORY_STRIP.map((entry) => {
              const cat = FARM_DATA.categories.find((c) => c.id === entry.id);
              if (!cat) return null;
              return (
                <Link
                  key={cat.id}
                  href={`/catalogue?cat=${cat.id}`}
                  className="group flex w-[74px] shrink-0 flex-col items-center gap-1.5 text-center sm:w-[86px]"
                >
                  <div className="relative h-14 w-14 overflow-hidden rounded-[14px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] transition-all duration-200 group-hover:-translate-y-0.5 group-hover:border-[var(--accent-magenta-bright)] group-hover:shadow-md sm:h-16 sm:w-16">
                    {entry.image ? (
                      <Image
                        src={entry.image}
                        alt={cat.label[lang]}
                        fill
                        sizes="64px"
                        className="object-cover transition-transform duration-300 group-hover:scale-110"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center text-[var(--accent-magenta-text)]">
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

      {/* 3. Smooth Infinite Marquee Ticker */}
      <div
        aria-hidden="true"
        className="mfh-marquee overflow-hidden border-b border-[var(--border-subtle)] bg-[var(--bg-surface)] py-2.5 text-[12px] font-semibold tracking-wide text-[var(--text-muted)]"
      >
        <div className="mfh-marquee-track gap-8 pr-8">
          {[...MARQUEE_WORDS, ...MARQUEE_WORDS].map((word, idx) => (
            <span key={`${word}-${idx}`} className="inline-flex items-center gap-3 whitespace-nowrap">
              <span
                className={`h-1.5 w-1.5 rounded-full ${
                  idx % 3 === 0
                    ? "bg-[#e11d9c]"
                    : idx % 3 === 1
                    ? "bg-[#0f8f11]"
                    : "bg-[#3b4ff5]"
                }`}
              />
              {word}
            </span>
          ))}
        </div>
      </div>

      {/* 4. Featured Horizontal Shelf (Flipkart/Smooothy-style smooth slider + Cart buttons!) */}
      <section className="mfh-carbon-grid py-12 sm:py-16">
        <div className="mfh-container">
          <div className="mb-5 flex items-end justify-between gap-4">
            <div>
              <h2 className="font-[family-name:var(--font-heading)] text-[clamp(1.5rem,2.9vw,2.35rem)] font-bold leading-tight text-[var(--text-primary)]">
                {lang === "ml" ? "ഫാമിലെ പ്രധാന ഇനങ്ങൾ" : "Farm jar favourites"}
              </h2>
              <p className="mt-1 text-[13.5px] text-[var(--text-muted)] sm:text-[14.5px]">
                {lang === "ml"
                  ? "കാർട്ടിലേക്ക് ചേർത്ത് എല്ലാം ഒന്നിച്ച് വാട്സാപ്പിൽ ഓർഡർ ചെയ്യൂ."
                  : "Add varieties to your cart and order them all together in one WhatsApp message."}
              </p>
            </div>

            <div className="flex shrink-0 items-center gap-2">
              <button
                type="button"
                onClick={() => scrollCarousel(-1)}
                aria-label="Scroll left"
                className="mfh-btn hidden h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)] text-[var(--text-primary)] hover:border-[var(--accent-magenta-bright)] sm:inline-flex"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollCarousel(1)}
                aria-label="Scroll right"
                className="mfh-btn hidden h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)] text-[var(--text-primary)] hover:border-[var(--accent-magenta-bright)] sm:inline-flex"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
              <Link
                href="/catalogue"
                className="inline-flex items-center gap-1 text-[13.5px] font-bold text-[var(--accent-magenta-text)] hover:underline underline-offset-4"
              >
                <span>{lang === "ml" ? "എല്ലാം കാണൂ" : "See all 142"}</span>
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
                className="w-[62vw] max-w-[265px] shrink-0 snap-start sm:w-[245px] lg:w-[258px]"
              >
                <ProductCard item={item} compact />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Official WhatsApp Vendor Catalogue Banner (animated triad border + perforated carbon!) */}
      <section className="py-4 sm:py-8">
        <div className="mfh-container">
          <div className="mfh-triad-border rounded-[16px] p-[1.5px] shadow-[var(--shadow-card)]">
            <div className="mfh-carbon-grid-dark overflow-hidden rounded-[14.5px] bg-[#141315] p-5 text-[#f2f0f1] sm:p-8 lg:p-10">
              <a
                href={catalogHref}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between"
              >
                <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center">
                  <Image
                    src={FARM_DATA.business.logoPath}
                    alt="Midhula Farm Hut official WhatsApp Business logo"
                    width={64}
                    height={64}
                    className="h-14 w-14 shrink-0 rounded-full ring-2 ring-white/20 transition-transform duration-300 group-hover:scale-105 sm:h-16 sm:w-16"
                  />
                  <div>
                    <p className="text-xs font-bold text-[#65e369]">
                      {FARM_DATA.vendorCatalog.cardLabel[lang]}
                    </p>
                    <h2 className="mt-1 font-[family-name:var(--font-heading)] text-[clamp(1.4rem,2.5vw,2.2rem)] font-bold leading-tight">
                      {FARM_DATA.vendorCatalog.heading[lang]}
                    </h2>
                    <p className="mt-1 max-w-[58ch] text-[13.5px] text-[#c7c5c7] sm:text-[14.5px]">
                      {FARM_DATA.vendorCatalog.subline[lang]}
                    </p>
                  </div>
                </div>

                <span className="mfh-btn inline-flex min-h-12 w-full shrink-0 items-center justify-center gap-2 rounded-[9px] bg-[#0b7a0e] px-5 py-3 text-[14.5px] font-bold text-white group-hover:bg-[#0e9612] sm:w-auto">
                  <MessageCircle className="h-5 w-5" />
                  <span>{FARM_DATA.vendorCatalog.cta[lang]}</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Explore Midhula — 3 Dedicated Page Gateways */}
      <section className="py-12 sm:py-16">
        <div className="mfh-container">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3 lg:gap-5">
            {[
              {
                href: "/catalogue",
                icon: LayoutGrid,
                title: lang === "ml" ? "മുഴുവൻ കാറ്റലോഗും വിലയും" : "Full catalogue & prices",
                body:
                  lang === "ml"
                    ? "142 ഇനങ്ങൾ, മലയാളം/ഇംഗ്ലീഷ് സെർച്ച്, കാർട്ട്."
                    : "Search all 142 items by colour, name, price or Malayalam keywords.",
                image: "/images/catalog/dark-knight-red-dragon-curly-dorsal.webp",
                accent: "from-[#ab1076]/85",
              },
              {
                href: "/gallery",
                icon: Images,
                title: lang === "ml" ? "ഫാം ഫോട്ടോ ഗാലറി" : "Farm photo gallery",
                body:
                  lang === "ml"
                    ? "71 യഥാർത്ഥ ചിത്രങ്ങളും ലൈറ്റ്ബോക്സും."
                    : "71 clean real Midhula photos from jars, wet palms, tubs & nets.",
                image: "/images/catalog/jet-black.webp",
                accent: "from-[#0b6e0d]/85",
              },
              {
                href: "/journey",
                icon: Waves,
                title: lang === "ml" ? "കുളത്തിൽ നിന്ന് ടാങ്കിലേക്ക്" : "Pond to tank journey",
                body:
                  lang === "ml"
                    ? "സ്ക്രോൾ ചെയ്ത് കാണാവുന്ന 4 യഥാർത്ഥ ഘട്ടങ്ങൾ."
                    : "Scroll through the 4 photographed stages at Nooluvally.",
                image: "/images/catalog/yello-tuxedo-new.webp",
                accent: "from-[#111e9a]/85",
              },
            ].map(({ href, icon: Icon, title, body, image, accent }) => (
              <Link
                key={href}
                href={href}
                className="group relative flex min-h-[210px] flex-col justify-end overflow-hidden rounded-[14px] border border-[var(--border-subtle)] bg-[#141315] p-5 text-[#f2f0f1] transition-all hover:-translate-y-0.5 hover:border-[var(--border-strong)] hover:shadow-[var(--shadow-card)] sm:min-h-[240px] sm:p-6"
              >
                <Image
                  src={image}
                  alt={title}
                  fill
                  sizes="(max-width: 767px) 94vw, 32vw"
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className={`absolute inset-0 bg-gradient-to-t ${accent} via-black/55 to-black/15`}
                />
                <div className="relative z-10">
                  <Icon className="mb-2 h-5 w-5 text-white/90" />
                  <h3 className="font-[family-name:var(--font-heading)] text-xl font-bold leading-tight">
                    {title}
                  </h3>
                  <p className="mt-1 text-[13px] text-white/85">{body}</p>
                  <span className="mt-3 inline-flex items-center gap-1 text-[13px] font-bold">
                    {lang === "ml" ? "തുറക്കൂ" : "Open page"}
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Compact Instagram Strip + Family Story Teaser */}
      <section className="border-t border-[var(--border-subtle)] bg-[var(--bg-surface)] py-12 sm:py-14">
        <div className="mfh-container">
          <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2 className="font-[family-name:var(--font-heading)] text-[clamp(1.4rem,2.6vw,2.1rem)] font-bold text-[var(--text-primary)]">
                {FARM_DATA.instagramSection.heading[lang]}
              </h2>
              <p className="mt-1 text-[13.5px] text-[var(--text-muted)]">
                {FARM_DATA.business.instagramHandle} ·{" "}
                <Link
                  href="/about"
                  className="font-semibold text-[var(--accent-magenta-text)] underline underline-offset-4"
                >
                  {lang === "ml" ? "ഫാമിന്റെ കഥ വായിക്കൂ" : "Read our family story"}
                </Link>
              </p>
            </div>

            <a
              href={FARM_DATA.business.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[var(--text-primary)] hover:text-[var(--accent-magenta-text)]"
            >
              <Instagram className="h-4 w-4" />
              <span>{lang === "ml" ? "ഇൻസ്റ്റാഗ്രാം തുറക്കൂ" : "Follow on Instagram"}</span>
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
                className="mfh-img-bg group relative aspect-square overflow-hidden rounded-[8px] border border-[var(--border-subtle)] hover:border-[var(--accent-magenta-bright)]"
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
