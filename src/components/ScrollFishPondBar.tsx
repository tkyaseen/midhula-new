"use client";

import { motion, useScroll, useSpring, useTransform } from "motion/react";
import { SwimFishGlyph } from "./BrandGlyphs";

/**
 * Animated waterline scroll progress bar tucked neatly along the bottom rim of the navbar.
 * Replaces a plain colored progress line with a shimmering water current and a 2D fish swimming right
 * with trailing oxygen bubbles.
 */
export function ScrollFishPondBar() {
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  // Clamp travel range slightly so the fish stays fully visible at top and bottom of the page
  const fishLeft = useTransform(smoothProgress, [0, 1], ["1.5%", "96.5%"]);
  const bubbleOpacity = useTransform(smoothProgress, [0, 0.04, 1], [0.25, 0.9, 1]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none relative h-[18px] w-full overflow-hidden border-t border-[var(--waterline-border)] bg-[var(--waterline-bg)]"
    >
      {/* Subtle animated water surface caustic trail filling up to current scroll position */}
      <motion.div
        style={{ scaleX: smoothProgress }}
        className="mfh-water-track absolute inset-y-0 left-0 w-full origin-left"
      />

      {/* Crisp shimmering top wave hairline */}
      <div className="mfh-water-ripple absolute inset-x-0 top-0 h-[1.5px]" />

      {/* Swimming 2D fish & trailing O2 micro-bubbles */}
      <motion.div
        style={{ left: fishLeft }}
        className="absolute top-1/2 flex -translate-x-1/2 -translate-y-1/2 items-center"
      >
        <motion.div
          style={{ opacity: bubbleOpacity }}
          className="mr-0.5 flex items-center gap-[3px]"
        >
          <span className="mfh-trail-bubble h-[3px] w-[3px] rounded-full bg-sky-300/80" />
          <span
            className="mfh-trail-bubble h-[4px] w-[4px] rounded-full border border-white/60 bg-sky-200/40"
            style={{ animationDelay: "0.35s" }}
          />
          <span
            className="mfh-trail-bubble h-[2.5px] w-[2.5px] rounded-full bg-white/75"
            style={{ animationDelay: "0.7s" }}
          />
        </motion.div>

        <SwimFishGlyph className="h-[15px] w-[29px] drop-shadow-[0_1px_5px_rgba(225,29,156,0.45)] sm:h-[16px] sm:w-[32px]" />
      </motion.div>
    </div>
  );
}
