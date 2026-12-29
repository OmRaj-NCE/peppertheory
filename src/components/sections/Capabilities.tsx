import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { HOMEPAGE_CAPABILITIES } from "@/data/homepage";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TextReveal } from "@/components/animation/TextReveal";
import { cn } from "@/lib/utils";

const ACCENT_MAP = {
  blue: {
    bar: "bg-[#5265F5]",
    badge: "bg-[#5265F5] text-[#F5F0E8]",
    hoverBorder: "hover:border-[#5265F5]/60",
    num: "text-[#5265F5]",
  },
  coral: {
    bar: "bg-[#FF7357]",
    badge: "bg-[#FF7357] text-[#17151D]",
    hoverBorder: "hover:border-[#FF7357]/60",
    num: "text-[#FF7357]",
  },
  lime: {
    bar: "bg-[#C7F36B]",
    badge: "bg-[#C7F36B] text-[#17151D]",
    hoverBorder: "hover:border-[#C7F36B]",
    num: "text-[#17151D]",
  },
  pink: {
    bar: "bg-[#E9B8D0]",
    badge: "bg-[#E9B8D0] text-[#17151D]",
    hoverBorder: "hover:border-[#E9B8D0]",
    num: "text-[#17151D]",
  },
};

export function Capabilities() {
  return (
    <section
      id="capabilities"
      className="relative overflow-hidden bg-[#F5F0E8] py-18 sm:py-24 lg:py-28 scroll-mt-24"
    >
      <div className="pt-container">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="Four Connected Divisions"
            headline="We don't just make things look good. We make them"
            editorialAccent="work."
            description="Every capability supports the next — from the website your customers land on to the content they watch and the systems that capture every enquiry."
            tone="light"
            accentColor="coral"
          />
          <Link
            href="/services"
            className="group inline-flex shrink-0 items-center gap-2 self-start rounded-full border border-[#17151D]/20 px-5 py-3 font-display text-xs font-semibold uppercase tracking-[0.12em] text-[#17151D] transition-colors hover:bg-[#17151D] hover:text-[#F5F0E8] lg:self-end"
          >
            View All 8 Services
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>

        {/* Distinct Editorial Horizontal Capability Bands */}
        <div className="mt-14 divide-y divide-[#17151D]/12 border-y border-[#17151D]/12">
          {HOMEPAGE_CAPABILITIES.map((cap, idx) => {
            const theme = ACCENT_MAP[cap.accent];
            return (
              <TextReveal key={cap.number} variant="fade-up" delay={idx * 0.05}>
                <Link
                  href={cap.href}
                  className={cn(
                    "group relative grid gap-6 py-9 transition-colors duration-300 hover:bg-[#EDE6DA]/70 px-3 -mx-3 rounded-2xl sm:px-6 sm:-mx-6 lg:grid-cols-12 lg:items-center lg:py-11",
                    theme.hoverBorder
                  )}
                >
                  {/* Number + Title */}
                  <div className="lg:col-span-4 flex items-baseline gap-4">
                    <span
                      className={cn(
                        "inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full font-mono text-xs font-bold",
                        theme.badge
                      )}
                    >
                      {cap.number}
                    </span>
                    <h3 className="font-display text-2xl sm:text-3xl font-bold uppercase tracking-[-0.03em] text-[#17151D] transition-transform duration-300 group-hover:translate-x-1">
                      {cap.title}
                    </h3>
                  </div>

                  {/* Description + Problem Solved */}
                  <div className="lg:col-span-5 space-y-2.5">
                    <p className="text-base leading-relaxed text-[#17151D]/90">
                      {cap.summary}
                    </p>
                    <p className="text-xs sm:text-sm leading-relaxed text-[#524E5D]">
                      {cap.problemSolved}
                    </p>
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {cap.includes.map((chip) => (
                        <span
                          key={chip}
                          className="rounded-full border border-[#17151D]/12 bg-[#F5F0E8] px-2.5 py-1 text-[0.7rem] font-medium text-[#17151D]/80"
                        >
                          {chip}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Action CTA */}
                  <div className="lg:col-span-3 flex items-center lg:justify-end">
                    <span className="inline-flex items-center gap-2 font-display text-xs font-semibold uppercase tracking-[0.12em] text-[#17151D]">
                      <span>{cap.ctaLabel}</span>
                      <span
                        className={cn(
                          "inline-flex h-10 w-10 items-center justify-center rounded-full transition-transform duration-300 group-hover:scale-110 group-hover:rotate-12",
                          theme.badge
                        )}
                      >
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </span>
                    </span>
                  </div>
                </Link>
              </TextReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
