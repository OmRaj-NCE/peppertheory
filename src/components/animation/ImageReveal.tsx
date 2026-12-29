"use client";

import { useRef, type ReactNode } from "react";
import { gsap, useGSAP, PT_EASE } from "./gsap-hooks";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";

interface ImageRevealProps {
  children: ReactNode;
  direction?: "up" | "left" | "scale";
  delay?: number;
  className?: string;
}

/**
 * Editorial clip-path image/media reveal with subtle inner settle.
 */
export function ImageReveal({
  children,
  direction = "up",
  delay = 0,
  className,
}: ImageRevealProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useGSAP(
    () => {
      const wrap = wrapRef.current;
      const inner = innerRef.current;
      if (!wrap || !inner || reducedMotion) return;

      const fromClip =
        direction === "left"
          ? "inset(0% 100% 0% 0%)"
          : direction === "scale"
            ? "inset(6% 6% 6% 6% round 28px)"
            : "inset(100% 0% 0% 0%)";

      const tl = gsap.timeline({
        delay,
        scrollTrigger: {
          trigger: wrap,
          start: "top 86%",
          once: true,
        },
      });

      tl.fromTo(
        wrap,
        { clipPath: fromClip },
        {
          clipPath: "inset(0% 0% 0% 0%)",
          duration: 1,
          ease: PT_EASE.glide,
          clearProps: "clipPath",
        }
      ).fromTo(
        inner,
        { scale: 1.09 },
        {
          scale: 1,
          duration: 1.15,
          ease: PT_EASE.glide,
          clearProps: "transform",
        },
        0
      );
    },
    { scope: wrapRef, dependencies: [direction, delay, reducedMotion] }
  );

  return (
    <div ref={wrapRef} className={cn("overflow-hidden will-change-[clip-path]", className)}>
      <div ref={innerRef} className="h-full w-full will-change-transform">
        {children}
      </div>
    </div>
  );
}
