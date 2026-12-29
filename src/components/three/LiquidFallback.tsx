import { cn } from "@/lib/utils";

interface LiquidFallbackProps {
  accentHex?: string;
  className?: string;
}

/**
 * High-craft optical CSS/SVG water-droplet & liquid-glass fallback.
 * Rendered on mobile (<768px), prefers-reduced-motion, or non-WebGL browsers.
 * Zero cartoon bubbles — uses soft studio caustics, specular glass rims, and calm depth.
 */
export function LiquidFallback({
  accentHex = "#5265F5",
  className,
}: LiquidFallbackProps) {
  return (
    <div
      className={cn(
        "relative flex aspect-[4/3] w-full items-center justify-center overflow-hidden rounded-[2rem] border border-[#F5F0E8]/12 bg-[#121018] sm:aspect-square lg:aspect-[5/4]",
        className
      )}
      role="img"
      aria-label="Floating translucent water droplets and liquid glass composition"
    >
      {/* Ambient diffused refraction pools behind the glass */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-10 left-[8%] h-56 w-56 rounded-full opacity-35 blur-[80px] transition-colors duration-700"
        style={{ backgroundColor: accentHex }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-[6%] h-60 w-60 rounded-full bg-[#FF7357]/28 blur-[90px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[35%] right-[24%] h-40 w-40 rounded-full bg-[#C7F36B]/18 blur-[75px]"
      />

      {/* Primary organic liquid-glass droplet */}
      <div
        aria-hidden="true"
        className="relative z-10 h-44 w-44 sm:h-56 sm:w-56 animate-pt-liquid-morph"
        style={{
          borderRadius: "46% 54% 58% 42% / 44% 48% 52% 56%",
          background:
            "radial-gradient(circle at 30% 24%, rgba(255,255,255,0.62) 0%, rgba(255,255,255,0.16) 18%, rgba(245,240,232,0.06) 44%, rgba(23,21,29,0.22) 78%, rgba(255,255,255,0.22) 100%)",
          boxShadow:
            "inset 0 2px 18px rgba(255,255,255,0.42), inset -12px -18px 34px rgba(82,101,245,0.24), inset 14px -10px 30px rgba(255,115,87,0.2), 0 32px 64px -20px rgba(0,0,0,0.68)",
          border: "1px solid rgba(255,255,255,0.28)",
          backdropFilter: "blur(10px)",
        }}
      >
        {/* Crisp top-left optical specular highlight */}
        <span
          className="absolute left-[18%] top-[14%] h-6 w-14 -rotate-[28deg] rounded-full bg-white/55 blur-[2px]"
        />
        <span
          className="absolute right-[18%] bottom-[16%] h-3.5 w-8 -rotate-[32deg] rounded-full bg-[#C7F36B]/45 blur-[3px]"
        />
      </div>

      {/* Secondary upper-right suspended droplet */}
      <div
        aria-hidden="true"
        className="absolute right-[14%] top-[16%] z-20 h-16 w-16 sm:h-20 sm:w-20 rounded-full animate-pt-float-slow-alt"
        style={{
          background:
            "radial-gradient(circle at 32% 28%, rgba(255,255,255,0.72) 0%, rgba(255,255,255,0.14) 24%, rgba(255,115,87,0.12) 66%, rgba(255,255,255,0.26) 100%)",
          boxShadow:
            "inset 0 1px 10px rgba(255,255,255,0.5), 0 18px 36px -14px rgba(0,0,0,0.65)",
          border: "1px solid rgba(255,255,255,0.26)",
        }}
      >
        <span className="absolute left-[22%] top-[18%] h-2.5 w-5 -rotate-[30deg] rounded-full bg-white/70 blur-[1px]" />
      </div>

      {/* Lower-left frosted glass pebble */}
      <div
        aria-hidden="true"
        className="absolute bottom-[16%] left-[12%] z-20 h-14 w-20 sm:h-16 sm:w-24 rounded-full -rotate-[18deg] animate-pt-float"
        style={{
          background:
            "radial-gradient(circle at 30% 24%, rgba(255,255,255,0.48) 0%, rgba(233,184,208,0.16) 40%, rgba(82,101,245,0.18) 80%, rgba(255,255,255,0.18) 100%)",
          boxShadow:
            "inset 0 1px 12px rgba(255,255,255,0.38), 0 18px 32px -16px rgba(0,0,0,0.6)",
          border: "1px solid rgba(255,255,255,0.2)",
        }}
      />

      {/* Micro optical bead */}
      <div
        aria-hidden="true"
        className="absolute bottom-[28%] right-[20%] z-20 h-6 w-6 rounded-full"
        style={{
          background:
            "radial-gradient(circle at 32% 28%, rgba(255,255,255,0.9), rgba(199,243,107,0.35) 55%, rgba(255,255,255,0.15) 100%)",
          border: "1px solid rgba(255,255,255,0.4)",
          boxShadow: "0 8px 18px -6px rgba(0,0,0,0.6)",
        }}
      />

      {/* Delicate concentric ripple ring */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-[14%] rounded-full border border-[#F5F0E8]/8"
      />
    </div>
  );
}
