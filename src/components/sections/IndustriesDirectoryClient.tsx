"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight, FileText } from "lucide-react";
import { INDUSTRY_CATALOG, INDUSTRY_GROUPS } from "@/data/industries-catalog";
import { cn } from "@/lib/utils";

export function IndustriesDirectoryClient() {
  const [activeGroup, setActiveGroup] = useState<string>("All");

  const filtered =
    activeGroup === "All"
      ? INDUSTRY_CATALOG
      : INDUSTRY_CATALOG.filter((i) => i.group === activeGroup);

  return (
    <div className="space-y-10">
      {/* Group Filter Pills */}
      <div
        role="tablist"
        aria-label="Filter industries by category"
        className="flex flex-wrap gap-2"
      >
        {["All", ...INDUSTRY_GROUPS].map((grp) => {
          const active = activeGroup === grp;
          return (
            <button
              key={grp}
              role="tab"
              type="button"
              aria-selected={active}
              onClick={() => setActiveGroup(grp)}
              className={cn(
                "rounded-full border px-4 py-2 font-display text-xs font-semibold uppercase tracking-[0.1em] transition-colors",
                active
                  ? "border-[#17151D] bg-[#17151D] text-[#C7F36B]"
                  : "border-[#17151D]/16 bg-[#EDE6DA]/70 text-[#17151D] hover:border-[#17151D]/45"
              )}
            >
              {grp}
            </button>
          );
        })}
      </div>

      {/* 20 Industry Cards */}
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((ind) => (
          <article
            key={ind.slug}
            className="group flex flex-col justify-between rounded-[2rem] border border-[#17151D]/12 bg-[#17151D] p-7 text-[#F5F0E8] transition-all duration-300 hover:-translate-y-1"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full font-mono text-xs font-bold text-[#17151D]"
                  style={{ backgroundColor: ind.accentHex }}
                >
                  {ind.number}
                </span>
                <span className="eyebrow text-[#F5F0E8]/55">
                  {ind.isResearchedAddition ? "Researched · " : ""}
                  {ind.group}
                </span>
              </div>

              <h2 className="mt-5 font-display text-2xl font-bold uppercase tracking-[-0.02em]">
                {ind.name}
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[#F5F0E8]/72">
                {ind.heroSubcopy}
              </p>

              <p className="mt-4 text-xs text-[#C7F36B]">
                Packages: ₹20k · ₹30k (3-mo min) · ₹45k / mo
              </p>
            </div>

            <div className="mt-7 flex items-center justify-between border-t border-[#F5F0E8]/12 pt-4">
              <Link
                href={`/industries/${ind.slug}`}
                className="inline-flex items-center gap-1.5 font-display text-xs font-semibold uppercase tracking-[0.12em] text-[#F5F0E8] hover:text-[#FF7357]"
              >
                Explore Page
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href={`/quotation/${ind.slug}`}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#F5F0E8]/10 px-3 py-1.5 font-display text-[0.66rem] font-semibold uppercase tracking-[0.1em] text-[#C7F36B] hover:bg-[#C7F36B] hover:text-[#17151D]"
              >
                <FileText className="h-3 w-3" aria-hidden="true" />
                Get Quote
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
