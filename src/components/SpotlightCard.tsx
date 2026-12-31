"use client";

import type { PointerEvent, ReactNode } from "react";

interface SpotlightCardProps {
  children: ReactNode;
  className?: string;
  spotColor?: string;
}

/**
 * Frosted glass Bento card with pointer-tracking radial sheen.
 * Updates CSS custom properties directly on pointermove so hovering causes zero React re-renders.
 */
export function SpotlightCard({
  children,
  className = "",
  spotColor,
}: SpotlightCardProps) {
  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--spot-x", `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty("--spot-y", `${e.clientY - rect.top}px`);
  };

  return (
    <div
      onPointerMove={handlePointerMove}
      style={
        spotColor
          ? ({ "--spot-color": spotColor } as React.CSSProperties)
          : undefined
      }
      className={`mfh-spotlight mfh-glass-card rounded-[22px] transition-all duration-300 hover:border-[var(--glass-border-strong)] ${className}`}
    >
      {children}
    </div>
  );
}
