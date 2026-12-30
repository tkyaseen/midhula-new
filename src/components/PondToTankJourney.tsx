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
      const stickyOffset = 64;
      const scrollable = Math.max(
        el.offsetHeight - (window.innerHeight - stickyOffset),
        1
      );
      const raw = (stickyOffset - rect.top) / scrollable;
      setProgress(Math.min(1, Math.max(0, raw)));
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
    const scrollable = Math.max(
      el.offsetHeight - (window.innerHeight - stickyOffset),
      1
    );
    const targetProgress = (index + 0.15) / steps.length;
    const top =
      window.scrollY +
      el.getBoundingClientRect().top -
      stickyOffset +
      scrollable * targetProgress;
    window.scrollTo({ top, behavior: "smooth" });
  };

  return (
    <section
      id="journey"
      className="scroll-mt-16 border-t border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] transition-colors duration-200"
    >
      {/* Intro header */}
      <div className="mfh-container pb-8 pt-14 sm:pb-10 sm:pt-20 lg:pt-24">
        <div className="max-w-3xl">
          <h2 className="font-[family-name:var(--font-heading)] text-[clamp(1.75rem,3.8vw,3.2rem)] font-bold leading-[1.1] tracking-[-0.018em] text-[var(--text-primary)]">
            {FARM_DATA.journey.heading[lang]}
          </h2>
          <p className="mt-3 max-w-[65ch] text-[15px] leading-relaxed text-[var(--text-muted)] sm:text-base">
            {FARM_DATA.journey.intro[lang]}
          </p>
        </div>
      </div>

      {reducedMotion ? (
        <div className="mfh-container space-y-12 pb-16 sm:pb-24">
          {steps.map((step) => (
            <article
              key={step.id}
              className="grid grid-cols-1 gap-6 border-t border-[var(--border-subtle)] pt-8 lg:grid-cols-12 lg:items-center lg:gap-12"
            >
              <div className="mfh-img-bg relative aspect-[16/10] w-full overflow-hidden rounded-[8px] border border-[var(--border-subtle)] lg:col-span-7">
                <Image
                  src={step.image}
                  alt={step.alt[lang]}
                  fill
                  sizes="(max-width: 1023px) 100vw, 56vw"
                  className="object-cover"
                />
              </div>
              <div className="lg:col-span-5">
                <span className="font-mono text-xs font-semibold tracking-wider text-[var(--accent-magenta-text)]">
                  {step.stepNumber} / 0{steps.length}
                </span>
                <h3 className="mt-2 font-[family-name:var(--font-heading)] text-2xl font-bold text-[var(--text-primary)]">
                  {step.title[lang]}
                </h3>
                <p className="mt-3 text-[15px] leading-relaxed text-[var(--text-secondary)]">
                  {step.body[lang]}
                </p>
                <p className="mt-4 text-xs text-[var(--text-muted)]">
                  {step.caption[lang]}
                </p>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div ref={runwayRef} className="relative h-[280svh] sm:h-[300svh]">
          <div className="sticky top-16 flex min-h-[calc(100svh-4rem)] flex-col justify-center overflow-hidden py-6 sm:py-10">
            <div className="mfh-container grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center lg:gap-12">
              {/* Photo stage + vertical MFH magenta depth rail */}
              <div className="flex gap-3 sm:gap-4 lg:col-span-7">
                <div
                  aria-hidden="true"
                  className="relative w-[3.5px] shrink-0 overflow-hidden rounded-full bg-[var(--border-strong)]"
                >
                  <div
                    style={{
                      transform: `scaleY(${Math.max(0.06, progress)})`,
                    }}
                    className="h-full w-full origin-top bg-gradient-to-b from-[#d6018d] via-[#0f8f11] to-[#3145e8] will-change-transform"
                  />
                </div>

                <div className="mfh-img-bg relative aspect-[16/10] w-full overflow-hidden rounded-[8px] border border-[var(--border-strong)] shadow-[var(--shadow-card)]">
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
                        <div className="absolute inset-x-3.5 bottom-3 flex items-baseline justify-between gap-3">
                          <span className="text-xs font-medium text-[#edebec]/95 sm:text-[13px]">
                            {step.caption[lang]}
                          </span>
                          <span className="shrink-0 font-mono text-[11px] font-semibold tabular-nums text-[#edebec]/85">
                            {step.stepNumber} / 0{steps.length}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Active copy + jump navigation */}
              <div className="flex flex-col justify-between lg:col-span-5">
                <div>
                  <div
                    className="mb-4 flex items-center gap-2"
                    role="tablist"
                    aria-label="Journey steps"
                  >
                    {steps.map((step, idx) => {
                      const isActive = idx === activeIndex;
                      return (
                        <button
                          key={step.id}
                          type="button"
                          role="tab"
                          aria-selected={isActive}
                          onClick={() => jumpToStep(idx)}
                          className={`mfh-btn cursor-pointer border-b-2 px-2 pb-1 text-xs font-bold tabular-nums transition-colors ${
                            isActive
                              ? "border-[var(--accent-magenta-bright)] text-[var(--text-primary)]"
                              : "border-[var(--border-strong)] text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                          }`}
                        >
                          {step.stepNumber}
                        </button>
                      );
                    })}
                  </div>

                  <div className="relative min-h-[145px] sm:min-h-[180px]">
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
                          <h3 className="font-[family-name:var(--font-heading)] text-[clamp(1.45rem,2.7vw,2.4rem)] font-bold leading-[1.15] text-[var(--text-primary)]">
                            {step.title[lang]}
                          </h3>
                          <p className="mt-3 max-w-[46ch] text-[15px] leading-relaxed text-[var(--text-secondary)] sm:text-[16px]">
                            {step.body[lang]}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <ol className="mt-8 hidden space-y-2 border-t border-[var(--border-subtle)] pt-5 lg:block">
                  {steps.map((step, idx) => {
                    const isActive = idx === activeIndex;
                    return (
                      <li key={step.id}>
                        <button
                          type="button"
                          onClick={() => jumpToStep(idx)}
                          className={`flex w-full cursor-pointer items-baseline gap-3 text-left text-sm transition-colors ${
                            isActive
                              ? "font-semibold text-[var(--text-primary)]"
                              : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                          }`}
                        >
                          <span
                            className={`tabular-nums text-xs font-bold ${
                              isActive
                                ? "text-[var(--accent-magenta-text)]"
                                : "opacity-60"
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

      {/* Honest plain-text courier note */}
      <div className="mfh-container pb-14 sm:pb-20 lg:pb-24">
        <div className="border-t border-[var(--border-subtle)] pt-7 sm:flex sm:items-baseline sm:justify-between sm:gap-10">
          <h3 className="font-[family-name:var(--font-heading)] text-lg font-semibold text-[var(--text-primary)] sm:shrink-0">
            {FARM_DATA.journey.courierNoteTitle[lang]}
          </h3>
          <p className="mt-2 max-w-2xl text-[14px] leading-relaxed text-[var(--text-muted)] sm:mt-0 sm:text-[15px]">
            {FARM_DATA.journey.courierNoteBody[lang]}
          </p>
        </div>
      </div>
    </section>
  );
}
