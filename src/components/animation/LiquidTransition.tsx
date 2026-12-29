"use client";

import { useRef } from "react";
import { gsap } from "./gsap-hooks";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";

interface LiquidTransitionProps {
  topColor?: string;
  bottomColor?: string;
  flip?: boolean;
  className?: string;
}

/**
 * System 07 — Liquid Water Interaction.
 * Interactive SVG wave crest that flexes smoothly in response to pointer movement
 * and bounces gently back to equilibrium via GSAP elastic settle.
 */
export function LiquidTransition({
  topColor = "#F5F0E8",
  bottomColor = "#17151D",
  flip = false,
  className,
}: LiquidTransitionProps) {
  const pathRef = useRef<SVGPathElement>(null);
  const reducedMotion = useReducedMotion();

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reducedMotion || !pathRef.current) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const relX = (e.clientX - rect.left) / rect.width;
    const relY = Math.max(-1, Math.min(1, ((e.clientY - rect.top) / rect.height) * 2 - 1));
    const amp = 28 + relY * 32;
    const cpX = Math.round(relX * 1440);

    const d = `M0 54 Q ${Math.max(120, cpX - 240)} ${54 - amp}, ${cpX} 54 T 1440 54 L 1440 120 L 0 120 Z`;
    gsap.to(pathRef.current, {
      attr: { d },
      duration: 0.45,
      ease: "power2.out",
      overwrite: "auto",
    });
  };

  const handleLeave = () => {
    if (reducedMotion || !pathRef.current) return;
    gsap.to(pathRef.current, {
      attr: {
        d: "M0 54 Q 360 14, 720 54 T 1440 54 L 1440 120 L 0 120 Z",
      },
      duration: 1.15,
      ease: "elastic.out(1, 0.38)",
      overwrite: "auto",
    });
  };

  return (
    <div
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      aria-hidden="true"
      style={{ backgroundColor: topColor }}
      className={cn(
        "relative w-full overflow-hidden leading-none select-none cursor-crosshair",
        flip && "rotate-180",
        className
      )}
    >
      <svg
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        className="block h-14 w-full sm:h-24"
      >
        <path
          ref={pathRef}
          d="M0 54 Q 360 14, 720 54 T 1440 54 L 1440 120 L 0 120 Z"
          fill={bottomColor}
        />
      </svg>
    </div>
  );
}
