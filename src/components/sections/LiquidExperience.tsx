"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { HOMEPAGE_CAPABILITIES } from "@/data/homepage";
import { LiquidGlassSceneLazy } from "@/components/three/LiquidGlassSceneLazy";
import { TextReveal } from "@/components/animation/TextReveal";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";

const CAP_HEX: Record<string, string> = {
  blue: "#5265F5",
  coral: "#FF7357",
  lime: "#C7F36B",
  pink: "#E9B8D0",
};

interface Ripple {
  id: number;
  x: number;
  y: number;
}

/**
 * Signature Pepper Theory Homepage Section — Liquid Glass & Water Droplets Experience.
 * Completely independent of scroll position: normal scrolling glides straight past naturally.
 */
export function LiquidExperience() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [ripples, setRipples] = useState<Ripple[]>([]);
  const nextRippleId = useRef(0);
  const lastRippleAt = useRef(0);
  const reducedMotion = useReducedMotion();

  const activeCap = HOMEPAGE_CAPABILITIES[activeIdx];
  const accentHex = CAP_HEX[activeCap.accent] ?? "#5265F5";

  const spawnRipple = (e: React.PointerEvent<HTMLDivElement>, force = false) => {
    if (reducedMotion) return;
    const now = Date.now();
    if (!force && now - lastRippleAt.current < 480) return;
    lastRippleAt.current = now;

    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const id = ++nextRippleId.current;

    setRipples((prev) => [...prev.slice(-3), { id, x, y }]);
    window.setTimeout(() => {
      setRipples((prev) => prev.filter((r) => r.id !== id));
    }, 1500);
  };

  return (
    <section
      id="creativity-meets-technology"
      data-nav-theme="dark"
      className="relative overflow-hidden bg-[#17151D] py-20 text-[#F5F0E8] sm:py-24 lg:py-28 pt-noise pt-noise-dark"
    >
      {/* Subtle organic atmospheric wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-[-8%] top-[18%] h-[26rem] w-[26rem] rounded-full opacity-16 blur-[130px] transition-colors duration-700"
        style={{ backgroundColor: accentHex }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-[-8%] right-[4%] h-[24rem] w-[24rem] rounded-full bg-[#FF7357]/12 blur-[130px]"
      />

      <div className="pt-container relative z-10">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-10">
          {/* Left: Editorial Copy & 4 Capability Connections */}
          <div className="lg:col-span-6">
            <TextReveal variant="mask-up">
              <div className="mb-5 inline-flex items-center gap-2.5 rounded-full border border-[#F5F0E8]/16 bg-[#F5F0E8]/[0.05] px-4 py-1.5 backdrop-blur-md">
                <span
                  className="h-2 w-2 rounded-full transition-colors duration-500"
                  style={{ backgroundColor: accentHex }}
                  aria-hidden="true"
                />
                <span className="eyebrow text-[#F5F0E8]/85">
                  Fluid Craft × Intelligent Tech
                </span>
              </div>
            </TextReveal>

            <TextReveal variant="skew-up" delay={0.05}>
              <h2 className="text-display-lg uppercase text-[#F5F0E8]">
                Creativity meets technology. Ideas create{" "}
                <span
                  className="text-editorial-accent normal-case tracking-normal text-[1.14em] transition-colors duration-500"
                  style={{ color: accentHex }}
                >
                  impact.
                </span>
              </h2>
            </TextReveal>

            <TextReveal variant="fade-up" delay={0.12}>
              <p className="mt-6 max-w-xl text-base sm:text-lg leading-relaxed text-[#F5F0E8]/74">
                We combine bold creative thinking, intelligent technology and
                strategic execution to build digital experiences that move
                businesses forward.
              </p>
            </TextReveal>

            {/* 4 Liquid-Glass Capability Links — gently tint the refraction atmosphere */}
            <div className="mt-9 grid gap-2.5 sm:grid-cols-2">
              {HOMEPAGE_CAPABILITIES.map((cap, idx) => {
                const isActive = idx === activeIdx;
                const hex = CAP_HEX[cap.accent] ?? "#5265F5";
                return (
                  <Link
                    key={cap.number}
                    href={cap.href}
                    onMouseEnter={() => setActiveIdx(idx)}
                    onFocus={() => setActiveIdx(idx)}
                    className={cn(
                      "group flex items-center justify-between rounded-2xl border px-4 py-3.5 transition-all duration-300 backdrop-blur-md",
                      isActive
                        ? "border-[#F5F0E8]/28 bg-[#F5F0E8]/[0.1] text-[#F5F0E8]"
                        : "border-[#F5F0E8]/10 bg-[#F5F0E8]/[0.03] text-[#F5F0E8]/78 hover:border-[#F5F0E8]/24 hover:bg-[#F5F0E8]/[0.08]"
                    )}
                  >
                    <span className="flex items-center gap-3 min-w-0">
                      <span
                        className="h-2.5 w-2.5 shrink-0 rounded-full transition-transform duration-300 group-hover:scale-125"
                        style={{ backgroundColor: hex }}
                        aria-hidden="true"
                      />
                      <span className="truncate font-display text-xs sm:text-[0.8rem] font-semibold uppercase tracking-[0.08em]">
                        {cap.title}
                      </span>
                    </span>
                    <ArrowUpRight
                      className="h-4 w-4 shrink-0 opacity-60 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100"
                      aria-hidden="true"
                    />
                  </Link>
                );
              })}
            </div>

            <p className="mt-5 text-xs text-[#F5F0E8]/48">
              Hover a capability or move over the glass sculpture to shift light &amp; ripples.
            </p>
          </div>

          {/* Right: Optical Liquid-Glass & Water Droplets Stage */}
          <div className="lg:col-span-6">
            <div
              onPointerMove={(e) => spawnRipple(e, false)}
              onPointerDown={(e) => spawnRipple(e, true)}
              className="relative overflow-hidden rounded-[2rem]"
            >
              <LiquidGlassSceneLazy accentHex={accentHex} />

              {/* Delicate water-ripple pointer rings */}
              {ripples.map((r) => (
                <span
                  key={r.id}
                  aria-hidden="true"
                  className="pointer-events-none absolute z-30 h-28 w-28 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#F5F0E8]/45 animate-pt-water-ripple"
                  style={{ left: r.x, top: r.y }}
                />
              ))}

              {/* Subtle bottom caption bar */}
              <div className="pointer-events-none absolute inset-x-4 bottom-4 z-20 flex items-center justify-between rounded-full border border-[#F5F0E8]/14 bg-[#17151D]/62 px-4 py-2 backdrop-blur-md">
                <span className="eyebrow text-[#F5F0E8]/80">
                  {activeCap.number} · {activeCap.title}
                </span>
                <span
                  className="h-2 w-2 rounded-full transition-colors duration-500"
                  style={{ backgroundColor: accentHex }}
                  aria-hidden="true"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
