import Link from "next/link";
import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { SERVICES } from "@/data/services";
import { buildMetadata } from "@/lib/seo";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TextReveal } from "@/components/animation/TextReveal";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = buildMetadata({
  title: "Services — Brand, Web, SEO, Video & Automation",
  description:
    "Explore Pepper Theory's eight connected capabilities: Web Development, SEO & Google Growth, Social Media, Video Production, UGC, 3D Visualisation, Performance Marketing, and CRM & Automation.",
  path: "/services",
});

export default function ServicesIndexPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-[#F5F0E8] pt-32 pb-20 sm:pt-40 sm:pb-24 pt-noise">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-20 right-[-5%] h-96 w-96 rounded-full bg-[#FF7357]/16 blur-[120px]"
        />
        <div className="pt-container relative z-10">
          <SectionHeading
            as="h1"
            eyebrow="Eight Connected Capabilities"
            headline="Everything needed to make a brand"
            editorialAccent="impossible to ignore."
            description="From high-speed websites and local SEO to vertical reels, creator-led UGC, 3D walkthroughs, and automated WhatsApp pipelines — built to work as one connected system."
            tone="light"
            accentColor="coral"
          />
        </div>
      </section>

      <section className="bg-[#F5F0E8] pb-24 sm:pb-32">
        <div className="pt-container grid gap-5 md:grid-cols-2">
          {SERVICES.map((svc, idx) => (
            <TextReveal key={svc.slug} variant="fade-up" delay={(idx % 2) * 0.06}>
              <Link
                href={`/services/${svc.slug}`}
                className="group flex h-full flex-col justify-between rounded-[2rem] border border-[#17151D]/12 bg-[#EDE6DA]/70 p-7 transition-all duration-300 hover:-translate-y-1 hover:bg-[#17151D] hover:text-[#F5F0E8] sm:p-9"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span
                      className="inline-flex h-9 w-9 items-center justify-center rounded-full font-mono text-xs font-bold text-[#17151D]"
                      style={{ backgroundColor: svc.accentHex }}
                    >
                      {svc.number}
                    </span>
                    <span className="eyebrow text-[#524E5D] group-hover:text-[#F5F0E8]/60">
                      {svc.division}
                    </span>
                  </div>
                  <h2 className="mt-6 font-display text-2xl sm:text-3xl font-bold uppercase tracking-[-0.03em]">
                    {svc.name}
                  </h2>
                  <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#524E5D] group-hover:text-[#F5F0E8]/74">
                    {svc.heroSubcopy}
                  </p>
                </div>

                <div className="mt-8 flex items-center justify-between border-t border-[#17151D]/10 pt-5 group-hover:border-[#F5F0E8]/12">
                  <span className="font-display text-xs font-semibold uppercase tracking-[0.12em]">
                    Explore Service
                  </span>
                  <ArrowUpRight className="h-5 w-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </Link>
            </TextReveal>
          ))}
        </div>

        <div className="pt-container mt-14 text-center">
          <p className="text-sm text-[#524E5D]">
            Not sure which combination fits your business best?
          </p>
          <div className="mt-4">
            <Button href="/contact" variant="coral" size="lg" showArrow>
              Tell Us Your Challenge
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
