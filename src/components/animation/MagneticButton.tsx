"use client";

import { useRef, type ReactNode } from "react";
import { gsap, useGSAP } from "@/components/animation/gsap-hooks";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";

interface MagneticButtonProps {
  children: ReactNode;
  strength?: number;
  className?: string;
}

/**
 * Wraps any button/link to provide smooth GSAP quickTo magnetic pointer attraction.
 * Automatically disabled on touch-only pointers and when prefers-reduced-motion is enabled.
 */
export function MagneticButton({
  children,
  strength = 0.28,
  className,
}: MagneticButtonProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useGSAP(
    () => {
      const el = containerRef.current;
      if (!el || reducedMotion) return;
      if (!window.matchMedia("(pointer: fine)").matches) return;

      const xTo = gsap.quickTo(el, "x", {
        duration: 0.45,
        ease: "power3.out",
      });
      const yTo = gsap.quickTo(el, "y", {
        duration: 0.45,
        ease: "power3.out",
      });

      const handleMove = (e: PointerEvent) => {
        const rect = el.getBoundingClientRect();
        const relX = e.clientX - (rect.left + rect.width / 2);
        const relY = e.clientY - (rect.top + rect.height / 2);
        xTo(relX * strength);
        yTo(relY * strength);
      };

      const handleLeave = () => {
        xTo(0);
        yTo(0);
      };

      el.addEventListener("pointermove", handleMove);
      el.addEventListener("pointerleave", handleLeave);

      return () => {
        el.removeEventListener("pointermove", handleMove);
        el.removeEventListener("pointerleave", handleLeave);
        gsap.set(el, { clearProps: "x,y" });
      };
    },
    { scope: containerRef, dependencies: [strength, reducedMotion] }
  );

  return (
    <div ref={containerRef} className={cn("inline-flex will-change-transform", className)}>
      {children}
    </div>
  );
}
