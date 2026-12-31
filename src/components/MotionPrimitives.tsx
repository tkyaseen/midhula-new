"use client";

import type { ReactNode } from "react";
import { useEffect, useRef, useState } from "react";

interface RevealBlockProps {
  children: ReactNode;
  className?: string;
}

/**
 * Lightweight IntersectionObserver reveal wrapper (opacity always starts 1 so
 * content is never trapped invisible, with zero scroll listeners or Motion overhead).
 */
export function RevealBlock({ children, className = "" }: RevealBlockProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setVisible(true);
          obs.disconnect();
        }
      },
      { threshold: 0.05 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      data-visible={visible ? "true" : "false"}
      className={`mfh-reveal ${className}`}
    >
      {children}
    </div>
  );
}
