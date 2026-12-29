"use client";

import { useRef, type ReactNode } from "react";
import { gsap, useGSAP } from "./gsap-hooks";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";

interface ScrollParallaxProps {
  children: ReactNode;
  /** Vertical travel distance in pixels across the viewport (-120 to 120 recommended) */
  yOffset?: number;
  /** Optional subtle rotation shift in degrees */
  rotate?: number;
  /** Optional scale target */
  scaleTo?: number;
  className?: string;
}

/**
 * System 05 — Scroll-Parallax Depth Experience.
 * GPU-only transform interpolation tied to ScrollTrigger scrub.
 * Automatically halved on small screens and disabled under prefers-reduced-motion.
 */
export function ScrollParallax({
  children,
  yOffset = -56,
  rotate = 0,
  scaleTo = 1,
  className,
}: ScrollParallaxProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useGSAP(
    () => {
      const el = ref.current;
      if (!el || reducedMotion) return;

      const isMobile = window.innerWidth < 768;
      const factor = isMobile ? 0.45 : 1;

      gsap.fromTo(
        el,
        {
          y: -yOffset * 0.4 * factor,
          rotate: -rotate * 0.5 * factor,
          scale: 1,
        },
        {
          y: yOffset * 0.6 * factor,
          rotate: rotate * 0.5 * factor,
          scale: isMobile ? 1 : scaleTo,
          ease: "none",
          scrollTrigger: {
            trigger: el,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        }
      );
    },
    { scope: ref, dependencies: [yOffset, rotate, scaleTo, reducedMotion] }
  );

  return (
    <div ref={ref} className={cn("will-change-transform", className)}>
      {children}
    </div>
  );
}
