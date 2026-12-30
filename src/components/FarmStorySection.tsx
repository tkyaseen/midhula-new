import Image from "next/image";
import { FARM_DATA, type Lang } from "@/data/farmData";

interface FarmStorySectionProps {
  lang: Lang;
}

export function FarmStorySection({ lang }: FarmStorySectionProps) {
  return (
    <section
      id="farm"
      className="scroll-mt-16 border-t border-[var(--border-subtle)] bg-[var(--bg-page)] py-14 text-[var(--text-primary)] transition-colors duration-200 sm:py-20 lg:py-24"
    >
      <div className="mfh-container grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-12 xl:gap-16">
        <figure className="lg:col-span-6">
          <div className="mfh-img-bg relative aspect-[4/5] w-full overflow-hidden rounded-[8px] border border-[var(--border-subtle)] shadow-[var(--shadow-card)] sm:aspect-[4/3] lg:aspect-[4/5]">
            <Image
              src={FARM_DATA.farmStory.primaryImage.src}
              alt={FARM_DATA.farmStory.primaryImage.alt[lang]}
              fill
              sizes="(max-width: 1023px) 100vw, 48vw"
              className="object-cover object-center"
            />
          </div>
          <figcaption className="mt-2.5 text-[13px] text-[var(--text-muted)]">
            {FARM_DATA.farmStory.primaryImage.caption[lang]}
          </figcaption>
        </figure>

        <div className="flex flex-col lg:col-span-6 lg:pt-4">
          <h2 className="font-[family-name:var(--font-heading)] text-[clamp(1.75rem,3.6vw,3.1rem)] font-bold leading-[1.12] tracking-[-0.018em] text-[var(--text-primary)]">
            {FARM_DATA.farmStory.heading[lang]}
          </h2>

          <div className="mt-5 max-w-[62ch] space-y-4 text-[15px] leading-relaxed text-[var(--text-secondary)] sm:text-[16px]">
            {FARM_DATA.farmStory.paragraphs.map((paragraph, idx) => (
              <p key={idx}>{paragraph[lang]}</p>
            ))}
          </div>

          <figure className="mt-8 border-t border-[var(--border-subtle)] pt-6">
            <div className="mfh-img-bg relative aspect-[16/10] w-full overflow-hidden rounded-[8px] border border-[var(--border-subtle)]">
              <Image
                src={FARM_DATA.farmStory.secondaryImage.src}
                alt={FARM_DATA.farmStory.secondaryImage.alt[lang]}
                fill
                sizes="(max-width: 1023px) 100vw, 48vw"
                className="object-cover"
              />
            </div>
            <figcaption className="mt-2.5 text-[13px] text-[var(--text-muted)]">
              {FARM_DATA.farmStory.secondaryImage.caption[lang]}
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
