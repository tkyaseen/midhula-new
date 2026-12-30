import Image from "next/image";
import { FARM_DATA, type Lang } from "@/data/farmData";
import { ArrowUpRightIcon, InstagramIcon } from "./Icons";
import { TactileLink } from "./TactileLink";

interface InstagramSectionProps {
  lang: Lang;
}

export function InstagramSection({ lang }: InstagramSectionProps) {
  return (
    <section
      id="instagram"
      className="scroll-mt-16 border-t border-[var(--border-subtle)] bg-[var(--bg-surface)] py-14 text-[var(--text-primary)] transition-colors duration-200 sm:py-20 lg:py-24"
    >
      <div className="mfh-container">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <h2 className="font-[family-name:var(--font-heading)] text-[clamp(1.75rem,3.6vw,3rem)] font-bold leading-[1.12] tracking-[-0.018em] text-[var(--text-primary)]">
              {FARM_DATA.instagramSection.heading[lang]}
            </h2>
            <p className="mt-2.5 text-[15px] leading-relaxed text-[var(--text-muted)]">
              {FARM_DATA.instagramSection.intro[lang]}
            </p>
          </div>

          <a
            href={FARM_DATA.business.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-1.5 border-b border-[var(--border-strong)] pb-1 text-[14px] font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--accent-magenta-bright)] hover:text-[var(--accent-magenta-text)]"
          >
            <InstagramIcon className="h-4 w-4" />
            <span>{FARM_DATA.business.instagramHandle}</span>
            <ArrowUpRightIcon className="h-4 w-4" />
          </a>
        </div>

        {/* Fluid 2x3 phone -> 3x2 tablet/laptop -> 6-across on wide desktop / TV */}
        <div className="mt-8 grid grid-cols-2 gap-2 sm:grid-cols-3 sm:gap-3 min-[1680px]:grid-cols-6">
          {FARM_DATA.instagramSection.posts.map((post) => (
            <a
              key={post.id}
              href={post.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${post.caption[lang]} — ${FARM_DATA.business.instagramHandle}`}
              className="mfh-img-bg group relative aspect-square overflow-hidden rounded-[6px] border border-[var(--border-subtle)] transition-all duration-200 hover:border-[var(--accent-magenta-bright)] active:scale-[0.97]"
            >
              <Image
                src={post.image}
                alt={post.alt[lang]}
                fill
                sizes="(max-width: 639px) 48vw, (max-width: 1679px) 32vw, 16vw"
                style={{ objectPosition: post.objectPosition ?? "center center" }}
                className="object-cover transition-transform duration-300 ease-out group-hover:scale-[1.04]"
              />
              <span className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent px-2.5 pb-2 pt-6 text-[12px] font-medium leading-tight text-[#edebec] opacity-100 transition-opacity sm:opacity-0 sm:group-hover:opacity-100 sm:group-focus-visible:opacity-100">
                {post.caption[lang]}
              </span>
            </a>
          ))}
        </div>

        <div className="mt-7">
          <TactileLink
            href={FARM_DATA.business.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center gap-2 rounded-[5px] border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-4 py-2.5 text-[14px] font-semibold text-[var(--text-primary)] hover:border-[var(--accent-magenta-bright)] hover:text-[var(--accent-magenta-text)]"
          >
            <InstagramIcon className="h-4 w-4" />
            <span>{FARM_DATA.instagramSection.cta[lang]}</span>
          </TactileLink>
        </div>
      </div>
    </section>
  );
}
