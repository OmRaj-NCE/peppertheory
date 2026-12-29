"use client";

import { useRef, type ReactNode } from "react";
import { gsap, useGSAP, PT_EASE } from "./gsap-hooks";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";

interface HeroRevealProps {
  lines: Array<{
    text: string;
    accent?: boolean;
    accentWord?: string;
    className?: string;
  }>;
  className?: string;
  /** Optional graphic underline drawn under accented line */
  showAccentUnderline?: boolean;
  /** Optional trailing element (e.g., subtext or CTAs) rendered with staggered lift */
  children?: ReactNode;
}

/**
 * System 03 — Kinetic Typography Hero Reveal.
 * Splits headlines into masked lines with crisp vertical glide + subtle tilt settle.
 * Fully readable with JS disabled (uses gsap.from rather than CSS opacity:0).
 */
export function HeroReveal({
  lines,
  className,
  showAccentUnderline = true,
  children,
}: HeroRevealProps) {
  const scopeRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useGSAP(
    () => {
      if (reducedMotion) return;

      const tl = gsap.timeline({ defaults: { ease: PT_EASE.glide } });

      tl.from(".pt-hero-line-inner", {
        yPercent: 112,
        rotate: 1.4,
        duration: 0.95,
        stagger: 0.09,
        clearProps: "transform",
      });

      if (showAccentUnderline) {
        tl.fromTo(
          ".pt-hero-underline",
          { scaleX: 0, transformOrigin: "left center" },
          { scaleX: 1, duration: 0.72, ease: PT_EASE.out },
          "-=0.45"
        );
      }

      if (children) {
        tl.from(
          ".pt-hero-stagger",
          {
            y: 26,
            opacity: 0,
            duration: 0.75,
            stagger: 0.08,
            clearProps: "transform,opacity",
          },
          "-=0.5"
        );
      }
    },
    { scope: scopeRef, dependencies: [reducedMotion, showAccentUnderline] }
  );

  return (
    <div ref={scopeRef} className={className}>
      <h1 className="text-hero uppercase text-[#17151D]">
        {lines.map((line, i) => (
          <span key={i} className="block overflow-hidden pb-[0.06em] -mb-[0.06em]">
            <span
              className={cn(
                "pt-hero-line-inner block will-change-transform origin-bottom-left",
                line.className
              )}
            >
              {line.accentWord ? (
                <>
                  {line.text.split(line.accentWord)[0]}
                  <span className="relative inline-block text-editorial-accent normal-case tracking-normal text-[#FF7357] text-[1.09em]">
                    {line.accentWord}
                    {showAccentUnderline && (
                      <span
                        aria-hidden="true"
                        className="pt-hero-underline pointer-events-none absolute -bottom-[0.04em] left-0 right-0 h-[0.08em] rounded-full bg-[#C7F36B]"
                      />
                    )}
                  </span>
                  {line.text.split(line.accentWord)[1]}
                </>
              ) : (
                <span
                  className={cn(
                    line.accent &&
                      "relative inline-block text-editorial-accent normal-case tracking-normal text-[#FF7357] text-[1.09em]"
                  )}
                >
                  {line.text}
                </span>
              )}
            </span>
          </span>
        ))}
      </h1>
      {children}
    </div>
  );
}
