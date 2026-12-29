import Link from "next/link";
import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { INSIGHTS } from "@/data/insights";
import { buildMetadata } from "@/lib/seo";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TextReveal } from "@/components/animation/TextReveal";

export const metadata: Metadata = buildMetadata({
  title: "Insights — Digital Strategy, SEO, Content & Systems",
  description:
    "Practical perspectives on websites, local SEO in India, Instagram strategy, hospitality and real estate marketing, UGC, WhatsApp CRM, and website performance.",
  path: "/insights",
});

export default function InsightsPage() {
  const [featured, ...rest] = INSIGHTS;

  return (
    <>
      <section className="relative overflow-hidden bg-[#F5F0E8] pt-32 pb-16 sm:pt-40 sm:pb-20 pt-noise">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-16 right-[-4%] h-80 w-80 rounded-full bg-[#E9B8D0]/30 blur-[110px]"
        />
        <div className="pt-container relative z-10">
          <SectionHeading
            as="h1"
            eyebrow="Studio Journal"
            headline="Clear thinking on brands, growth &"
            editorialAccent="technology."
            description="No hype, no fabricated case studies, and no recycled fluff — just practical notes on how creative ideas and digital systems work together."
            tone="light"
            accentColor="coral"
          />

          {/* Featured Editorial Article */}
          <Link
            href={`/insights/${featured.slug}`}
            className="group mt-14 grid gap-8 overflow-hidden rounded-[2.25rem] bg-[#17151D] p-8 text-[#F5F0E8] transition-transform hover:-translate-y-1 sm:p-12 lg:grid-cols-12 lg:items-end"
          >
            <div className="lg:col-span-8">
              <div className="flex flex-wrap items-center gap-3">
                <span
                  className="rounded-full px-3.5 py-1 font-display text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-[#17151D]"
                  style={{ backgroundColor: featured.accentHex }}
                >
                  Featured · {featured.category}
                </span>
                <span className="font-mono text-xs text-[#F5F0E8]/55">
                  {featured.readTime}
                </span>
              </div>
              <h2 className="mt-6 text-display-md sm:text-4xl font-bold text-[#F5F0E8]">
                {featured.title}
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#F5F0E8]/74">
                {featured.excerpt}
              </p>
            </div>
            <div className="lg:col-span-4 flex lg:justify-end">
              <span className="inline-flex items-center gap-2 font-display text-xs font-semibold uppercase tracking-[0.12em] text-[#C7F36B]">
                Read Article
                <ArrowUpRight className="h-5 w-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </div>
          </Link>
        </div>
      </section>

      <section className="bg-[#F5F0E8] pb-24 sm:pb-32">
        <div className="pt-container grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {rest.map((article, idx) => (
            <TextReveal key={article.slug} variant="fade-up" delay={(idx % 3) * 0.04}>
              <Link
                href={`/insights/${article.slug}`}
                className="group flex h-full flex-col justify-between rounded-[1.75rem] border border-[#17151D]/12 bg-[#EDE6DA]/70 p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#17151D]/35 hover:bg-[#17151D] hover:text-[#F5F0E8]"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className="rounded-full px-3 py-1 font-display text-[0.65rem] font-semibold uppercase tracking-[0.12em] text-[#17151D]"
                      style={{ backgroundColor: article.accentHex }}
                    >
                      {article.category}
                    </span>
                    <span className="font-mono text-[0.7rem] text-[#524E5D] group-hover:text-[#F5F0E8]/55">
                      {article.readTime}
                    </span>
                  </div>
                  <h2 className="mt-5 font-display text-xl sm:text-2xl font-bold leading-snug tracking-[-0.02em]">
                    {article.title}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-[#524E5D] group-hover:text-[#F5F0E8]/72">
                    {article.excerpt}
                  </p>
                </div>

                <div className="mt-7 inline-flex items-center gap-1.5 font-display text-xs font-semibold uppercase tracking-[0.12em]">
                  <span>Read Note</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </Link>
            </TextReveal>
          ))}
        </div>
      </section>
    </>
  );
}
