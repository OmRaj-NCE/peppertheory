import { Suspense } from "react";
import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { QuotationStudio } from "@/components/quotation/QuotationStudio";

export const metadata: Metadata = buildMetadata({
  title: "Quotation Studio — Interactive Preliminary Estimate Builder",
  description:
    "Build a transparent, industry-specific Pepper Theory preliminary estimate across 20 sectors, three monthly packages (₹20k, ₹30k 3-mo min, ₹45k), and optional add-ons.",
  path: "/quotation",
});

export default function QuotationPage() {
  return (
    <section className="relative min-h-svh overflow-hidden bg-[#F5F0E8] pt-28 pb-20 sm:pt-36 sm:pb-28 pt-noise print:bg-white print:pt-0 print:pb-0">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-[-6%] h-96 w-96 rounded-full bg-[#5265F5]/14 blur-[125px] print:hidden"
      />
      <div className="pt-container relative z-10">
        <div className="mb-10 max-w-3xl print:hidden">
          <p className="eyebrow text-[#FF7357]">Interactive Quotation Studio</p>
          <h1 className="mt-3 text-display-xl uppercase text-[#17151D]">
            Let&apos;s put a number on your next{" "}
            <span className="text-editorial-accent normal-case tracking-normal text-[#5265F5]">
              big idea.
            </span>
          </h1>
          <p className="mt-4 text-base sm:text-lg leading-relaxed text-[#524E5D]">
            No mystery retainers or hidden exclusions. Choose your industry, shape
            your deliverables, and reveal a downloadable Preliminary Estimate in minutes.
          </p>
        </div>

        <Suspense fallback={<div className="h-96 rounded-[2rem] bg-[#EDE6DA]" />}>
          <QuotationStudio />
        </Suspense>
      </div>
    </section>
  );
}
