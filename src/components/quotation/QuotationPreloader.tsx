"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";

interface QuotationPreloaderProps {
  onDone?: () => void;
}

/**
 * Quotation-only lightweight CSS/SVG glass-droplet entrance.
 * Zero video downloads, auto-dismisses swiftly, instant Skip button,
 * and skips automatically when prefers-reduced-motion is enabled.
 */
export function QuotationPreloader({ onDone }: QuotationPreloaderProps) {
  const reducedMotion = useReducedMotion();
  const [visible, setVisible] = useState(true);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    if (reducedMotion) {
      queueMicrotask(() => {
        setVisible(false);
        onDone?.();
      });
      return;
    }

    const exitTimer = window.setTimeout(() => setExiting(true), 1550);
    const hideTimer = window.setTimeout(() => {
      setVisible(false);
      onDone?.();
    }, 2050);

    return () => {
      window.clearTimeout(exitTimer);
      window.clearTimeout(hideTimer);
    };
  }, [reducedMotion, onDone]);

  const skip = () => {
    setExiting(true);
    window.setTimeout(() => {
      setVisible(false);
      onDone?.();
    }, 260);
  };

  if (!visible) return null;

  return (
    <div
      role="dialog"
      aria-label="Opening Pepper Theory Quotation Studio"
      className={`fixed inset-0 z-[110] flex flex-col items-center justify-center overflow-hidden bg-[#17151D] px-6 text-center text-[#F5F0E8] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        exiting ? "opacity-0 scale-[1.03] pointer-events-none" : "opacity-100 scale-100"
      }`}
    >
      {/* Refracted brand glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute h-80 w-80 rounded-full bg-[#5265F5]/22 blur-[110px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute translate-x-20 translate-y-14 h-64 w-64 rounded-full bg-[#FF7357]/20 blur-[100px]"
      />

      {/* Expanding water ripple */}
      <div className="relative flex items-center justify-center">
        <span
          aria-hidden="true"
          className="absolute h-40 w-40 rounded-full border border-[#C7F36B]/40 animate-pt-water-ripple"
        />
        <span
          aria-hidden="true"
          className="absolute h-32 w-32 rounded-full border border-[#F5F0E8]/30 animate-pt-water-ripple"
          style={{ animationDelay: "0.35s" }}
        />

        {/* Floating translucent glass droplet */}
        <div
          aria-hidden="true"
          className="relative z-10 h-28 w-28 sm:h-32 sm:w-32 animate-pt-liquid-morph"
          style={{
            borderRadius: "46% 54% 58% 42% / 44% 48% 52% 56%",
            background:
              "radial-gradient(circle at 30% 24%, rgba(255,255,255,0.72) 0%, rgba(199,243,107,0.22) 26%, rgba(82,101,245,0.22) 56%, rgba(255,115,87,0.22) 84%, rgba(255,255,255,0.28) 100%)",
            boxShadow:
              "inset 0 2px 18px rgba(255,255,255,0.48), 0 28px 60px -16px rgba(0,0,0,0.75)",
            border: "1px solid rgba(255,255,255,0.34)",
          }}
        >
          <span className="absolute left-[20%] top-[16%] h-4 w-9 -rotate-[28deg] rounded-full bg-white/75 blur-[1px]" />
        </div>
      </div>

      <p className="eyebrow relative z-10 mt-10 text-[#C7F36B]">
        Pepper Theory · Quotation Studio
      </p>
      <h2 className="relative z-10 mt-4 max-w-2xl font-display text-2xl sm:text-4xl font-bold uppercase tracking-[-0.03em] text-[#F5F0E8]">
        Let&apos;s put a number on your next{" "}
        <span className="text-editorial-accent normal-case tracking-normal text-[#FF7357]">
          big idea.
        </span>
      </h2>
      <p className="relative z-10 mt-3 max-w-md text-sm text-[#F5F0E8]/68">
        Tell us what you&apos;re building. We&apos;ll shape a clear, transparent
        service plan around your business.
      </p>

      <button
        type="button"
        onClick={skip}
        className="relative z-10 mt-8 rounded-full border border-[#F5F0E8]/24 px-5 py-2 font-display text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-[#F5F0E8]/80 transition-colors hover:bg-[#F5F0E8] hover:text-[#17151D]"
      >
        Skip Animation
      </button>
    </div>
  );
}
