"use client";

import Link from "next/link";
import { useState } from "react";
import {
  ArrowUpRight,
  CheckCircle2,
  Clapperboard,
  Image as ImageIcon,
  Layers,
  MessageSquare,
  Sparkles,
  X,
} from "lucide-react";
import {
  JEWELLERY_30_DAY_CALENDAR,
  JEWELLERY_KPI_FRAMEWORK,
  JEWELLERY_PACKAGE_SCALING,
  JEWELLERY_VIDEO_SHOWCASE,
  JEWELLERY_WEEK_STRATEGY,
  JEWELLERY_WORKFLOW_STEPS,
  NEW_YEAR_OFFER,
  type JewelleryCalendarEntry,
  type JewelleryContentFormat,
} from "@/data/jewellery-campaign";
import { VideoPlayer } from "@/components/ui/VideoPlayer";
import { cn } from "@/lib/utils";

const FORMAT_FILTERS: Array<"All" | JewelleryContentFormat> = [
  "All",
  "Reel",
  "Carousel",
  "Static",
  "Story",
];

const FORMAT_STYLE: Record<
  JewelleryContentFormat,
  { badge: string; icon: typeof Clapperboard }
> = {
  Reel: { badge: "bg-[#FF7357] text-[#17151D]", icon: Clapperboard },
  Carousel: { badge: "bg-[#C7F36B] text-[#17151D]", icon: Layers },
  Static: { badge: "bg-[#E9B8D0] text-[#17151D]", icon: ImageIcon },
  Story: { badge: "bg-[#5265F5] text-[#F5F0E8]", icon: MessageSquare },
};

export function JewelleryExperience() {
  const [formatFilter, setFormatFilter] = useState<"All" | JewelleryContentFormat>("All");
  const [weekFilter, setWeekFilter] = useState<0 | 1 | 2 | 3 | 4>(0);
  const [activeEntry, setActiveEntry] = useState<JewelleryCalendarEntry | null>(null);

  const filtered = JEWELLERY_30_DAY_CALENDAR.filter((item) => {
    const okFmt = formatFilter === "All" || item.format === formatFilter;
    const okWeek = weekFilter === 0 || item.week === weekFilter;
    return okFmt && okWeek;
  });

  return (
    <>
      {/* 01 — Supplied 3 Jewellery Videos Showcase (Click-to-load, zero simultaneous autoplay) */}
      <section
        data-nav-theme="dark"
        className="bg-[#121018] py-18 text-[#F5F0E8] sm:py-24 pt-noise pt-noise-dark"
      >
        <div className="pt-container">
          <div className="max-w-3xl">
            <p className="eyebrow text-[#E9B8D0]">Verified Supplied Reel Samples</p>
            <h2 className="mt-3 text-display-lg uppercase text-[#F5F0E8]">
              Five formats, five distinct{" "}
              <span className="text-editorial-accent normal-case tracking-normal text-[#FF7357]">
                roles.
              </span>
            </h2>
            <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#F5F0E8]/72">
              Each supplied video is mapped honestly to its real visual content —
              click any card to load playback without slowing the page.
            </p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {JEWELLERY_VIDEO_SHOWCASE.map((vid) => (
              <article
                key={vid.id}
                className="flex flex-col gap-4 rounded-[2rem] border border-[#F5F0E8]/12 bg-[#17151D] p-5"
              >
                <div className="mx-auto w-full max-w-[280px]">
                  <VideoPlayer
                    src={vid.src}
                    title={vid.title}
                    aspect="9/16"
                    preload="none"
                    className="border border-[#F5F0E8]/12"
                  />
                </div>
                <div className="space-y-2.5 px-1">
                  <span
                    className="inline-flex rounded-full px-3 py-1 font-display text-[0.65rem] font-bold uppercase tracking-[0.12em] text-[#17151D]"
                    style={{ backgroundColor: vid.accent }}
                  >
                    {vid.marketingPurpose}
                  </span>
                  <h3 className="font-display text-lg font-bold text-[#F5F0E8]">
                    {vid.title}
                  </h3>
                  <p className="font-mono text-[0.7rem] text-[#F5F0E8]/50">
                    {vid.filename} · {vid.meta}
                  </p>
                  <p className="text-xs leading-relaxed text-[#F5F0E8]/74">
                    {vid.description}
                  </p>
                  <p className="rounded-xl border border-[#F5F0E8]/10 bg-[#F5F0E8]/[0.03] px-3 py-2 text-[0.68rem] leading-snug text-[#F5F0E8]/56">
                    {vid.ownershipNote}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 02 — New Year Special Bonus Offer */}
      {NEW_YEAR_OFFER.active && (
        <section className="bg-[#F5F0E8] py-16 sm:py-20">
          <div className="pt-container">
            <div className="relative overflow-hidden rounded-[2.5rem] border border-[#17151D]/12 bg-[#17151D] p-7 text-[#F5F0E8] sm:p-12 lg:p-14">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-24 right-[-6%] h-80 w-80 rounded-full bg-[#E9B8D0]/28 blur-[120px]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-24 left-[8%] h-72 w-72 rounded-full bg-[#C7F36B]/18 blur-[120px]"
              />

              <div className="relative z-10 grid gap-10 lg:grid-cols-12 lg:items-start">
                <div className="lg:col-span-6 space-y-5">
                  <span className="inline-flex items-center gap-2 rounded-full bg-[#E9B8D0] px-4 py-1.5 font-display text-[0.68rem] font-bold uppercase tracking-[0.14em] text-[#17151D]">
                    <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                    {NEW_YEAR_OFFER.eyebrow}
                  </span>

                  <h2 className="text-display-lg uppercase text-[#F5F0E8]">
                    {NEW_YEAR_OFFER.headline}
                  </h2>

                  <p className="text-base sm:text-lg leading-relaxed text-[#F5F0E8]/76">
                    {NEW_YEAR_OFFER.supportingCopy}
                  </p>

                  <p className="text-xs leading-relaxed text-[#F5F0E8]/60">
                    {NEW_YEAR_OFFER.validityNote}
                  </p>

                  <div className="pt-2">
                    <Link
                      href={`/quotation/jewellery?bonus=${NEW_YEAR_OFFER.slug}`}
                      className="group inline-flex items-center gap-2.5 rounded-full bg-[#C7F36B] px-7 py-4 font-display text-xs sm:text-sm font-bold uppercase tracking-[0.1em] text-[#17151D] shadow-lg transition-colors hover:bg-[#d8fa90]"
                    >
                      <span>{NEW_YEAR_OFFER.ctaLabel}</span>
                      <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </Link>
                  </div>
                </div>

                <div className="lg:col-span-6 grid gap-4">
                  {NEW_YEAR_OFFER.bonusDeliverables.map((bonus) => (
                    <div
                      key={bonus.title}
                      className="rounded-[1.75rem] border border-[#F5F0E8]/14 bg-[#F5F0E8]/[0.05] p-6"
                    >
                      <h3 className="font-display text-base sm:text-lg font-bold text-[#E9B8D0]">
                        {bonus.title}
                      </h3>
                      <ul className="mt-4 space-y-2 text-xs sm:text-sm text-[#F5F0E8]/82">
                        {bonus.items.map((item) => (
                          <li key={item} className="flex items-start gap-2.5">
                            <CheckCircle2
                              className="mt-0.5 h-4 w-4 shrink-0 text-[#C7F36B]"
                              aria-hidden="true"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                  <ul className="space-y-1 px-1 text-[0.7rem] text-[#F5F0E8]/55">
                    {NEW_YEAR_OFFER.eligibilityRules.map((r) => (
                      <li key={r}>• {r}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 03 — "30 DAYS. ONE STRONGER JEWELLERY BRAND." Interactive Calendar */}
      <section
        id="jewellery-30-day-plan"
        data-nav-theme="dark"
        className="bg-[#17151D] py-20 text-[#F5F0E8] sm:py-24 scroll-mt-24 pt-noise pt-noise-dark"
      >
        <div className="pt-container">
          <div className="max-w-3xl">
            <p className="eyebrow text-[#C7F36B]">Complete Creative Strategy</p>
            <h2 className="mt-3 text-display-lg uppercase text-[#F5F0E8]">
              30 days. One stronger{" "}
              <span className="text-editorial-accent normal-case tracking-normal text-[#E9B8D0]">
                jewellery brand.
              </span>
            </h2>
            <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#F5F0E8]/72">
              Every single day has a clear commercial job — from Jewellery ASMR,
              Catalogue Reels, Styling Guides, and Behind-the-Scenes trust checks
              to two trend-inspired showcase concepts and creator collaborations.
              Click any card to read the complete production brief, hook, script
              structure, sample caption, and SEO hashtags.
            </p>
          </div>

          {/* 4-Week Strategic Roadmap Strip */}
          <div className="mt-10 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
            {JEWELLERY_WEEK_STRATEGY.map((w) => {
              const selected = weekFilter === w.week;
              return (
                <button
                  key={w.week}
                  type="button"
                  onClick={() =>
                    setWeekFilter(selected ? 0 : w.week)
                  }
                  className={cn(
                    "rounded-2xl border p-5 text-left transition-all",
                    selected
                      ? "border-[#C7F36B] bg-[#211E29]"
                      : "border-[#F5F0E8]/12 bg-[#F5F0E8]/[0.04] hover:border-[#F5F0E8]/30"
                  )}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className="font-mono text-xs font-bold"
                      style={{ color: w.accent }}
                    >
                      Week 0{w.week}
                    </span>
                    <span className="text-[0.68rem] uppercase tracking-[0.1em] text-[#F5F0E8]/50">
                      {w.days}
                    </span>
                  </div>
                  <h3 className="mt-2.5 font-display text-base font-bold text-[#F5F0E8]">
                    {w.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#F5F0E8]/68">
                    {w.focus}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Format Filters */}
          <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
            <div
              role="tablist"
              aria-label="Filter 30-day calendar by format"
              className="flex flex-wrap gap-2"
            >
              {FORMAT_FILTERS.map((fmt) => {
                const active = formatFilter === fmt;
                return (
                  <button
                    key={fmt}
                    role="tab"
                    type="button"
                    aria-selected={active}
                    onClick={() => setFormatFilter(fmt)}
                    className={cn(
                      "rounded-full border px-4 py-2 font-display text-xs font-semibold uppercase tracking-[0.1em] transition-colors",
                      active
                        ? "border-[#C7F36B] bg-[#C7F36B] text-[#17151D]"
                        : "border-[#F5F0E8]/18 text-[#F5F0E8]/78 hover:border-[#F5F0E8]/45"
                    )}
                  >
                    {fmt === "All"
                      ? `All Content (${JEWELLERY_30_DAY_CALENDAR.length})`
                      : `${fmt}s`}
                  </button>
                );
              })}
            </div>
            {weekFilter !== 0 && (
              <button
                type="button"
                onClick={() => setWeekFilter(0)}
                className="text-xs font-display uppercase tracking-[0.12em] text-[#E9B8D0] underline"
              >
                Show All 4 Weeks
              </button>
            )}
          </div>

          {/* 30-Day Grid */}
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((entry) => {
              const style = FORMAT_STYLE[entry.format];
              const Icon = style.icon;
              return (
                <button
                  key={entry.day}
                  type="button"
                  onClick={() => setActiveEntry(entry)}
                  className="group flex flex-col justify-between rounded-[1.5rem] border border-[#F5F0E8]/12 bg-[#211E29] p-5 text-left transition-all duration-300 hover:-translate-y-1 hover:border-[#E9B8D0]/60"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-xs font-bold text-[#F5F0E8]/60">
                        DAY {String(entry.day).padStart(2, "0")} · W{entry.week}
                      </span>
                      <span
                        className={cn(
                          "inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 font-display text-[0.62rem] font-bold uppercase tracking-[0.1em]",
                          style.badge
                        )}
                      >
                        <Icon className="h-3 w-3" aria-hidden="true" />
                        {entry.format}
                      </span>
                    </div>

                    {entry.badge && (
                      <span className="mt-3 inline-block rounded-full border border-[#E9B8D0]/40 bg-[#E9B8D0]/12 px-2.5 py-0.5 text-[0.62rem] font-semibold uppercase tracking-[0.1em] text-[#E9B8D0]">
                        {entry.badge}
                      </span>
                    )}

                    <h3 className="mt-3 font-display text-lg font-bold leading-snug text-[#F5F0E8]">
                      {entry.theme}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-[#F5F0E8]/68">
                      <strong className="text-[#F5F0E8]/85">Hook:</strong>{" "}
                      &ldquo;{entry.hook}&rdquo;
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-[#F5F0E8]/10 pt-3 text-[0.68rem]">
                    <span className="text-[#C7F36B] font-semibold uppercase tracking-[0.08em]">
                      {entry.audienceIntent}
                    </span>
                    <span className="text-[#F5F0E8]/60 group-hover:text-[#F5F0E8]">
                      Open Brief →
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 04 — 10-Step Workflow, Package Scaling & KPI Framework */}
      <section className="bg-[#EDE6DA] py-18 sm:py-24">
        <div className="pt-container space-y-16">
          {/* 10-Step Execution Workflow */}
          <div>
            <p className="eyebrow text-[#5265F5]">Execution Discipline</p>
            <h2 className="mt-2 text-display-md uppercase text-[#17151D]">
              How we produce &amp; run the 30-day plan
            </h2>
            <div className="mt-8 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-5">
              {JEWELLERY_WORKFLOW_STEPS.map((st) => (
                <div
                  key={st.num}
                  className="rounded-2xl border border-[#17151D]/10 bg-[#F5F0E8] p-5"
                >
                  <span className="font-mono text-xs font-bold text-[#FF7357]">
                    {st.num}
                  </span>
                  <h3 className="mt-2 font-display text-sm font-bold leading-snug text-[#17151D]">
                    {st.title}
                  </h3>
                  <p className="mt-2 text-[0.68rem] uppercase tracking-[0.08em] text-[#524E5D]">
                    {st.tag}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Honest Package Scaling Table */}
          <div>
            <p className="eyebrow text-[#FF7357]">How The Plan Scales</p>
            <h2 className="mt-2 text-display-md uppercase text-[#17151D]">
              Full vision vs. included monthly deliverables
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-[#524E5D]">
              The 30-day calendar showcases the complete strategic system. Each
              tier clearly defines included reels, carousels, static posts, and
              what remains an optional add-on (shoots, creators, ad spend).
            </p>
            <div className="mt-6 overflow-x-auto rounded-[1.75rem] border border-[#17151D]/12 bg-[#17151D] text-[#F5F0E8]">
              <table className="w-full min-w-[680px] text-left text-xs sm:text-sm">
                <thead>
                  <tr className="border-b border-[#F5F0E8]/12 font-display text-[0.7rem] uppercase tracking-[0.12em] text-[#F5F0E8]/55">
                    <th className="p-4">Item</th>
                    <th className="p-4">Beginner</th>
                    <th className="p-4 text-[#C7F36B]">Recommended (3-mo min)</th>
                    <th className="p-4">Professional</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F5F0E8]/10 text-[#F5F0E8]/85">
                  {JEWELLERY_PACKAGE_SCALING.map((row) => (
                    <tr key={row.item}>
                      <td className="p-4 font-semibold text-[#F5F0E8]">{row.item}</td>
                      <td className="p-4">{row.beginner}</td>
                      <td className="p-4 text-[#C7F36B] font-medium">{row.recommended}</td>
                      <td className="p-4">{row.professional}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Honest KPI Framework */}
          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-[1.75rem] border border-[#17151D]/12 bg-[#F5F0E8] p-7">
              <p className="eyebrow text-[#5265F5]">Weekly Signals Tracked</p>
              <ul className="mt-4 space-y-2.5 text-sm text-[#17151D]/85">
                {JEWELLERY_KPI_FRAMEWORK.weekly.map((k) => (
                  <li key={k} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#5265F5]" />
                    <span>{k}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-[1.75rem] border border-[#17151D]/12 bg-[#F5F0E8] p-7">
              <p className="eyebrow text-[#FF7357]">Monthly Commercial Indicators</p>
              <ul className="mt-4 space-y-2.5 text-sm text-[#17151D]/85">
                {JEWELLERY_KPI_FRAMEWORK.monthly.map((k) => (
                  <li key={k} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#FF7357]" />
                    <span>{k}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-xs text-[#524E5D]">
                {JEWELLERY_KPI_FRAMEWORK.disclaimer}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Content Breakdown Detail Modal */}
      {activeEntry && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Day ${activeEntry.day}: ${activeEntry.theme}`}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          onClick={() => setActiveEntry(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-h-[90svh] w-full max-w-2xl overflow-y-auto rounded-[2rem] border border-[#F5F0E8]/16 bg-[#17151D] p-6 text-[#F5F0E8] shadow-2xl sm:p-8"
          >
            <div className="flex items-start justify-between gap-4 border-b border-[#F5F0E8]/12 pb-5">
              <div>
                <p className="font-mono text-xs text-[#C7F36B]">
                  DAY {String(activeEntry.day).padStart(2, "0")} · WEEK {activeEntry.week} ·{" "}
                  {activeEntry.format.toUpperCase()} · {activeEntry.audienceIntent.toUpperCase()}
                </p>
                <h3 className="mt-2 font-display text-2xl font-bold text-[#F5F0E8]">
                  {activeEntry.theme}
                </h3>
                <p className="mt-1 text-xs text-[#F5F0E8]/65">{activeEntry.objective}</p>
              </div>
              <button
                type="button"
                onClick={() => setActiveEntry(null)}
                aria-label="Close content brief"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#F5F0E8]/20 text-[#F5F0E8] hover:bg-[#FF7357] hover:text-[#17151D] hover:border-transparent"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-6 space-y-5 text-sm">
              <div>
                <p className="eyebrow text-[#E9B8D0]">Concept</p>
                <p className="mt-1.5 leading-relaxed text-[#F5F0E8]/85">{activeEntry.concept}</p>
              </div>

              <div>
                <p className="eyebrow text-[#C7F36B]">Exact Beat / Slide Structure</p>
                <ul className="mt-2 space-y-1.5 text-[#F5F0E8]/82">
                  {activeEntry.structure.map((s) => (
                    <li key={s} className="rounded-xl bg-[#F5F0E8]/[0.05] px-3.5 py-2 text-xs">
                      {s}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl bg-[#F5F0E8]/[0.05] p-4">
                  <p className="eyebrow text-[#FF7357]">Opening Hook</p>
                  <p className="mt-1.5 font-medium">&ldquo;{activeEntry.hook}&rdquo;</p>
                </div>
                <div className="rounded-2xl bg-[#F5F0E8]/[0.05] p-4">
                  <p className="eyebrow text-[#5265F5]">Call To Action</p>
                  <p className="mt-1.5 font-medium">{activeEntry.cta}</p>
                </div>
              </div>

              <div>
                <p className="eyebrow text-[#F5F0E8]/55">Sample Caption</p>
                <p className="mt-1.5 rounded-2xl border border-[#F5F0E8]/12 bg-[#121018] p-4 text-xs sm:text-sm leading-relaxed text-[#F5F0E8]/82">
                  {activeEntry.sampleCaption}
                </p>
              </div>

              <div className="grid gap-3 sm:grid-cols-2 text-xs text-[#F5F0E8]/74">
                <p><strong className="text-[#F5F0E8]">Visual &amp; Editing:</strong> {activeEntry.visualDirection}</p>
                <p><strong className="text-[#F5F0E8]">Audio Direction:</strong> {activeEntry.audioDirection}</p>
                <p><strong className="text-[#F5F0E8]">Production Req:</strong> {activeEntry.productionRequirement}</p>
                <p><strong className="text-[#F5F0E8]">Scaling Note:</strong> {activeEntry.scalingNote}</p>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {activeEntry.hashtagsAndSeo.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-[#F5F0E8]/14 px-2.5 py-1 text-[0.68rem] text-[#F5F0E8]/70"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
