"use client";

import { useEffect, useState } from "react";

interface SectionItem {
  id: string;
  label: string;
}

const SECTIONS: SectionItem[] = [
  { id: "sec-hero", label: "Hero" },
  { id: "sec-varieties", label: "Varieties" },
  { id: "sec-featured", label: "Highlights" },
  { id: "sec-catalogue", label: "Catalogue" },
  { id: "sec-why", label: "Why us" },
  { id: "sec-order", label: "Order" },
  { id: "sec-gallery", label: "Gallery" },
  { id: "sec-guides", label: "Guides" },
  { id: "sec-community", label: "Ratings" },
  { id: "sec-contact", label: "Visit" },
];

/**
 * Quiet editorial right-edge section indicator (01 / 10 dots) visible on xl+ desktop only.
 */
export function SectionRail() {
  const [activeIdx, setActiveIdx] = useState(0);

  useEffect(() => {
    const els = SECTIONS.map((s) => document.getElementById(s.id)).filter(
      (el): el is HTMLElement => Boolean(el)
    );
    if (els.length === 0) return;

    const obs = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (!visible) return;
        const idx = SECTIONS.findIndex((s) => s.id === visible.target.id);
        if (idx >= 0) setActiveIdx(idx);
      },
      { rootMargin: "-25% 0px -45% 0px", threshold: [0.1, 0.35, 0.65] }
    );

    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  const current = SECTIONS[activeIdx] ?? SECTIONS[0];
  const pad = (n: number) => String(n).padStart(2, "0");

  return (
    <aside
      aria-label="Page sections"
      className="pointer-events-none fixed right-2 top-1/2 z-20 hidden -translate-y-1/2 flex-col items-end gap-2 xl:flex"
    >
      <div className="mfh-glass pointer-events-auto rounded-full border border-[var(--border-subtle)] bg-[var(--bg-header)] px-2 py-0.5 font-mono text-[9.5px] font-medium tabular-nums tracking-wider text-[var(--text-secondary)]">
        {pad(activeIdx + 1)}/{pad(SECTIONS.length)}
      </div>

      <div className="pointer-events-auto flex flex-col items-end gap-1.5 pr-1">
        {SECTIONS.map((sec, idx) => {
          const active = idx === activeIdx;
          return (
            <button
              key={sec.id}
              type="button"
              onClick={() =>
                document
                  .getElementById(sec.id)
                  ?.scrollIntoView({ behavior: "smooth", block: "start" })
              }
              aria-label={`Jump to ${sec.label}`}
              className="group flex cursor-pointer items-center gap-2"
            >
              <span
                className={`rounded-full px-2 py-0.5 font-mono text-[10px] uppercase tracking-widest transition-opacity duration-[220ms] ${
                  active
                    ? "border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--accent-green-text)] opacity-100"
                    : "text-[var(--text-muted)] opacity-0 group-hover:bg-[var(--bg-elevated)] group-hover:opacity-100"
                }`}
              >
                {active ? current.label : sec.label}
              </span>
              <span
                className={`block rounded-full transition-transform duration-[220ms] ${
                  active
                    ? "h-2 w-2 bg-[var(--accent-primary)] ring-4 ring-[var(--accent-primary)]/20"
                    : "h-1.5 w-1.5 bg-[var(--border-strong)] group-hover:bg-[var(--text-secondary)]"
                }`}
              />
            </button>
          );
        })}
      </div>
    </aside>
  );
}
