"use client";

import { useEffect, useRef } from "react";
import { SwimFishGlyph } from "./BrandGlyphs";

/**
 * Calm waterline scroll tracker tucked along the bottom rim of the navbar.
 * Drives GPU-only transform updates inside rAF (zero React re-renders, zero layout reflow,
 * zero endless idle animations, and static under prefers-reduced-motion).
 */
export function ScrollFishPondBar() {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const fishWrapRef = useRef<HTMLDivElement | null>(null);
  const barRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    let rafId = 0;

    const update = () => {
      rafId = 0;
      const track = trackRef.current;
      const fishWrap = fishWrapRef.current;
      const bar = barRef.current;
      if (!track || !fishWrap || !bar) return;

      if (mq.matches) {
        track.style.transform = "scaleX(0)";
        fishWrap.style.transform = "translate3d(0, -50%, 0)";
        return;
      }

      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0;
      const maxTravel = Math.max(0, bar.clientWidth - 48);

      track.style.transform = `scaleX(${progress.toFixed(4)})`;
      fishWrap.style.transform = `translate3d(${(progress * maxTravel).toFixed(1)}px, -50%, 0)`;
    };

    const schedule = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });
    mq.addEventListener("change", update);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      mq.removeEventListener("change", update);
    };
  }, []);

  return (
    <div
      ref={barRef}
      aria-hidden="true"
      className="pointer-events-none relative h-[18px] w-full overflow-hidden border-t border-[var(--waterline-border)] bg-[var(--waterline-bg)]"
    >
      <div
        ref={trackRef}
        style={{ transform: "scaleX(0)" }}
        className="mfh-water-track absolute inset-y-0 left-0 w-full origin-left"
      />

      <div className="mfh-water-ripple absolute inset-x-0 top-0 h-[1.5px]" />

      <div
        ref={fishWrapRef}
        style={{ transform: "translate3d(0, -50%, 0)" }}
        className="absolute left-2 top-1/2 flex items-center"
      >
        <div className="mr-0.5 flex items-center gap-[3px] opacity-75">
          <span className="h-[3px] w-[3px] rounded-full bg-sky-300/80" />
          <span className="h-[4px] w-[4px] rounded-full border border-white/60 bg-sky-200/40" />
          <span className="h-[2.5px] w-[2.5px] rounded-full bg-white/75" />
        </div>

        <SwimFishGlyph className="h-[15px] w-[29px] sm:h-[16px] sm:w-[32px]" />
      </div>
    </div>
  );
}
