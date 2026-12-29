"use client";

import { useRef, type ReactNode } from "react";
import { gsap, useGSAP, PT_EASE } from "./gsap-hooks";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";

interface TextRevealProps {
  children: ReactNode;
  variant?: "mask-up" | "fade-up" | "skew-up";
  delay?: number;
  duration?: number;
  triggerOnce?: boolean;
  className?: string;
}

/**
 * Scroll-triggered editorial text reveal.
 * Content remains completely visible without JS and respects prefers-reduced-motion.
 */
export function TextReveal({
  children,
  variant = "mask-up",
  delay = 0,
  duration = 0.85,
  triggerOnce = true,
  className,
}: TextRevealProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useGSAP(
    () => {
      const wrapper = wrapperRef.current;
      const inner = innerRef.current;
      if (!wrapper || !inner || reducedMotion) return;

      const fromVars =
        variant === "mask-up"
          ? { yPercent: 108, opacity: 0.01 }
          : variant === "skew-up"
            ? { yPercent: 60, skewY: 3.5, opacity: 0 }
            : { y: 28, opacity: 0 };

      const toVars =
        variant === "mask-up"
          ? { yPercent: 0, opacity: 1 }
          : variant === "skew-up"
            ? { yPercent: 0, skewY: 0, opacity: 1 }
            : { y: 0, opacity: 1 };

      gsap.fromTo(inner, fromVars, {
        ...toVars,
        duration,
        delay,
        ease: PT_EASE.glide,
        scrollTrigger: {
          trigger: wrapper,
          start: "top 88%",
          once: triggerOnce,
        },
        clearProps: "transform,opacity",
      });
    },
    { scope: wrapperRef, dependencies: [variant, delay, duration, triggerOnce, reducedMotion] }
  );

  return (
    <div
      ref={wrapperRef}
      className={cn(variant !== "fade-up" && "overflow-hidden", className)}
    >
      <div ref={innerRef} className="will-change-transform">
        {children}
      </div>
    </div>
  );
}
