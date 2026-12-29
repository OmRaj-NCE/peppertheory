"use client";

import { useRef } from "react";
import { Camera, Code2, Film, Search, Sparkles, Workflow } from "lucide-react";
import { SITE_CONFIG } from "@/lib/site-config";
import { VideoPlayer } from "@/components/ui/VideoPlayer";
import { gsap, useGSAP, PT_EASE } from "./gsap-hooks";
import { useReducedMotion } from "@/hooks/useReducedMotion";

/**
 * System 09 — Interactive Founder Characters & Introduction Showcase.
 * Strict identity fidelity:
 * - Om: Uses confirmed `Founder-Intro.mp4` (9:16, 15.02s).
 * - Vivek: No video/portrait invented — features an expressive Creative & Production
 *   interactive card with camera/editing kinetic rings until his intro video is supplied.
 */
export function FounderShowcase() {
  const scopeRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  const om = SITE_CONFIG.founders[0];
  const vivek = SITE_CONFIG.founders[1];

  useGSAP(
    () => {
      if (reducedMotion) return;

      gsap.from(".pt-founder-card", {
        y: 44,
        opacity: 0,
        duration: 0.9,
        stagger: 0.14,
        ease: PT_EASE.glide,
        scrollTrigger: {
          trigger: scopeRef.current,
          start: "top 80%",
          once: true,
        },
        clearProps: "transform,opacity",
      });

      gsap.to(".pt-founder-orbit", {
        y: -10,
        duration: 2.8,
        ease: "sine.inOut",
        yoyo: true,
        repeat: -1,
        stagger: 0.4,
      });
    },
    { scope: scopeRef, dependencies: [reducedMotion] }
  );

  return (
    <div ref={scopeRef} className="grid gap-8 lg:grid-cols-2">
      {/* OM — Confirmed Video Founder */}
      <article className="pt-founder-card group relative overflow-hidden rounded-[2.25rem] border border-[#17151D]/10 bg-[#17151D] p-6 text-[#F5F0E8] sm:p-8">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-20 -right-16 h-64 w-64 rounded-full bg-[#5265F5]/25 blur-[90px]"
        />

        <div className="relative z-10 grid gap-6 sm:grid-cols-12 sm:items-center">
          <div className="sm:col-span-5 relative">
            {om.videoPath && (
              <VideoPlayer
                src={om.videoPath}
                title={`${om.name} — ${om.shortTitle}`}
                aspect="9/16"
                preload="none"
                className="border border-[#F5F0E8]/14 shadow-2xl"
              />
            )}
            <div className="pt-founder-orbit pointer-events-none absolute -top-3 -left-3 hidden sm:flex h-10 w-10 items-center justify-center rounded-2xl bg-[#5265F5] text-[#F5F0E8] shadow-lg">
              <Code2 className="h-5 w-5" aria-hidden="true" />
            </div>
            <div className="pt-founder-orbit pointer-events-none absolute -bottom-3 -right-3 hidden sm:flex h-10 w-10 items-center justify-center rounded-2xl bg-[#C7F36B] text-[#17151D] shadow-lg">
              <Search className="h-5 w-5" aria-hidden="true" />
            </div>
          </div>

          <div className="sm:col-span-7 flex flex-col justify-between gap-5">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full bg-[#5265F5]/20 px-3 py-1 font-display text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-[#C7F36B]">
                <Workflow className="h-3.5 w-3.5" aria-hidden="true" />
                {om.shortTitle}
              </span>
              <h3 className="mt-4 font-display text-4xl font-bold tracking-[-0.03em] text-[#F5F0E8]">
                {om.name}
              </h3>
              <p className="mt-1 text-xs uppercase tracking-[0.12em] text-[#F5F0E8]/55">
                {om.role}
              </p>
              <p className="mt-4 text-sm leading-relaxed text-[#F5F0E8]/74">
                {om.bio}
              </p>
            </div>

            <ul className="flex flex-wrap gap-2">
              {om.focus.slice(0, 4).map((item) => (
                <li
                  key={item}
                  className="rounded-full border border-[#F5F0E8]/14 bg-[#F5F0E8]/[0.05] px-3 py-1 text-[0.72rem] text-[#F5F0E8]/82"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </article>

      {/* VIVEK — Creative & Production (Honest non-fabricated card awaiting film) */}
      <article className="pt-founder-card group relative overflow-hidden rounded-[2.25rem] border border-[#17151D]/10 bg-[#EDE6DA] p-6 text-[#17151D] sm:p-8">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-20 -left-16 h-64 w-64 rounded-full bg-[#FF7357]/22 blur-[90px]"
        />

        <div className="relative z-10 grid gap-6 sm:grid-cols-12 sm:items-center h-full">
          <div className="sm:col-span-5 relative">
            <div className="relative flex aspect-[9/16] w-full flex-col items-center justify-center overflow-hidden rounded-[1.5rem] border border-[#17151D]/12 bg-[#17151D] p-5 text-center text-[#F5F0E8]">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-6 rounded-full border border-dashed border-[#FF7357]/40 animate-[spin_28s_linear_infinite]"
              />
              <div className="relative z-10 flex h-16 w-16 items-center justify-center rounded-full bg-[#FF7357] text-[#17151D] shadow-[0_14px_34px_-12px_rgba(255,115,87,0.8)]">
                <Camera className="h-7 w-7" aria-hidden="true" />
              </div>
              <p className="relative z-10 mt-5 font-display text-sm font-bold uppercase tracking-[0.12em]">
                {vivek.name}
              </p>
              <p className="relative z-10 mt-1 text-[0.7rem] text-[#F5F0E8]/60">
                Intro reel coming soon
              </p>
            </div>
            <div className="pt-founder-orbit pointer-events-none absolute -top-3 -right-3 hidden sm:flex h-10 w-10 items-center justify-center rounded-2xl bg-[#FF7357] text-[#17151D] shadow-lg">
              <Film className="h-5 w-5" aria-hidden="true" />
            </div>
            <div className="pt-founder-orbit pointer-events-none absolute -bottom-3 -left-3 hidden sm:flex h-10 w-10 items-center justify-center rounded-2xl bg-[#E9B8D0] text-[#17151D] shadow-lg">
              <Sparkles className="h-5 w-5" aria-hidden="true" />
            </div>
          </div>

          <div className="sm:col-span-7 flex flex-col justify-between gap-5">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full bg-[#FF7357]/18 px-3 py-1 font-display text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-[#17151D]">
                <Camera className="h-3.5 w-3.5" aria-hidden="true" />
                {vivek.shortTitle}
              </span>
              <h3 className="mt-4 font-display text-4xl font-bold tracking-[-0.03em] text-[#17151D]">
                {vivek.name}
              </h3>
              <p className="mt-1 text-xs uppercase tracking-[0.12em] text-[#524E5D]">
                {vivek.role}
              </p>
              <p className="mt-4 text-sm leading-relaxed text-[#524E5D]">
                {vivek.bio}
              </p>
            </div>

            <ul className="flex flex-wrap gap-2">
              {vivek.focus.slice(0, 4).map((item) => (
                <li
                  key={item}
                  className="rounded-full border border-[#17151D]/14 bg-white/60 px-3 py-1 text-[0.72rem] text-[#17151D]/85"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </article>
    </div>
  );
}
