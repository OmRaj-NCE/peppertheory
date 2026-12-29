import { cn } from "@/lib/utils";

interface SceneFallbackProps {
  className?: string;
}

/**
 * Lightweight CSS/SVG abstract Pepper Theory sculpture fallback.
 * Shown on mobile, reduced-motion, or devices without WebGL support.
 */
export function SceneFallback({ className }: SceneFallbackProps) {
  return (
    <div
      className={cn(
        "relative flex aspect-square w-full items-center justify-center overflow-hidden rounded-[2rem] border border-[#17151D]/10 bg-[#17151D]",
        className
      )}
    >
      <div className="pointer-events-none absolute -top-12 -right-8 h-52 w-52 rounded-full bg-[#FF7357]/35 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-10 -left-10 h-52 w-52 rounded-full bg-[#5265F5]/35 blur-3xl" />
      <svg
        viewBox="0 0 360 360"
        className="relative z-10 h-[78%] w-[78%] animate-pt-float"
        role="img"
        aria-label="Abstract Pepper Theory sculptural graphic"
      >
        <defs>
          <linearGradient id="pt-fallback-coral" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FF967E" />
            <stop offset="100%" stopColor="#FF5A3D" />
          </linearGradient>
          <linearGradient id="pt-fallback-blue" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#7C8CFF" />
            <stop offset="100%" stopColor="#3B4DE0" />
          </linearGradient>
        </defs>
        <circle
          cx="180"
          cy="180"
          r="116"
          fill="none"
          stroke="url(#pt-fallback-blue)"
          strokeWidth="1.8"
          strokeDasharray="10 8"
          opacity="0.7"
        />
        <ellipse
          cx="180"
          cy="180"
          rx="136"
          ry="58"
          fill="none"
          stroke="#C7F36B"
          strokeWidth="2.4"
          transform="rotate(-24 180 180)"
          opacity="0.85"
        />
        <path
          d="M128 248 C118 192, 134 128, 198 118 C248 110, 266 154, 240 190 C218 220, 174 206, 152 248 Z"
          fill="url(#pt-fallback-coral)"
        />
        <ellipse
          cx="198"
          cy="94"
          rx="28"
          ry="13"
          fill="#C7F36B"
          transform="rotate(-22 198 94)"
        />
        <circle cx="272" cy="116" r="14" fill="#E9B8D0" opacity="0.92" />
        <rect
          x="74"
          y="214"
          width="30"
          height="30"
          rx="8"
          fill="#5265F5"
          transform="rotate(18 89 229)"
        />
      </svg>
      <span className="eyebrow absolute bottom-5 left-5 text-[#F5F0E8]/55">
        Pepper × Theory Sculpture
      </span>
    </div>
  );
}
