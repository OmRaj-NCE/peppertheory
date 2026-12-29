"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, type ReactNode } from "react";
import { gsap, PT_EASE } from "./gsap-hooks";
import { useReducedMotion } from "@/hooks/useReducedMotion";

/**
 * System 10 (Part A) — Lightweight App Router Page Transition.
 * Runs a crisp top brand-colour progress pulse and soft lift settle on route changes
 * without delaying navigation or trapping browser history.
 */
export function PageTransition({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const barRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const firstRender = useRef(true);

  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    if (reducedMotion) return;

    const bar = barRef.current;
    const content = contentRef.current;

    if (bar) {
      gsap.killTweensOf(bar);
      gsap.fromTo(
        bar,
        { scaleX: 0, opacity: 1, transformOrigin: "left center" },
        {
          scaleX: 1,
          duration: 0.48,
          ease: PT_EASE.out,
          onComplete: () => {
            gsap.to(bar, { opacity: 0, duration: 0.25 });
          },
        }
      );
    }

    if (content) {
      gsap.killTweensOf(content);
      gsap.fromTo(
        content,
        { opacity: 0.72, y: 12 },
        {
          opacity: 1,
          y: 0,
          duration: 0.45,
          ease: PT_EASE.out,
          clearProps: "transform,opacity",
        }
      );
    }
  }, [pathname, reducedMotion]);

  return (
    <>
      <div
        ref={barRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 z-[90] h-[3px] origin-left scale-x-0 bg-gradient-to-r from-[#FF7357] via-[#C7F36B] to-[#5265F5] opacity-0"
      />
      <div ref={contentRef} className="will-change-transform">
        {children}
      </div>
    </>
  );
}
