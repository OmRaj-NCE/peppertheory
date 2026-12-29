import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  getCatalogIndustryBySlug,
  INDUSTRY_CATALOG,
} from "@/data/industries-catalog";
import { buildMetadata } from "@/lib/seo";
import { QuotationStudio } from "@/components/quotation/QuotationStudio";

interface PageProps {
  params: Promise<{ industry: string }>;
}

export function generateStaticParams() {
  return INDUSTRY_CATALOG.map((i) => ({ industry: i.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { industry: slug } = await params;
  const ind = getCatalogIndustryBySlug(slug);
  if (!ind) return buildMetadata({ title: "Quotation Not Found", noIndex: true });

  return buildMetadata({
    title: `${ind.name} Quotation — Preliminary Estimate Builder`,
    description: `Generate a tailored Preliminary Estimate for ${ind.name} digital marketing, content, SEO, and growth packages from Pepper Theory.`,
    path: `/quotation/${ind.slug}`,
  });
}

export default async function IndustryQuotationPage({ params }: PageProps) {
  const { industry: slug } = await params;
  const ind = getCatalogIndustryBySlug(slug);
  if (!ind) notFound();

  return (
    <section className="relative min-h-svh overflow-hidden bg-[#F5F0E8] pt-28 pb-20 sm:pt-36 sm:pb-28 pt-noise print:bg-white print:pt-0 print:pb-0">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-[-6%] h-96 w-96 rounded-full opacity-18 blur-[125px] print:hidden"
        style={{ backgroundColor: ind.accentHex }}
      />
      <div className="pt-container relative z-10">
        <div className="mb-10 max-w-3xl print:hidden">
          <p className="eyebrow text-[#5265F5]">
            Quotation Studio · {ind.name}
          </p>
          <h1 className="mt-3 text-display-xl uppercase text-[#17151D]">
            {ind.name}{" "}
            <span className="text-editorial-accent normal-case tracking-normal text-[#FF7357]">
              estimate.
            </span>
          </h1>
          <p className="mt-4 text-base sm:text-lg leading-relaxed text-[#524E5D]">
            Pre-loaded with {ind.name} deliverables, realistic scope boundaries, and
            transparent pricing (₹20k · ₹30k 3-mo min · ₹45k / month).
          </p>
        </div>

        <Suspense fallback={<div className="h-96 rounded-[2rem] bg-[#EDE6DA]" />}>
          <QuotationStudio initialIndustrySlug={ind.slug} />
        </Suspense>
      </div>
    </section>
  );
}
