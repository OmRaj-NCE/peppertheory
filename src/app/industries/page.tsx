import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { IndustriesDirectoryClient } from "@/components/sections/IndustriesDirectoryClient";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = buildMetadata({
  title: "Industries — 20 Sector-Specific Growth & Pricing Playbooks",
  description:
    "Explore tailored strategies, deliverables, and transparent monthly packages (₹20,000, ₹30,000 3-mo min, ₹45,000) across 20 industries including Hospitals, Doctors, Real Estate, Jewellery, Fashion, Cafés & more.",
  path: "/industries",
});

export default function IndustriesIndexPage() {
  return (
    <>
      <section
        data-nav-theme="dark"
        className="relative overflow-hidden bg-[#17151D] pt-32 pb-16 text-[#F5F0E8] sm:pt-40 sm:pb-20 pt-noise pt-noise-dark"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-20 left-[12%] h-80 w-80 rounded-full bg-[#5265F5]/20 blur-[120px]"
        />
        <div className="pt-container relative z-10 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            as="h1"
            eyebrow="20 Dedicated Industry Playbooks"
            headline="Different businesses. Tailored scope &"
            editorialAccent="pricing."
            description="Every sector earns attention differently. Pick your industry to explore tailored deliverables, realistic exclusions, FAQs, and our interactive quotation builder."
            tone="dark"
            accentColor="lime"
          />
          <Button href="/quotation" variant="coral" size="lg" showArrow className="self-start lg:self-end">
            Open Quotation Studio
          </Button>
        </div>
      </section>

      <section className="bg-[#F5F0E8] py-18 sm:py-24">
        <div className="pt-container">
          <IndustriesDirectoryClient />
        </div>
      </section>
    </>
  );
}
