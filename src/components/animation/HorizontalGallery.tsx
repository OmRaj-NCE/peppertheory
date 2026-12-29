"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

export interface GalleryCardItem {
  id: string;
  title: string;
  category: string;
  summary: string;
  href?: string;
  external?: boolean;
  accent: string;
  tag?: string;
}

interface HorizontalGalleryProps {
  items: GalleryCardItem[];
  heading?: string;
  eyebrow?: string;
  className?: string;
}

/**
 * Natural, non-pinned Horizontal Project Gallery.
 * Eliminates ScrollTrigger pin gaps and fixed-header overlap completely while keeping
 * smooth horizontal browsing, pointer drag, snap alignment, keyboard arrows, and prev/next buttons.
 */
export function HorizontalGallery({
  items,
  heading = "Selected Digital Work",
  eyebrow = "Horizontal Showcase",
  className,
}: HorizontalGalleryProps) {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const dragState = useRef<{ active: boolean; startX: number; scrollLeft: number; moved: boolean }>({
    active: false,
    startX: 0,
    scrollLeft: 0,
    moved: false,
  });
  const [dragging, setDragging] = useState(false);

  const nudgeScroll = (dir: -1 | 1) => {
    const el = scrollContainerRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * 420, behavior: "smooth" });
  };

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "touch") return;
    const el = scrollContainerRef.current;
    if (!el) return;
    dragState.current = {
      active: true,
      startX: e.clientX,
      scrollLeft: el.scrollLeft,
      moved: false,
    };
    setDragging(true);
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragState.current.active) return;
    const el = scrollContainerRef.current;
    if (!el) return;
    const dx = e.clientX - dragState.current.startX;
    if (Math.abs(dx) > 6) dragState.current.moved = true;
    el.scrollLeft = dragState.current.scrollLeft - dx;
  };

  const stopDrag = () => {
    dragState.current.active = false;
    setDragging(false);
  };

  return (
    <section
      data-nav-theme="dark"
      aria-label={heading}
      className={cn(
        "relative w-full overflow-hidden bg-[#17151D] py-20 text-[#F5F0E8] sm:py-24 lg:py-28 scroll-mt-24 pt-noise pt-noise-dark",
        className
      )}
    >
      <div className="pt-container mb-9 flex flex-wrap items-end justify-between gap-5">
        <div>
          <p className="eyebrow text-[#C7F36B]">{eyebrow}</p>
          <h2 className="mt-3 text-display-lg uppercase text-[#F5F0E8]">
            {heading}
          </h2>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => nudgeScroll(-1)}
            aria-label="Scroll gallery left"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#F5F0E8]/22 text-[#F5F0E8] transition-colors hover:bg-[#F5F0E8] hover:text-[#17151D]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => nudgeScroll(1)}
            aria-label="Scroll gallery right"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#F5F0E8]/22 text-[#F5F0E8] transition-colors hover:bg-[#C7F36B] hover:text-[#17151D] hover:border-transparent"
          >
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
          <Link
            href="/work"
            className="ml-1 hidden sm:inline-flex items-center gap-1.5 rounded-full border border-[#F5F0E8]/22 px-4 py-2.5 font-display text-xs font-semibold uppercase tracking-[0.12em] text-[#F5F0E8] transition-colors hover:border-[#C7F36B] hover:text-[#C7F36B]"
          >
            All Work
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>

      {/* Smooth natural horizontal snap strip — zero scroll trapping */}
      <div
        ref={scrollContainerRef}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={stopDrag}
        onPointerLeave={stopDrag}
        onPointerCancel={stopDrag}
        className={cn(
          "overflow-x-auto pb-4 snap-x snap-mandatory [scrollbar-width:thin] [scrollbar-color:rgba(245,240,232,0.22)_transparent]",
          dragging ? "cursor-grabbing select-none" : "cursor-grab"
        )}
      >
        <div className="flex w-max gap-5 px-[max(1.15rem,calc((100vw-1380px)/2+2.75rem))]">
          {items.map((item, idx) => (
            <article
              key={item.id}
              className="group relative flex min-h-[360px] w-[82vw] max-w-[410px] shrink-0 snap-start flex-col justify-between overflow-hidden rounded-[2rem] border border-[#F5F0E8]/12 bg-[#211E29] p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#F5F0E8]/30 sm:min-h-[390px] sm:w-[390px]"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-20 -right-16 h-52 w-52 rounded-full opacity-22 blur-3xl transition-opacity duration-500 group-hover:opacity-42"
                style={{ backgroundColor: item.accent }}
              />

              <div className="relative z-10 flex items-center justify-between gap-2">
                <span className="font-mono text-xs uppercase tracking-[0.14em] text-[#F5F0E8]/50">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <span
                  className="rounded-full px-3 py-1 font-display text-[0.66rem] font-semibold uppercase tracking-[0.12em] text-[#17151D]"
                  style={{ backgroundColor: item.accent }}
                >
                  {item.category}
                </span>
              </div>

              <div className="relative z-10 my-auto py-7">
                {item.tag && (
                  <p className="eyebrow mb-3 text-[#F5F0E8]/50">{item.tag}</p>
                )}
                <h3 className="font-display text-2xl sm:text-3xl font-bold leading-[1.06] tracking-[-0.03em] text-[#F5F0E8]">
                  {item.title}
                </h3>
                <p className="mt-3.5 text-sm leading-relaxed text-[#F5F0E8]/72">
                  {item.summary}
                </p>
              </div>

              <div className="relative z-10 flex items-center justify-between border-t border-[#F5F0E8]/10 pt-5">
                {item.href ? (
                  item.external ? (
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => {
                        if (dragState.current.moved) e.preventDefault();
                      }}
                      className="inline-flex items-center gap-1.5 font-display text-xs font-semibold uppercase tracking-[0.12em] text-[#F5F0E8] transition-colors hover:text-[#C7F36B]"
                    >
                      Visit Live Project
                      <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </a>
                  ) : (
                    <Link
                      href={item.href}
                      onClick={(e) => {
                        if (dragState.current.moved) e.preventDefault();
                      }}
                      className="inline-flex items-center gap-1.5 font-display text-xs font-semibold uppercase tracking-[0.12em] text-[#F5F0E8] transition-colors hover:text-[#C7F36B]"
                    >
                      Explore Project
                      <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </Link>
                  )
                ) : (
                  <span className="font-display text-xs uppercase tracking-[0.12em] text-[#F5F0E8]/45">
                    Selected Digital Work
                  </span>
                )}
                <span
                  className="h-2.5 w-2.5 rounded-full"
                  style={{ backgroundColor: item.accent }}
                  aria-hidden="true"
                />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
