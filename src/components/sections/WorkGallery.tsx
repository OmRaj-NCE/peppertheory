"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import {
  PORTFOLIO_PROJECTS,
  SUPPLIED_MEDIA_REELS,
  WORK_FILTERS,
  type WorkFilterCategory,
} from "@/data/projects";
import { VideoPlayer } from "@/components/ui/VideoPlayer";
import { cn } from "@/lib/utils";

export function WorkGallery() {
  const [activeFilter, setActiveFilter] = useState<WorkFilterCategory>("All Work");

  const filteredProjects = PORTFOLIO_PROJECTS.filter((p) =>
    p.filterCategories.includes(activeFilter)
  );
  const filteredReels = SUPPLIED_MEDIA_REELS.filter((r) =>
    r.filterCategories.includes(activeFilter)
  );

  return (
    <div className="space-y-16">
      {/* Filter Pill Bar */}
      <div
        role="tablist"
        aria-label="Filter portfolio work by category"
        className="flex flex-wrap gap-2"
      >
        {WORK_FILTERS.map((cat) => {
          const selected = activeFilter === cat;
          return (
            <button
              key={cat}
              role="tab"
              type="button"
              aria-selected={selected}
              onClick={() => setActiveFilter(cat)}
              className={cn(
                "rounded-full border px-4 py-2 font-display text-xs font-semibold uppercase tracking-[0.1em] transition-all duration-200",
                selected
                  ? "border-[#17151D] bg-[#17151D] text-[#C7F36B]"
                  : "border-[#17151D]/16 bg-[#EDE6DA]/70 text-[#17151D] hover:border-[#17151D]/45"
              )}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Digital & Website Projects */}
      {filteredProjects.length > 0 && (
        <div>
          <p className="eyebrow mb-6 text-[#5265F5]">
            Digital Experiences &amp; Concepts ({filteredProjects.length})
          </p>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredProjects.map((project, idx) => (
              <article
                key={project.slug}
                className="group relative flex flex-col justify-between overflow-hidden rounded-[2rem] border border-[#17151D]/12 bg-[#17151D] p-7 text-[#F5F0E8] transition-all duration-300 hover:-translate-y-1.5"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-20 -right-16 h-52 w-52 rounded-full opacity-22 blur-3xl transition-opacity duration-500 group-hover:opacity-45"
                  style={{ backgroundColor: project.accent }}
                />

                <div className="relative z-10">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs text-[#F5F0E8]/45">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <span
                      className="rounded-full px-3 py-1 font-display text-[0.65rem] font-semibold uppercase tracking-[0.12em] text-[#17151D]"
                      style={{ backgroundColor: project.accent }}
                    >
                      {project.statusLabel}
                    </span>
                  </div>

                  <p className="eyebrow mt-6 text-[#F5F0E8]/50">
                    {project.industry}
                  </p>
                  <h2 className="mt-2 font-display text-2xl sm:text-[1.7rem] font-bold leading-tight tracking-[-0.03em] text-[#F5F0E8]">
                    {project.title}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-[#F5F0E8]/72">
                    {project.summary}
                  </p>
                </div>

                <div className="relative z-10 mt-8 flex items-center justify-between border-t border-[#F5F0E8]/12 pt-5">
                  <Link
                    href={`/work/${project.slug}`}
                    className="inline-flex items-center gap-1.5 font-display text-xs font-semibold uppercase tracking-[0.12em] text-[#C7F36B] hover:underline"
                  >
                    View Details
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-display text-[0.68rem] uppercase tracking-[0.12em] text-[#F5F0E8]/60 hover:text-[#F5F0E8]"
                  >
                    Live URL ↗
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      )}

      {/* Supplied Production & Reel Samples */}
      {filteredReels.length > 0 && (
        <div>
          <p className="eyebrow mb-6 text-[#FF7357]">
            Supplied Video &amp; Reel Samples ({filteredReels.length})
          </p>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {filteredReels.map((reel) => (
              <div
                key={reel.id}
                className="flex flex-col gap-3 rounded-[1.5rem] border border-[#17151D]/10 bg-[#EDE6DA]/70 p-3.5"
              >
                <VideoPlayer
                  src={reel.src}
                  title={reel.title}
                  aspect={reel.aspect}
                  preload="none"
                />
                <div className="px-1">
                  <p className="font-display text-xs font-bold uppercase tracking-[0.06em] text-[#17151D]">
                    {reel.title}
                  </p>
                  <p className="mt-0.5 text-[0.7rem] text-[#524E5D]">
                    {reel.durationLabel} · {reel.category}
                  </p>
                  <p className="mt-1 text-[0.68rem] leading-snug text-[#524E5D]/85">
                    {reel.note}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {filteredProjects.length === 0 && filteredReels.length === 0 && (
        <div className="rounded-[2rem] border border-[#17151D]/12 bg-[#EDE6DA] p-12 text-center">
          <p className="font-display text-xl font-bold text-[#17151D]">
            No supplied samples in this filter yet.
          </p>
          <p className="mt-2 text-sm text-[#524E5D]">
            Try selecting &ldquo;All Work&rdquo; to browse all live web previews and video reels.
          </p>
        </div>
      )}
    </div>
  );
}
