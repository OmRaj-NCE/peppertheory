import Link from "next/link";
import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { INDUSTRIES } from "@/data/industries";
import { buildMetadata } from "@/lib/seo";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TextReveal } from "@/components/animation/TextReveal";

export const metadata: Metadata = buildMetadata({
  title: "Industries — Connected Digital Solutions by Sector",
  description:
    "How Pepper Theory unites websites, video, UGC, SEO, 3D visualisation, and CRM automation for Real Estate, Healthcare, Hospitality, Education, E-commerce, and Automotive.",
  path: "/industries",
});

export default function IndustriesIndexPage() {
  return (
    <>
      <section
        data-nav-theme="dark"
        className="relative overflow-hidden bg-[#17151D] pt-32 pb-20 text-[#F5F0E8] sm:pt-40 sm:pb-24 pt-noise pt-noise-dark"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-20 left-[12%] h-80 w-80 rounded-full bg-[#5265F5]/20 blur-[120px]"
        />
        <div className="pt-container relative z-10">
          <SectionHeading
            as="h1"
            eyebrow="Six Core Verticals"
            headline="Connected solutions built around real"
            editorialAccent="buyer journeys."
            description="Different sectors earn trust differently. Explore how our creative, engineering, search, and automation capabilities combine for each industry."
            tone="dark"
            accentColor="lime"
          />
        </div>
      </section>

      <section className="bg-[#F5F0E8] py-20 sm:py-28">
        <div className="pt-container grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {INDUSTRIES.map((ind, idx) => (
            <TextReveal key={ind.slug} variant="fade-up" delay={(idx % 3) * 0.05}>
              <Link
                href={`/industries/${ind.slug}`}
                className="group flex h-full flex-col justify-between rounded-[2rem] border border-[#17151D]/12 bg-[#17151D] p-7 text-[#F5F0E8] transition-all duration-300 hover:-translate-y-1.5"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span
                      className="inline-flex h-8 w-8 items-center justify-center rounded-full font-mono text-xs font-bold text-[#17151D]"
                      style={{ backgroundColor: ind.accentHex }}
                    >
                      {ind.number}
                    </span>
                    <ArrowUpRight className="h-5 w-5 text-[#F5F0E8]/60 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#C7F36B]" />
                  </div>
                  <h2 className="mt-6 font-display text-2xl sm:text-3xl font-bold uppercase tracking-[-0.03em]">
                    {ind.name}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-[#F5F0E8]/72">
                    {ind.heroSubcopy}
                  </p>
                </div>

                <div className="mt-7 flex flex-wrap gap-1.5">
                  {ind.connectedSolutions.slice(0, 3).map((s) => (
                    <span
                      key={s.title}
                      className="rounded-full border border-[#F5F0E8]/14 bg-[#F5F0E8]/[0.05] px-2.5 py-1 text-[0.68rem] text-[#F5F0E8]/80"
                    >
                      {s.serviceLabel}
                    </span>
                  ))}
                </div>
              </Link>
            </TextReveal>
          ))}
        </div>
      </section>
    </>
  );
}
