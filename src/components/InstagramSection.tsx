import Image from "next/image";
import { FARM_DATA, type Lang } from "@/data/farmData";
import { ArrowUpRightIcon, InstagramIcon } from "./Icons";

interface InstagramSectionProps {
  lang: Lang;
}

export function InstagramSection({ lang }: InstagramSectionProps) {
  return (
    <section
      id="instagram"
      className="scroll-mt-16 border-t border-[#d0cdce] bg-[#edebec] px-4 py-16 text-[#222222] sm:px-6 sm:py-24"
    >
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-xl">
            <h2 className="font-[family-name:var(--font-heading)] text-[clamp(1.75rem,4.6vw,2.5rem)] font-bold leading-[1.12] tracking-[-0.015em] text-[#0b0a0b]">
              {FARM_DATA.instagramSection.heading[lang]}
            </h2>
            <p className="mt-2.5 text-[15px] leading-relaxed text-[#464445]">
              {FARM_DATA.instagramSection.intro[lang]}
            </p>
          </div>

          <a
            href={FARM_DATA.business.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-1.5 border-b border-[#0b0a0b]/40 pb-1 text-[14px] font-semibold text-[#0b0a0b] transition-colors hover:border-[#ab1076] hover:text-[#ab1076]"
          >
            <InstagramIcon className="h-4 w-4" />
            <span>{FARM_DATA.business.instagramHandle}</span>
            <ArrowUpRightIcon className="h-4 w-4" />
          </a>
        </div>

        {/* 6 real local photos — tight 2x3 mobile / 3x2 desktop editorial photo wall */}
        <div className="mt-8 grid grid-cols-2 gap-1.5 sm:grid-cols-3 sm:gap-2.5">
          {FARM_DATA.instagramSection.posts.map((post) => (
            <a
              key={post.id}
              href={post.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${post.caption[lang]} — ${FARM_DATA.business.instagramHandle}`}
              className="group relative aspect-square overflow-hidden rounded-[2px] bg-[#dcd9da]"
            >
              <Image
                src={post.image}
                alt={post.alt[lang]}
                fill
                sizes="(max-width: 639px) 50vw, 33vw"
                style={{ objectPosition: post.objectPosition ?? "center center" }}
                className="object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
              />
              <span className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/35 to-transparent px-2.5 pb-2 pt-6 text-[12px] font-medium leading-tight text-[#edebec] opacity-100 transition-opacity sm:opacity-0 sm:group-hover:opacity-100 sm:group-focus-visible:opacity-100">
                {post.caption[lang]}
              </span>
            </a>
          ))}
        </div>

        <div className="mt-7">
          <a
            href={FARM_DATA.business.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center gap-2 rounded-[3px] border border-[#222222]/30 px-4 py-2.5 text-[14px] font-semibold text-[#0b0a0b] transition-colors hover:border-[#ab1076] hover:text-[#ab1076]"
          >
            <InstagramIcon className="h-4 w-4" />
            <span>{FARM_DATA.instagramSection.cta[lang]}</span>
          </a>
        </div>
      </div>
    </section>
  );
}
