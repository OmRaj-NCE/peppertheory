"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { HOMEPAGE_INDUSTRIES } from "@/data/homepage";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/utils";

export function Industries() {
  const [activeId, setActiveId] = useState(HOMEPAGE_INDUSTRIES[0].id);
  const active =
    HOMEPAGE_INDUSTRIES.find((item) => item.id === activeId) ??
    HOMEPAGE_INDUSTRIES[0];

  return (
    <section
      id="industries"
      className="relative overflow-hidden bg-[#F5F0E8] py-18 sm:py-24 lg:py-28 scroll-mt-24"
    >
      <div className="pt-container">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="Connected Solutions by Sector"
            headline="Built for how different businesses actually"
            editorialAccent="grow."
            description="We don't drop identical service lists onto every industry. Explore 20 dedicated sector playbooks, transparent monthly retainers, and our interactive quotation studio."
            tone="light"
            accentColor="blue"
          />
          <div className="flex flex-wrap gap-2.5 self-start lg:self-end shrink-0">
            <Link
              href="/industries"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#17151D]/20 px-4 py-2.5 font-display text-xs font-semibold uppercase tracking-[0.11em] text-[#17151D] transition-colors hover:bg-[#17151D] hover:text-[#F5F0E8]"
            >
              All 20 Industries
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
            <Link
              href="/quotation"
              className="inline-flex items-center gap-1.5 rounded-full bg-[#FF7357] px-4 py-2.5 font-display text-xs font-semibold uppercase tracking-[0.11em] text-[#17151D] transition-colors hover:bg-[#ff856c]"
            >
              Quotation Studio
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="mt-14 grid gap-8 lg:grid-cols-12">
          {/* Interactive Selector List */}
          <div
            role="tablist"
            aria-label="Industries Pepper Theory serves"
            className="flex flex-wrap gap-2.5 lg:col-span-5 lg:flex-col lg:flex-nowrap lg:gap-2"
          >
            {HOMEPAGE_INDUSTRIES.map((ind, idx) => {
              const selected = ind.id === active.id;
              return (
                <button
                  key={ind.id}
                  role="tab"
                  type="button"
                  aria-selected={selected}
                  aria-controls={`industry-panel-${ind.id}`}
                  id={`industry-tab-${ind.id}`}
                  onClick={() => setActiveId(ind.id)}
                  className={cn(
                    "group flex items-center justify-between rounded-2xl border px-4 py-3.5 text-left transition-all duration-300 lg:px-5 lg:py-4",
                    selected
                      ? "border-[#17151D] bg-[#17151D] text-[#F5F0E8] shadow-[0_14px_32px_-16px_rgba(23,21,29,0.55)]"
                      : "border-[#17151D]/12 bg-[#EDE6DA]/60 text-[#17151D] hover:border-[#17151D]/35 hover:bg-[#EDE6DA]"
                  )}
                >
                  <span className="flex items-center gap-3">
                    <span
                      className="h-2.5 w-2.5 shrink-0 rounded-full"
                      style={{ backgroundColor: ind.accent }}
                      aria-hidden="true"
                    />
                    <span className="font-display text-sm sm:text-base font-bold uppercase tracking-[-0.01em]">
                      {ind.name}
                    </span>
                  </span>
                  <span
                    className={cn(
                      "hidden font-mono text-xs sm:inline",
                      selected ? "text-[#C7F36B]" : "text-[#524E5D]"
                    )}
                  >
                    0{idx + 1}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Active Solution Detail Panel */}
          <div
            role="tabpanel"
            id={`industry-panel-${active.id}`}
            aria-labelledby={`industry-tab-${active.id}`}
            className="relative overflow-hidden rounded-[2rem] border border-[#17151D]/12 bg-[#17151D] p-7 text-[#F5F0E8] sm:p-10 lg:col-span-7 flex flex-col justify-between min-h-[380px]"
          >
            {/* Dynamic accent aura */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 -right-20 h-72 w-72 rounded-full opacity-25 blur-[100px] transition-colors duration-500"
              style={{ backgroundColor: active.accent }}
            />

            <div className="relative z-10">
              <span
                className="inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 font-display text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-[#17151D]"
                style={{ backgroundColor: active.accent }}
              >
                {active.name}
              </span>

              <h3 className="mt-5 font-display text-2xl sm:text-4xl font-bold leading-[1.06] tracking-[-0.03em] text-[#F5F0E8]">
                {active.headline}
              </h3>

              <p className="mt-4 max-w-xl text-sm sm:text-base leading-relaxed text-[#F5F0E8]/72">
                {active.challenge}
              </p>

              <ul className="mt-7 grid gap-3 sm:grid-cols-2">
                {active.solutions.map((sol) => (
                  <li
                    key={sol}
                    className="flex items-start gap-2.5 rounded-2xl border border-[#F5F0E8]/10 bg-[#F5F0E8]/[0.05] px-4 py-3 text-sm text-[#F5F0E8]/90"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0"
                      style={{ color: active.accent }}
                      aria-hidden="true"
                    />
                    <span>{sol}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="relative z-10 mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#F5F0E8]/12 pt-6">
              <div>
                <p className="eyebrow text-[#F5F0E8]/45">Primary Focus</p>
                <p className="mt-1 text-sm text-[#F5F0E8]/85">
                  {active.outcomeFocus}
                </p>
              </div>
              <Link
                href={active.href}
                className="group inline-flex items-center gap-2 rounded-full bg-[#F5F0E8] px-5 py-2.5 font-display text-xs font-semibold uppercase tracking-[0.12em] text-[#17151D] transition-colors hover:bg-[#C7F36B]"
              >
                Explore {active.name}
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
