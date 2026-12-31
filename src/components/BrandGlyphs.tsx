import type { SVGProps } from "react";

export function InstagramGlyph(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.85}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <rect width="18" height="18" x="3" y="3" rx="4.5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

/**
 * Recognisable WhatsApp chat-tail bubble with phone handset cutout.
 * Inherits currentColor so it renders crisply on both bright primary pills and dark outlined buttons.
 */
export function WhatsAppGlyph(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      {...props}
    >
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.87 9.87 0 0 0 4.79 1.22h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2Zm0 18.18h-.01a8.2 8.2 0 0 1-4.19-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.18 8.18 0 0 1-1.26-4.41c0-4.54 3.7-8.24 8.25-8.24 2.2 0 4.27.86 5.82 2.42a8.18 8.18 0 0 1 2.41 5.83c0 4.54-3.7 8.24-8.23 8.24Zm4.52-6.17c-.25-.12-1.47-.72-1.7-.81-.23-.08-.39-.12-.56.12-.16.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-2-1.23-.74-.66-1.24-1.47-1.38-1.72-.14-.25-.02-.38.11-.5.11-.11.25-.29.37-.43.12-.14.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.77-1.84-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.23.25-.87.85-.87 2.07 0 1.22.89 2.4 1.01 2.57.12.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.14-1.18-.06-.1-.23-.17-.48-.29Z" />
    </svg>
  );
}

/**
 * Iconic oxygen-filled tied fish packing poly-bag used across Kerala ornamental fish farms.
 * Crisp at 16-24px: flared tied knot neck, plump rounded pouch, waterline curve, O2 bubbles & tiny fish.
 */
export function FishBagIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.7}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      {/* Flared top neck ears + twist tie */}
      <path d="M9.5 3.2 11 5.8h2l1.5-2.6" />
      <path d="M9.6 5.8h4.8" strokeWidth={1.9} />
      {/* Inflated rounded poly-bag body */}
      <path d="M10.4 6.1C7.1 7.6 5 10.6 5 14.2 5 18.6 7.8 21 12 21s7-2.4 7-6.8c0-3.6-2.1-6.6-5.4-8.1" />
      {/* Calm waterline meniscus */}
      <path
        d="M5.6 13.4c2.1-1 4.2 1 6.4 0s4.3-1 6.4 0"
        strokeWidth={1.3}
        opacity={0.78}
      />
      {/* Tiny oxygen bubbles in upper dome */}
      <circle cx="9.8" cy="9.9" r="0.7" fill="currentColor" stroke="none" opacity={0.85} />
      <circle cx="13.7" cy="8.9" r="0.55" fill="currentColor" stroke="none" opacity={0.65} />
      {/* Small fish silhouette inside water */}
      <path
        d="M9.6 16.9c1.2-1.3 3.2-1.3 4.5 0-1.3 1.3-3.3 1.3-4.5 0Z"
        fill="currentColor"
        stroke="none"
      />
      <path
        d="M9.7 16.9 7.8 15.6v2.6l1.9-1.3Z"
        fill="currentColor"
        stroke="none"
      />
    </svg>
  );
}

/**
 * Delicate concentric pond ripple mark for journey and water accents.
 */
export function PondRippleIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.7}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <ellipse cx="12" cy="14" rx="9" ry="4.8" opacity={0.55} />
      <ellipse cx="12" cy="14" rx="5.2" ry="2.6" />
      <path d="M12 13.4c0-3 2.5-6.2 2.5-6.2s-2.5.4-2.5 3.1c0-2.7-2.5-3.1-2.5-3.1s2.5 3.2 2.5 6.2Z" fill="currentColor" stroke="none" opacity={0.9} />
    </svg>
  );
}

/**
 * Expressive 2D swimming ornamental fish used inside the navbar waterline scroll tracker.
 * Uses CSS class `mfh-swim-tail` so its caudal fin gently sways as it travels rightwards.
 */
export function SwimFishGlyph({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 46 24"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <linearGradient id="mfh-swim-body" x1="12" y1="12" x2="38" y2="12" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#16a34a" />
          <stop offset="55%" stopColor="#9be15d" />
          <stop offset="100%" stopColor="#f082c4" />
        </linearGradient>
        <linearGradient id="mfh-swim-tail" x1="1" y1="12" x2="18" y2="12" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#ab1076" stopOpacity="0.9" />
          <stop offset="55%" stopColor="#16a34a" />
          <stop offset="100%" stopColor="#9be15d" />
        </linearGradient>
        <linearGradient id="mfh-swim-fin" x1="16" y1="4" x2="30" y2="12" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.75" />
          <stop offset="100%" stopColor="#9be15d" stopOpacity="0.9" />
        </linearGradient>
      </defs>

      {/* Flowing betta/guppy tail fin with gentle wag */}
      <g className="mfh-swim-tail" style={{ transformOrigin: "17px 12px" }}>
        <path
          d="M17.5 12C11.5 6.8 5.2 4.5 2.5 5.4c1.6 2.8 1.6 10.4 0 13.2 2.7.9 9-1.4 15-6.6Z"
          fill="url(#mfh-swim-tail)"
        />
        <path
          d="M15.5 12C10.8 9.2 6.5 8 4 8.2M15.5 12c-4.7 2.8-9 4-11.5 3.8"
          stroke="rgba(255,255,255,0.38)"
          strokeWidth={0.8}
          strokeLinecap="round"
        />
      </g>

      {/* Dorsal crest */}
      <path
        d="M19 8.2c2.5-3.6 7-4.5 10.4-1.4-2.2 1.2-5 1.9-10.4 1.4Z"
        fill="url(#mfh-swim-fin)"
      />

      {/* Anal bottom fin */}
      <path
        d="M19.5 15.8c1.9 3.2 5.4 3.9 8.2 1.6-2-.8-4.5-1.4-8.2-1.6Z"
        fill="#0ea5e9"
        opacity={0.82}
      />

      {/* Sleek body facing right */}
      <path
        d="M16.5 12c3.2-4.6 10.4-6.2 16.5-3.7 3.1 1.2 5.6 2.7 6.8 3.7-1.2 1-3.7 2.5-6.8 3.7-6.1 2.5-13.3.9-16.5-3.7Z"
        fill="url(#mfh-swim-body)"
      />

      {/* Glossy water highlight */}
      <path
        d="M21 9.5c4.5-1.5 10-1 14 1.2"
        stroke="rgba(255,255,255,0.52)"
        strokeWidth={1.1}
        strokeLinecap="round"
      />

      {/* Tiny pectoral fin */}
      <path
        d="M27.2 13.4c-1.8 1-2.8 2.4-2.5 3.6 1.5-.3 3.2-1.4 3.8-2.9"
        fill="rgba(255,255,255,0.4)"
      />

      {/* Eye */}
      <circle cx="34.2" cy="11.3" r="1.45" fill="#09080c" />
      <circle cx="34.7" cy="10.9" r="0.5" fill="#ffffff" />
    </svg>
  );
}
