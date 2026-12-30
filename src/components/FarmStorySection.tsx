import Image from "next/image";
import { FARM_DATA, type Lang } from "@/data/farmData";

interface FarmStorySectionProps {
  lang: Lang;
}

export function FarmStorySection({ lang }: FarmStorySectionProps) {
  return (
    <section
      id="farm"
      className="scroll-mt-16 bg-[#edebec] px-4 py-16 text-[#222222] sm:px-6 sm:py-24"
    >
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
        {/* Primary real outdoor Thrissur farm image */}
        <figure className="lg:col-span-6">
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[2px] bg-[#dcd9da] sm:aspect-[4/3] lg:aspect-[4/5]">
            <Image
              src={FARM_DATA.farmStory.primaryImage.src}
              alt={FARM_DATA.farmStory.primaryImage.alt[lang]}
              fill
              sizes="(max-width: 1023px) 100vw, 48vw"
              className="object-cover object-center"
            />
          </div>
          <figcaption className="mt-2.5 text-[13px] text-[#525051]">
            {FARM_DATA.farmStory.primaryImage.caption[lang]}
          </figcaption>
        </figure>

        {/* Story column + secondary authentic table photo */}
        <div className="flex flex-col lg:col-span-6 lg:pt-4">
          <h2 className="font-[family-name:var(--font-heading)] text-[clamp(1.75rem,4.6vw,2.6rem)] font-bold leading-[1.12] tracking-[-0.015em] text-[#0b0a0b]">
            {FARM_DATA.farmStory.heading[lang]}
          </h2>

          <div className="mt-5 space-y-4 text-[15px] leading-relaxed text-[#383637] sm:text-base">
            {FARM_DATA.farmStory.paragraphs.map((paragraph, idx) => (
              <p key={idx}>{paragraph[lang]}</p>
            ))}
          </div>

          <figure className="mt-8 border-t border-[#c9c6c7] pt-6">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[2px] bg-[#dcd9da]">
              <Image
                src={FARM_DATA.farmStory.secondaryImage.src}
                alt={FARM_DATA.farmStory.secondaryImage.alt[lang]}
                fill
                sizes="(max-width: 1023px) 100vw, 48vw"
                className="object-cover"
              />
            </div>
            <figcaption className="mt-2.5 text-[13px] text-[#525051]">
              {FARM_DATA.farmStory.secondaryImage.caption[lang]}
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
