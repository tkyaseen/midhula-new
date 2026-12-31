"use client";

import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  ChevronLeft,
  ChevronRight,
  X,
} from "lucide-react";
import { FishBagIcon, WhatsAppGlyph as MessageCircle } from "./BrandGlyphs";
import {
  FARM_DATA,
  type CategoryId,
  buildFishWhatsAppUrl,
} from "@/data/farmData";
import { useStore } from "./StoreProvider";

const GALLERY_GROUPS: { id: string; label: { en: string; ml: string }; cats: CategoryId[] }[] = [
  { id: "all", label: { en: "All photos", ml: "എല്ലാ ചിത്രങ്ങളും" }, cats: [] },
  { id: "guppies", label: { en: "Guppies", ml: "ഗപ്പികൾ" }, cats: ["guppies"] },
  { id: "livebearers", label: { en: "Swordtails & platies", ml: "സോഡ്‌ടെയിൽ & പ്ലാറ്റി" }, cats: ["swordtails", "platies"] },
  { id: "betta-zebra", label: { en: "Bettas & zebras", ml: "ബെറ്റ & സീബ്ര" }, cats: ["betta", "zebra"] },
  { id: "cichlids", label: { en: "Cichlids & angel", ml: "സിക്ലിഡ് & എയ്ഞ്ചൽ" }, cats: ["cichlids-angel"] },
  { id: "inverts", label: { en: "Crayfish, shrimp & snail", ml: "ക്രേഫിഷ് & ചെമ്മീൻ" }, cats: ["shrimp-crayfish"] },
  { id: "plants-food", label: { en: "Plants, food & nets", ml: "ചെടികൾ, തീറ്റ & വല" }, cats: ["plants", "food-nets"] },
];

export function GalleryClient() {
  const { lang, addToCart, setCartOpen } = useStore();
  const [group, setGroup] = useState("all");
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const photoItems = useMemo(() => {
    const withPhotos = FARM_DATA.allItems.filter((item) => Boolean(item.image));
    if (group === "all") return withPhotos;
    const g = GALLERY_GROUPS.find((x) => x.id === group);
    if (!g) return withPhotos;
    return withPhotos.filter((item) => g.cats.includes(item.category));
  }, [group]);

  useEffect(() => {
    if (activeIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveIndex(null);
      if (e.key === "ArrowRight") {
        setActiveIndex((i) => (i === null ? null : (i + 1) % photoItems.length));
      }
      if (e.key === "ArrowLeft") {
        setActiveIndex((i) =>
          i === null ? null : (i - 1 + photoItems.length) % photoItems.length
        );
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activeIndex, photoItems.length]);

  const activeItem =
    activeIndex !== null ? photoItems[activeIndex] ?? null : null;

  return (
    <div className="mfh-ambient-canvas min-h-[75vh] py-10 sm:py-14">
      <div className="mfh-container">
        <h1 className="font-[family-name:var(--font-heading)] text-[clamp(1.85rem,3.8vw,3.1rem)] font-bold leading-tight text-[var(--text-primary)]">
          {lang === "ml" ? "ഫാം ഫോട്ടോ ഗാലറി" : "Farm photo gallery"}
        </h1>
        <p className="mt-2 max-w-2xl text-[15px] text-[var(--text-muted)]">
          {lang === "ml"
            ? "മിഥുല ഫാം ഹട്ടിന്റെ ഔദ്യോഗിക വാട്സാപ്പ് കാറ്റലോഗിലെ യഥാർത്ഥ ചിത്രങ്ങൾ. ഏതെങ്കിലും ചിത്രത്തിൽ ക്ലിക്ക് ചെയ്ത് വലുതായി കാണാം."
            : "Real daylight photographs from Midhula Farm Hut’s official farm archive — no photo filters, no stock fish. Tap any photo for the lightbox."}
        </p>

        {/* Filter chips */}
        <div className="no-scrollbar mt-6 flex gap-2 overflow-x-auto pb-1">
          {GALLERY_GROUPS.map((g) => {
            const selected = group === g.id;
            return (
              <button
                key={g.id}
                type="button"
                aria-pressed={selected}
                onClick={() => {
                  setGroup(g.id);
                  setActiveIndex(null);
                }}
                className={`mfh-chip shrink-0 cursor-pointer rounded-full border px-4 py-2 text-[13px] ${
                  selected
                    ? "border-[var(--accent-primary)] bg-[var(--accent-primary)] font-semibold text-[var(--accent-primary-ink)]"
                    : "border-[var(--border-subtle)] bg-[var(--bg-elevated)] font-medium text-[var(--text-secondary)]"
                }`}
              >
                {g.label[lang]}
              </button>
            );
          })}
        </div>

        {/* Fluid photo wall: 2 -> 3 -> 4 -> 5 columns with layered lift */}
        <div className="mt-7 grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-3.5 lg:grid-cols-4 2xl:grid-cols-5">
          {photoItems.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-label={`Open ${item.name}`}
              className="mfh-tile-lift mfh-img-bg group relative aspect-square cursor-pointer overflow-hidden rounded-[14px] border border-[var(--border-subtle)] text-left"
            >
              <Image
                src={item.image!}
                alt={item.alt?.[lang] ?? item.name}
                fill
                loading={idx < 8 ? "eager" : "lazy"}
                sizes="(max-width: 639px) 46vw, (max-width: 1023px) 31vw, 23vw"
                style={{ objectPosition: item.objectPosition ?? "center center" }}
                className="mfh-card-media object-cover"
              />
              <div
                style={{ transition: "opacity 220ms cubic-bezier(0.22,1,0.36,1), transform 220ms cubic-bezier(0.22,1,0.36,1)" }}
                className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/88 via-black/38 to-transparent px-3 pb-2.5 pt-9 text-[#f2f0f1] opacity-100 sm:translate-y-1 sm:opacity-0 sm:group-hover:translate-y-0 sm:group-hover:opacity-100 sm:group-focus-visible:translate-y-0 sm:group-focus-visible:opacity-100"
              >
                <p className="mfh-card-title truncate text-[12.5px] font-semibold">
                  {item.name}
                </p>
                <p className="font-mono text-[11px] font-medium tabular-nums text-white/84">
                  {item.price ?? FARM_DATA.fishSection.askPriceText[lang]}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Motion Animated Lightbox */}
      <AnimatePresence mode="wait">
        {activeItem && activeIndex !== null && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-label={activeItem.name}
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
              onClick={() => setActiveIndex(null)}
              className="fixed inset-0 bg-black/85 backdrop-blur-sm"
            />

            <motion.div
              key={activeItem.id}
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 6 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="mfh-glass-strong relative z-10 flex w-full max-w-4xl flex-col overflow-hidden rounded-[20px] border border-white/16 bg-[#101213] text-[#efefe9] shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setActiveIndex(null)}
                aria-label="Close lightbox"
                className="mfh-btn-icon absolute right-3 top-3 z-20 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/18 bg-black/82 text-white hover:bg-black"
              >
                <X className="h-4.5 w-4.5" />
              </button>

              <div className="relative aspect-[16/10] w-full bg-black">
                <Image
                  src={activeItem.image!}
                  alt={activeItem.alt?.[lang] ?? activeItem.name}
                  fill
                  sizes="(max-width: 1024px) 95vw, 900px"
                  className="object-contain"
                />

                <button
                  type="button"
                  onClick={() =>
                    setActiveIndex(
                      (activeIndex - 1 + photoItems.length) % photoItems.length
                    )
                  }
                  aria-label="Previous photo"
                  className="mfh-btn-icon absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/18 bg-black/80 text-white hover:bg-black"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setActiveIndex((activeIndex + 1) % photoItems.length)
                  }
                  aria-label="Next photo"
                  className="mfh-btn-icon absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/18 bg-black/80 text-white hover:bg-black"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>

              <div className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
                <div>
                  <h2 className="font-[family-name:var(--font-heading)] text-xl font-bold">
                    {activeItem.name}
                  </h2>
                  <p className="font-mono text-[13px] tabular-nums text-[#b9b6b8]">
                    {activeItem.price ?? FARM_DATA.fishSection.askPriceText[lang]}{" "}
                    · {activeIndex + 1} / {photoItems.length}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      addToCart(activeItem.id, 1);
                      setActiveIndex(null);
                      setCartOpen(true);
                    }}
                    className="mfh-pill-primary mfh-btn-bag inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-full px-4.5 text-[13px] font-semibold"
                  >
                    <FishBagIcon className="mfh-icon-bag h-4.5 w-4.5" />
                    <span>{lang === "ml" ? "ബാഗിൽ ചേർക്കൂ" : "Add to bag"}</span>
                  </button>
                  <a
                    href={buildFishWhatsAppUrl(activeItem.name, activeItem.price)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mfh-btn-outline mfh-btn-wa inline-flex h-10 items-center gap-1.5 rounded-full border-white/25 px-4 text-[13px] font-medium text-[#efefe9]"
                  >
                    <MessageCircle className="mfh-icon-wa h-4 w-4" />
                    <span>{FARM_DATA.nav.whatsapp[lang]}</span>
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
