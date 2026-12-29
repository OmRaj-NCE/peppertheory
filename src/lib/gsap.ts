"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

let registered = false;

export const PT_EASE = {
  /** Signature expressive studio settle */
  out: "power4.out",
  /** Smooth editorial glide */
  glide: "expo.out",
  /** Snappy elastic pop for accents */
  pop: "back.out(1.6)",
  /** Balanced transitions */
  inOut: "power3.inOut",
} as const;

export function registerGsap(): typeof gsap {
  if (typeof window !== "undefined" && !registered) {
    gsap.registerPlugin(ScrollTrigger);
    ScrollTrigger.config({
      ignoreMobileResize: true,
    });
    registered = true;
  }
  return gsap;
}

export function refreshScrollTriggers(): void {
  if (typeof window !== "undefined" && registered) {
    ScrollTrigger.refresh();
  }
}

export { gsap, ScrollTrigger };
