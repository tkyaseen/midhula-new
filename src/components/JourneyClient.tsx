"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState, useEffect } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { ArrowRight } from "lucide-react";
import { FARM_DATA, buildWhatsAppUrl } from "@/data/farmData";
import { WhatsAppGlyph as MessageCircle } from "./BrandGlyphs";
import { useStore } from "./StoreProvider";

export function JourneyClient() {
  const { lang } = useStore();
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  const lineScale = useTransform(scrollYProgress, [0, 1], [0.05, 1]);

  return (
    <div ref={sectionRef} className="mfh-ambient-canvas py-10 sm:py-16">
      <div className="mfh-container">
        <div className="max-w-3xl">
          <h1 className="font-[family-name:var(--font-heading)] text-[clamp(1.9rem,4vw,3.4rem)] font-bold leading-tight text-[var(--text-primary)]">
            {FARM_DATA.journey.heading[lang]}
          </h1>
          <p className="mt-3 text-[15.5px] leading-relaxed text-[var(--text-muted)]">
            {FARM_DATA.journey.intro[lang]}
          </p>
        </div>

        {/* Scroll-linked timeline rail */}
        <div className="relative mt-12 flex gap-6 sm:gap-10">
          <div
            aria-hidden="true"
            className="relative hidden w-[3.5px] shrink-0 overflow-hidden rounded-full bg-[var(--border-strong)] sm:block"
          >
            <motion.div
              style={{ scaleY: reducedMotion ? 1 : lineScale }}
              className="h-full w-full origin-top bg-gradient-to-b from-[#9be15d] via-[#16a34a] to-[#0ea5e9]"
            />
          </div>

          <div className="flex-1 space-y-16 sm:space-y-24">
            {FARM_DATA.journey.steps.map((step, idx) => (
              <motion.article
                key={step.id}
                initial={reducedMotion ? false : { opacity: 1, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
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
                    sizes="(max-width: 1023px) 94vw, 56vw"
                    className="object-cover"
                  />
                  <span className="absolute bottom-3 left-3 rounded-full bg-black/75 px-3 py-1 text-xs font-medium text-white backdrop-blur-sm">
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
              </motion.article>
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
              className="mfh-btn inline-flex h-11 items-center gap-1.5 rounded-full border border-[var(--border-strong)] px-4.5 text-[13.5px] font-medium text-[var(--text-primary)] hover:border-[var(--accent-primary)]"
            >
              <span>{lang === "ml" ? "കാറ്റലോഗ്" : "Browse catalogue"}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href={buildWhatsAppUrl(FARM_DATA.hero.defaultWhatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="mfh-pill-primary inline-flex h-11 items-center gap-2 rounded-full px-5 text-[13.5px] font-semibold"
            >
              <MessageCircle className="h-4 w-4" />
              <span>{FARM_DATA.nav.whatsapp[lang]}</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
