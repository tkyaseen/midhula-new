"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, MapPin, MessageCircle } from "lucide-react";
import { FARM_DATA, buildWhatsAppUrl } from "@/data/farmData";
import { InstagramGlyph as Instagram } from "./BrandGlyphs";
import { useStore } from "./StoreProvider";

export function SiteFooter() {
  const { lang } = useStore();
  const waHref = buildWhatsAppUrl(FARM_DATA.hero.defaultWhatsappMessage);
  const addressLines =
    lang === "ml"
      ? FARM_DATA.business.addressMl
      : FARM_DATA.business.addressLines;

  return (
    <footer className="mfh-carbon-grid-dark border-t border-white/10 bg-[#0a090a] pt-14 text-[#f2f0f1] sm:pb-10">
      <div className="mfh-container">
        <div className="grid grid-cols-1 gap-10 pb-12 md:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Link href="/" className="inline-flex items-center gap-3">
              <Image
                src={FARM_DATA.business.logoPath}
                alt="Midhula Farm Hut logo"
                width={44}
                height={44}
                className="h-11 w-11 rounded-full ring-1 ring-white/20"
              />
              <div>
                <p className="font-[family-name:var(--font-heading)] text-lg font-bold">
                  {FARM_DATA.business.name}
                </p>
                <p className="text-xs text-[#9e9b9d]">
                  {FARM_DATA.business.tagline[lang]}
                </p>
              </div>
            </Link>
            <p className="mt-4 max-w-xs text-[13.5px] leading-relaxed text-[#b9b6b8]">
              {FARM_DATA.footer.note[lang]}
            </p>
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="mfh-btn mt-5 inline-flex h-10 items-center gap-2 rounded-[7px] bg-[#0b7a0e] px-4 text-[13.5px] font-semibold text-white hover:bg-[#0e9612]"
            >
              <MessageCircle className="h-4 w-4" />
              <span>{FARM_DATA.visitSection.whatsappCta[lang]}</span>
            </a>
          </div>

          <div className="lg:col-span-2">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#9e9b9d]">
              {lang === "ml" ? "പേജുകൾ" : "Explore"}
            </h3>
            <ul className="mt-3 space-y-2.5 text-[14px] text-[#d4d2d3]">
              <li><Link href="/" className="hover:text-white">{lang === "ml" ? "ഹോം" : "Home"}</Link></li>
              <li><Link href="/catalogue" className="hover:text-white">{lang === "ml" ? "മുഴുവൻ കാറ്റലോഗ്" : "Full catalogue"}</Link></li>
              <li><Link href="/gallery" className="hover:text-white">{lang === "ml" ? "ഫോട്ടോ ഗാലറി" : "Photo gallery"}</Link></li>
              <li><Link href="/journey" className="hover:text-white">{lang === "ml" ? "കുളത്തിൽ നിന്ന് ടാങ്കിലേക്ക്" : "Pond to tank"}</Link></li>
              <li><Link href="/about" className="hover:text-white">{lang === "ml" ? "ഫാമും വിലാസവും" : "About & visit"}</Link></li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#9e9b9d]">
              {lang === "ml" ? "വിഭാഗങ്ങൾ" : "Categories"}
            </h3>
            <ul className="mt-3 space-y-2.5 text-[14px] text-[#d4d2d3]">
              <li><Link href="/catalogue?cat=guppies" className="hover:text-white">Guppies</Link></li>
              <li><Link href="/catalogue?cat=swordtails" className="hover:text-white">Swordtails</Link></li>
              <li><Link href="/catalogue?cat=platies" className="hover:text-white">Platies</Link></li>
              <li><Link href="/catalogue?cat=betta" className="hover:text-white">Bettas &amp; zebras</Link></li>
              <li><Link href="/catalogue?cat=plants" className="hover:text-white">Plants &amp; food</Link></li>
            </ul>
          </div>

          <div className="lg:col-span-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#9e9b9d]">
              {lang === "ml" ? "ബന്ധപ്പെടൂ" : "Visit & connect"}
            </h3>
            <address className="mt-3 not-italic text-[14px] leading-relaxed text-[#d4d2d3]">
              {addressLines.map((line) => (
                <span key={line} className="block">{line}</span>
              ))}
            </address>
            <div className="mt-4 flex flex-wrap items-center gap-4 text-[13.5px]">
              <a
                href={FARM_DATA.business.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-semibold text-[#f2f0f1] underline decoration-[#e11d9c] underline-offset-4 hover:opacity-80"
              >
                <MapPin className="h-3.5 w-3.5" />
                <span>Google Maps</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <a
                href={FARM_DATA.business.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-semibold text-[#f2f0f1] underline decoration-white/30 underline-offset-4 hover:decoration-[#e11d9c]"
              >
                <Instagram className="h-3.5 w-3.5" />
                <span>{FARM_DATA.business.instagramHandle}</span>
              </a>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-2 border-t border-white/10 py-5 text-xs text-[#9e9b9d] sm:flex-row sm:items-center sm:justify-between">
          <p>{FARM_DATA.business.whatsappDisplay} · {FARM_DATA.visitSection.courierTag[lang]}</p>
          <p>© 2026 {FARM_DATA.business.name}</p>
        </div>
      </div>
    </footer>
  );
}
