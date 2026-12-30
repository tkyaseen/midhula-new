"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { FARM_DATA, type Lang } from "@/data/farmData";

interface PondToTankJourneyProps {
  lang: Lang;
}

export function PondToTankJourney({ lang }: PondToTankJourneyProps) {
  const runwayRef = useRef<HTMLDivElement | null>(null);
  const [progress, setProgress] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);

  const steps = FARM_DATA.journey.steps;

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (reducedMotion) return;

    let rafId = 0;

    const measure = () => {
      const el = runwayRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const stickyOffset = 64; // Matches h-16 header
      const scrollable = Math.max(el.offsetHeight - (window.innerHeight - stickyOffset), 1);
      const raw = (stickyOffset - rect.top) / scrollable;
      const clamped = Math.min(1, Math.max(0, raw));
      setProgress(clamped);
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(measure);
    };

    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [reducedMotion]);

  const activeIndex = Math.min(
    steps.length - 1,
    Math.floor(progress * steps.length)
  );

  const jumpToStep = (index: number) => {
    const el = runwayRef.current;
    if (!el) return;
    const stickyOffset = 64;
    const scrollable = Math.max(el.offsetHeight - (window.innerHeight - stickyOffset), 1);
    const targetProgress = (index + 0.15) / steps.length;
    const top = window.scrollY + el.getBoundingClientRect().top - stickyOffset + scrollable * targetProgress;
    window.scrollTo({ top, behavior: "smooth" });
  };

  return (
    <section
      id="journey"
      className="dark-surface scroll-mt-16 bg-[#0b0a0b] text-[#edebec]"
    >
      {/* Intro header above the sticky scroll runway */}
      <div className="mx-auto max-w-6xl px-4 pb-8 pt-16 sm:px-6 sm:pb-10 sm:pt-24">
        <div className="max-w-2xl">
          <h2 className="font-[family-name:var(--font-heading)] text-[clamp(1.75rem,4.8vw,2.75rem)] font-bold leading-[1.12] tracking-[-0.015em] text-[#edebec]">
            {FARM_DATA.journey.heading[lang]}
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-[#bebcbd] sm:text-base">
            {FARM_DATA.journey.intro[lang]}
          </p>
        </div>
      </div>

      {reducedMotion ? (
        /* Accessible static vertical stack for reduced-motion preference */
        <div className="mx-auto max-w-6xl space-y-12 px-4 pb-16 sm:px-6 sm:pb-24">
          {steps.map((step) => (
            <article
              key={step.id}
              className="grid grid-cols-1 gap-6 border-t border-white/15 pt-8 lg:grid-cols-12 lg:items-center lg:gap-12"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[2px] bg-[#181718] lg:col-span-7">
                <Image
                  src={step.image}
                  alt={step.alt[lang]}
                  fill
                  sizes="(max-width: 1023px) 100vw, 58vw"
                  className="object-cover"
                />
              </div>
              <div className="lg:col-span-5">
                <span className="font-mono text-xs tracking-wider text-[#d6018d]">
                  {step.stepNumber} / 0{steps.length}
                </span>
                <h3 className="mt-2 font-[family-name:var(--font-heading)] text-2xl font-semibold text-[#edebec]">
                  {step.title[lang]}
                </h3>
                <p className="mt-3 text-[15px] leading-relaxed text-[#c9c7c8]">
                  {step.body[lang]}
                </p>
                <p className="mt-4 text-xs text-[#9c9a9b]">{step.caption[lang]}</p>
              </div>
            </article>
          ))}
        </div>
      ) : (
        /* Scroll-driven sticky visual stage — the single bold moment */
        <div
          ref={runwayRef}
          className="relative h-[280svh] sm:h-[300svh]"
        >
          <div className="sticky top-16 flex min-h-[calc(100svh-4rem)] flex-col justify-center overflow-hidden py-6 sm:py-10">
            <div className="mx-auto grid w-full max-w-6xl grid-cols-1 gap-6 px-4 sm:px-6 lg:grid-cols-12 lg:items-center lg:gap-12">
              {/* Photo stage with depth-line rail */}
              <div className="flex gap-3 sm:gap-4 lg:col-span-7">
                {/* Vertical water-depth progress rail */}
                <div
                  aria-hidden="true"
                  className="relative w-[3px] shrink-0 overflow-hidden bg-white/15"
                >
                  <div
                    style={{
                      transform: `scaleY(${Math.max(0.06, progress)})`,
                    }}
                    className="h-full w-full origin-top bg-[#d6018d] will-change-transform"
                  />
                </div>

                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[2px] bg-[#161516]">
                  {steps.map((step, idx) => {
                    const isActive = idx === activeIndex;
                    return (
                      <div
                        key={step.id}
                        aria-hidden={!isActive}
                        className={`absolute inset-0 transition-opacity duration-500 ease-out ${
                          isActive ? "z-10 opacity-100" : "z-0 opacity-0"
                        }`}
                      >
                        <Image
                          src={step.image}
                          alt={step.alt[lang]}
                          fill
                          sizes="(max-width: 1023px) 92vw, 56vw"
                          style={{
                            transform: isActive ? "scale(1)" : "scale(1.04)",
                            objectPosition: step.objectPosition ?? "center center",
                          }}
                          className="object-cover transition-transform duration-700 ease-out"
                        />
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/80 to-transparent"
                        />
                        <div className="absolute inset-x-3 bottom-3 flex items-baseline justify-between gap-3">
                          <span className="text-xs font-medium text-[#edebec]/95">
                            {step.caption[lang]}
                          </span>
                          <span className="shrink-0 font-mono text-[11px] tabular-nums text-[#edebec]/80">
                            {step.stepNumber} / 0{steps.length}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Active step copy + clickable step index */}
              <div className="flex flex-col justify-between lg:col-span-5">
                <div>
                  <div className="mb-4 flex items-center gap-2" role="tablist" aria-label="Journey steps">
                    {steps.map((step, idx) => {
                      const isActive = idx === activeIndex;
                      return (
                        <button
                          key={step.id}
                          type="button"
                          role="tab"
                          aria-selected={isActive}
                          onClick={() => jumpToStep(idx)}
                          className={`cursor-pointer border-b-2 px-1.5 pb-1 text-xs font-semibold tabular-nums transition-colors ${
                            isActive
                              ? "border-[#d6018d] text-[#edebec]"
                              : "border-white/20 text-[#9c9a9b] hover:border-white/50 hover:text-[#edebec]"
                          }`}
                        >
                          {step.stepNumber}
                        </button>
                      );
                    })}
                  </div>

                  {/* Active chapter content (cross-slides calmly inside fixed min-height to prevent layout bounce) */}
                  <div className="relative min-h-[145px] sm:min-h-[175px]">
                    {steps.map((step, idx) => {
                      const isActive = idx === activeIndex;
                      return (
                        <div
                          key={step.id}
                          className={`transition-all duration-500 ease-out ${
                            isActive
                              ? "relative translate-y-0 opacity-100"
                              : "pointer-events-none absolute inset-x-0 top-0 translate-y-3 opacity-0"
                          }`}
                        >
                          <h3 className="font-[family-name:var(--font-heading)] text-[clamp(1.45rem,3.6vw,2.15rem)] font-bold leading-[1.15] text-[#edebec]">
                            {step.title[lang]}
                          </h3>
                          <p className="mt-3 max-w-[44ch] text-[15px] leading-relaxed text-[#cac8c9] sm:text-base">
                            {step.body[lang]}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Desktop overview of all 4 steps */}
                <ol className="mt-8 hidden space-y-2 border-t border-white/10 pt-5 lg:block">
                  {steps.map((step, idx) => {
                    const isActive = idx === activeIndex;
                    return (
                      <li key={step.id}>
                        <button
                          type="button"
                          onClick={() => jumpToStep(idx)}
                          className={`flex w-full cursor-pointer items-baseline gap-3 text-left text-sm transition-colors ${
                            isActive
                              ? "font-semibold text-[#edebec]"
                              : "text-[#949293] hover:text-[#d2d1d1]"
                          }`}
                        >
                          <span
                            className={`tabular-nums text-xs ${
                              isActive ? "text-[#d6018d]" : "text-[#7c7a7b]"
                            }`}
                          >
                            {step.stepNumber}
                          </span>
                          <span>{step.title[lang]}</span>
                        </button>
                      </li>
                    );
                  })}
                </ol>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Honest plain-text note covering courier dispatch (no unphotographed packing image) */}
      <div className="mx-auto max-w-6xl px-4 pb-16 sm:px-6 sm:pb-24">
        <div className="border-t border-white/15 pt-7 sm:flex sm:items-baseline sm:justify-between sm:gap-10">
          <h3 className="font-[family-name:var(--font-heading)] text-lg font-semibold text-[#edebec] sm:shrink-0">
            {FARM_DATA.journey.courierNoteTitle[lang]}
          </h3>
          <p className="mt-2 max-w-2xl text-[14px] leading-relaxed text-[#bebcbd] sm:mt-0 sm:text-[15px]">
            {FARM_DATA.journey.courierNoteBody[lang]}
          </p>
        </div>
      </div>
    </section>
  );
}
