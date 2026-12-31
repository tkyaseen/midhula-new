"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
import { FARM_DATA, buildWhatsAppUrl } from "@/data/farmData";
import { WhatsAppGlyph as MessageCircle } from "./BrandGlyphs";
import { useStore } from "./StoreProvider";

export function JourneyClient() {
  const { lang } = useStore();
  const [activeStep, setActiveStep] = useState(0);
  const stepRefs = useRef<(HTMLElement | null)[]>([]);

  // IntersectionObserver rail tracking (zero scroll listeners)
  useEffect(() => {
    const els = stepRefs.current.filter((el): el is HTMLElement => Boolean(el));
    if (els.length === 0) return;

    const obs = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const idx = Number(entry.target.getAttribute("data-step-idx"));
          if (Number.isFinite(idx)) {
            setActiveStep((prev) => Math.max(prev, idx));
          }
        }
      },
      { rootMargin: "-15% 0px -30% 0px", threshold: 0.15 }
    );

    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  const progress = (activeStep + 1) / FARM_DATA.journey.steps.length;

  return (
    <div className="mfh-ambient-canvas py-10 sm:py-16">
      <div className="mfh-container">
        <div className="max-w-3xl">
          <h1 className="font-[family-name:var(--font-heading)] text-[clamp(1.9rem,4vw,3.4rem)] font-bold leading-tight text-[var(--text-primary)]">
            {FARM_DATA.journey.heading[lang]}
          </h1>
          <p className="mt-3 text-[15.5px] leading-relaxed text-[var(--text-muted)]">
            {FARM_DATA.journey.intro[lang]}
          </p>
        </div>

        {/* IntersectionObserver progress rail */}
        <div className="relative mt-12 flex gap-6 sm:gap-10">
          <div
            aria-hidden="true"
            className="relative hidden w-[3.5px] shrink-0 overflow-hidden rounded-full bg-[var(--border-strong)] sm:block"
          >
            <div
              style={{
                transform: `scaleY(${progress})`,
                transition: "transform 320ms cubic-bezier(0.22, 1, 0.36, 1)",
              }}
              className="h-full w-full origin-top bg-gradient-to-b from-[#9be15d] via-[#16a34a] to-[#0ea5e9]"
            />
          </div>

          <div className="flex-1 space-y-16 sm:space-y-24">
            {FARM_DATA.journey.steps.map((step, idx) => (
              <article
                key={step.id}
                data-step-idx={idx}
                ref={(el) => {
                  stepRefs.current[idx] = el;
                }}
                className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center lg:gap-12"
              >
                <div
                  className={`mfh-img-bg relative aspect-[16/10] w-full overflow-hidden rounded-[16px] border border-[var(--border-subtle)] lg:col-span-7 ${
                    idx % 2 === 1 ? "lg:order-2" : ""
                  }`}
                >
                  <Image
                    src={step.image}
                    alt={step.alt[lang]}
                    fill
                    priority={idx === 0}
                    sizes="(max-width: 1023px) 94vw, 56vw"
                    className="object-cover"
                  />
                  <span className="absolute bottom-3 left-3 rounded-full bg-black/82 px-3 py-1 text-xs font-medium text-white">
                    {step.caption[lang]}
                  </span>
                </div>

                <div className={`lg:col-span-5 ${idx % 2 === 1 ? "lg:order-1" : ""}`}>
                  <span className="font-mono text-xs font-semibold tracking-widest text-[var(--accent-green-text)]">
                    STEP {step.stepNumber} / 0{FARM_DATA.journey.steps.length}
                  </span>
                  <h2 className="mt-2 font-[family-name:var(--font-heading)] text-[clamp(1.5rem,2.8vw,2.35rem)] font-bold leading-tight text-[var(--text-primary)]">
                    {step.title[lang]}
                  </h2>
                  <p className="mt-3 text-[15.5px] leading-relaxed text-[var(--text-secondary)]">
                    {step.body[lang]}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Honest courier note & CTA */}
        <div className="mfh-glass-card mt-16 rounded-[20px] p-6 sm:flex sm:items-center sm:justify-between sm:gap-8 sm:p-8">
          <div className="max-w-2xl">
            <h2 className="font-[family-name:var(--font-heading)] text-xl font-bold text-[var(--text-primary)]">
              {FARM_DATA.journey.courierNoteTitle[lang]}
            </h2>
            <p className="mt-2 text-[14.5px] leading-relaxed text-[var(--text-muted)]">
              {FARM_DATA.journey.courierNoteBody[lang]}
            </p>
          </div>
          <div className="mt-5 flex shrink-0 flex-wrap gap-3 sm:mt-0">
            <Link
              href="/catalogue"
              className="mfh-btn-outline inline-flex h-11 items-center gap-1.5 rounded-full px-4.5 text-[13.5px] font-medium"
            >
              <span>{lang === "ml" ? "കാറ്റലോഗ്" : "Browse catalogue"}</span>
              <ArrowRight className="mfh-icon-arrow h-4 w-4" />
            </Link>
            <a
              href={buildWhatsAppUrl(FARM_DATA.hero.defaultWhatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="mfh-pill-primary mfh-btn-wa inline-flex h-11 items-center gap-2 rounded-full px-5 text-[13.5px] font-semibold"
            >
              <MessageCircle className="mfh-icon-wa h-4 w-4" />
              <span>{FARM_DATA.nav.whatsapp[lang]}</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
