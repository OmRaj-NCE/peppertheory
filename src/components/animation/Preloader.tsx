"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { BRAND_ASSETS, VIDEO_ASSETS } from "@/lib/assets";
import { gsap, PT_EASE } from "./gsap-hooks";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { useMediaQuery } from "@/hooks/useMediaQuery";

const SESSION_KEY = "pt_preloader_seen_v1";

/**
 * System 01 — Cinematic Pepper Theory Preloader.
 * - Uses supplied `preloader-intro.mp4` (desktop 16:9) & `preloader-mobile.mp4` (mobile 9:16) as-is.
 * - Session-gated so repeat visits skip directly to the experience.
 * - Immediate Skip button + hard safety timer (never traps the user).
 * - Multi-layer brand-colour wipe exit (Theory Black -> Pepper Coral -> Studio Cream).
 * - Listens to `window` custom event `pt:replay-preloader` for on-demand testing.
 */
export function Preloader() {
  const reducedMotion = useReducedMotion();
  const isMobile = useMediaQuery("(max-width: 767px)");
  const [visible, setVisible] = useState(false);
  const [progress, setProgress] = useState(0);

  const rootRef = useRef<HTMLDivElement>(null);
  const coralLayerRef = useRef<HTMLDivElement>(null);
  const limeLayerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const exitingRef = useRef(false);

  const dismiss = useCallback(() => {
    if (exitingRef.current) return;
    exitingRef.current = true;

    try {
      sessionStorage.setItem(SESSION_KEY, "1");
    } catch {
      // ignore storage restrictions
    }

    const root = rootRef.current;
    const coral = coralLayerRef.current;
    const lime = limeLayerRef.current;

    if (videoRef.current) {
      videoRef.current.pause();
    }

    if (!root || reducedMotion) {
      setVisible(false);
      exitingRef.current = false;
      return;
    }

    const tl = gsap.timeline({
      onComplete: () => {
        setVisible(false);
        exitingRef.current = false;
        gsap.set([root, coral, lime], { clearProps: "all" });
      },
    });

    if (coral && lime) {
      tl.fromTo(
        coral,
        { yPercent: 100 },
        { yPercent: 0, duration: 0.42, ease: PT_EASE.inOut }
      )
        .fromTo(
          lime,
          { yPercent: 100 },
          { yPercent: 0, duration: 0.34, ease: PT_EASE.inOut },
          "-=0.28"
        )
        .to(
          root,
          {
            yPercent: -102,
            duration: 0.56,
            ease: PT_EASE.glide,
          },
          "-=0.14"
        );
    } else {
      tl.to(root, { opacity: 0, duration: 0.35, ease: "power2.out" });
    }
  }, [reducedMotion]);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const shouldSkip = () => {
      if (reducedMotion) return true;
      try {
        return sessionStorage.getItem(SESSION_KEY) === "1";
      } catch {
        return false;
      }
    };

    let rafId = 0;
    if (!shouldSkip()) {
      rafId = window.requestAnimationFrame(() => setVisible(true));
    }

    const onReplay = () => {
      exitingRef.current = false;
      setProgress(0);
      setVisible(true);
    };

    window.addEventListener("pt:replay-preloader", onReplay);
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("pt:replay-preloader", onReplay);
    };
  }, [reducedMotion]);

  // Safety timer + scroll lock while preloader is open
  useEffect(() => {
    if (!visible) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const tickStart = Date.now();
    const maxMs = 6200;
    const interval = window.setInterval(() => {
      const elapsed = Date.now() - tickStart;
      const pct = Math.min(100, Math.round((elapsed / maxMs) * 100));
      setProgress(pct);
    }, 80);

    const safetyTimer = window.setTimeout(() => {
      dismiss();
    }, maxMs);

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") dismiss();
    };
    window.addEventListener("keydown", onKey);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.clearInterval(interval);
      window.clearTimeout(safetyTimer);
      window.removeEventListener("keydown", onKey);
    };
  }, [visible, dismiss]);

  if (!visible) return null;

  const video = isMobile
    ? VIDEO_ASSETS.preloaderMobile
    : VIDEO_ASSETS.preloaderDesktop;

  return (
    <div
      ref={rootRef}
      role="dialog"
      aria-label="Pepper Theory intro"
      className="fixed inset-0 z-[120] flex flex-col items-center justify-between overflow-hidden bg-[#17151D] text-[#F5F0E8]"
    >
      {/* Supplied Intro Video (muted autoplay, playsInline, responsive aspect) */}
      <video
        ref={videoRef}
        src={video.src}
        muted
        autoPlay
        playsInline
        preload="metadata"
        onEnded={dismiss}
        onError={dismiss}
        onTimeUpdate={(e) => {
          const el = e.currentTarget;
          if (el.duration && el.duration > 0) {
            setProgress(Math.min(100, Math.round((el.currentTime / el.duration) * 100)));
          }
        }}
        className="absolute inset-0 h-full w-full object-cover opacity-90"
      />

      {/* Subtle brand vignette so controls & logo always read sharply */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#17151D]/65 via-transparent to-[#17151D]/80"
      />

      {/* Top Row */}
      <div className="relative z-10 flex w-full items-center justify-between px-5 pt-5 sm:px-8 sm:pt-7">
        <div className="inline-flex items-center gap-2.5">
          <Image
            src={BRAND_ASSETS.favicon}
            alt=""
            width={28}
            height={28}
            aria-hidden="true"
            className="h-7 w-7 object-contain"
          />
          <span className="font-display text-xs font-semibold uppercase tracking-[0.16em] text-[#F5F0E8]/90">
            Pepper Theory
          </span>
        </div>

        <button
          type="button"
          onClick={dismiss}
          className="rounded-full border border-[#F5F0E8]/28 bg-[#17151D]/60 px-4 py-2 font-display text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-[#F5F0E8] backdrop-blur-md transition-colors hover:bg-[#C7F36B] hover:text-[#17151D] hover:border-transparent"
        >
          Skip Intro
        </button>
      </div>

      {/* Bottom Progress Bar */}
      <div className="relative z-10 w-full px-5 pb-6 sm:px-8 sm:pb-8">
        <div className="mb-2 flex items-center justify-between text-[0.68rem] font-display uppercase tracking-[0.16em] text-[#F5F0E8]/70">
          <span>We make brands impossible to ignore</span>
          <span>{progress}%</span>
        </div>
        <div className="h-[2px] w-full overflow-hidden rounded-full bg-[#F5F0E8]/18">
          <div
            className="h-full rounded-full bg-gradient-to-r from-[#FF7357] via-[#C7F36B] to-[#5265F5] transition-[width] duration-150"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Brand Exit Curtain Layers */}
      <div
        ref={coralLayerRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-20 translate-y-full bg-[#FF7357]"
      />
      <div
        ref={limeLayerRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-30 translate-y-full bg-[#C7F36B]"
      />
    </div>
  );
}
