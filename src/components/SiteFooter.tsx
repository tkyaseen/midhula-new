"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, MapPin } from "lucide-react";
import { FARM_DATA, buildWhatsAppUrl } from "@/data/farmData";
import {
  InstagramGlyph as Instagram,
  WhatsAppGlyph as MessageCircle,
} from "./BrandGlyphs";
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
              className="mfh-btn mt-5 inline-flex h-10.5 items-center gap-2 rounded-full bg-[#9be15d] px-5 text-[13.5px] font-semibold text-[#091107] hover:bg-[#aee878]"
            >
              <MessageCircle className="h-4 w-4" />
              <span>{FARM_DATA.visitSection.whatsappCta[lang]}</span>
            </a>
          </div>

          <div className="lg:col-span-2">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#8b8f8b]">
              {lang === "ml" ? "പേജുകൾ" : "Explore"}
            </h3>
            <ul className="mt-3 space-y-2.5 text-[14px] text-[#cfcfc7]">
              <li><Link href="/" className="hover:text-[#9be15d]">{lang === "ml" ? "ഹോം" : "Home"}</Link></li>
              <li><Link href="/catalogue" className="hover:text-[#9be15d]">{lang === "ml" ? "മുഴുവൻ കാറ്റലോഗ്" : "Full catalogue"}</Link></li>
              <li><Link href="/gallery" className="hover:text-[#9be15d]">{lang === "ml" ? "ഫോട്ടോ ഗാലറി" : "Photo gallery"}</Link></li>
              <li><Link href="/journey" className="hover:text-[#9be15d]">{lang === "ml" ? "കുളത്തിൽ നിന്ന് ടാങ്കിലേക്ക്" : "Pond to tank"}</Link></li>
              <li><Link href="/#sec-guides" className="hover:text-[#9be15d]">{lang === "ml" ? "വീഡിയോ ഗൈഡുകൾ" : "Video guides"}</Link></li>
              <li><Link href="/about" className="hover:text-[#9be15d]">{lang === "ml" ? "ഓർഡർ & വിലാസം" : "Order & visit"}</Link></li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#8b8f8b]">
              {lang === "ml" ? "വിഭാഗങ്ങൾ" : "Categories"}
            </h3>
            <ul className="mt-3 space-y-2 text-[13.5px] text-[#cfcfc7]">
              <li><Link href="/catalogue?cat=guppies" className="hover:text-[#9be15d]">{lang === "ml" ? "ഗപ്പികൾ" : "Guppies"}</Link></li>
              <li><Link href="/catalogue?cat=swordtails" className="hover:text-[#9be15d]">{lang === "ml" ? "സോഡ്‌ടെയിൽ" : "Swordtails"}</Link></li>
              <li><Link href="/catalogue?cat=platies" className="hover:text-[#9be15d]">{lang === "ml" ? "പ്ലാറ്റികൾ" : "Platies"}</Link></li>
              <li><Link href="/catalogue?cat=betta" className="hover:text-[#9be15d]">{lang === "ml" ? "ബെറ്റകൾ" : "Bettas"}</Link></li>
              <li><Link href="/catalogue?cat=zebra" className="hover:text-[#9be15d]">{lang === "ml" ? "സീബ്ര" : "Zebra danios"}</Link></li>
              <li><Link href="/catalogue?cat=cichlids-angel" className="hover:text-[#9be15d]">{lang === "ml" ? "സിക്ലിഡ് & എയ്ഞ്ചൽ" : "Cichlids & angel"}</Link></li>
              <li><Link href="/catalogue?cat=plants" className="hover:text-[#9be15d]">{lang === "ml" ? "ജലസസ്യങ്ങൾ" : "Water plants"}</Link></li>
              <li><Link href="/catalogue?cat=food-nets" className="hover:text-[#9be15d]">{lang === "ml" ? "തീറ്റ, മൊയ്ന & വല" : "Food, moina & nets"}</Link></li>
            </ul>
          </div>

          <div className="lg:col-span-4">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#8b8f8b]">
              {lang === "ml" ? "ബന്ധപ്പെടൂ" : "Visit & connect"}
            </h3>
            <address className="mt-3 not-italic text-[14px] leading-relaxed text-[#cfcfc7]">
              {addressLines.map((line) => (
                <span key={line} className="block">{line}</span>
              ))}
            </address>
            <div className="mt-4 flex flex-wrap items-center gap-4 text-[13.5px]">
              <a
                href={FARM_DATA.business.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-medium text-[#efefe9] underline decoration-[#9be15d]/60 underline-offset-4 hover:text-[#9be15d]"
              >
                <MapPin className="h-3.5 w-3.5" />
                <span>Google Maps</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <a
                href={FARM_DATA.business.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-medium text-[#efefe9] underline decoration-white/25 underline-offset-4 hover:decoration-[#9be15d]"
              >
                <Instagram className="h-3.5 w-3.5" />
                <span>{FARM_DATA.business.instagramHandle}</span>
              </a>
              <a
                href={FARM_DATA.business.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-medium text-[#efefe9] underline decoration-white/25 underline-offset-4 hover:decoration-[#9be15d]"
              >
                <span>YouTube</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <a
                href={FARM_DATA.business.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-medium text-[#efefe9] underline decoration-white/25 underline-offset-4 hover:decoration-[#9be15d]"
              >
                <span>Facebook</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-2 border-t border-white/10 py-5 font-mono text-[11px] text-[#8b8f8b] sm:flex-row sm:items-center sm:justify-between">
          <p className="flex flex-wrap items-center gap-x-2 gap-y-1">
            <a href={`tel:+${FARM_DATA.business.whatsappNumber}`} className="hover:text-[#9be15d]">
              {FARM_DATA.business.whatsappDisplay}
            </a>
            <span aria-hidden="true">·</span>
            <a href="tel:+918606428768" className="hover:text-[#9be15d]">
              {FARM_DATA.business.secondaryPhone}
            </a>
          </p>
          <p>© 2026 {FARM_DATA.business.name} · Thrissur, Kerala</p>
        </div>
      </div>
    </footer>
  );
}
