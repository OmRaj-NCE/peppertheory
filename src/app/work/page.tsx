import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { WorkGallery } from "@/components/sections/WorkGallery";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = buildMetadata({
  title: "Work — Websites, Concepts & Production Reels",
  description:
    "Explore Pepper Theory's selected digital work, live website experiences, concepts, and supplied video production reels — presented honestly without fabricated metrics.",
  path: "/work",
});

export default function WorkPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-[#F5F0E8] pt-32 pb-16 sm:pt-40 sm:pb-20 pt-noise">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-20 right-[-5%] h-96 w-96 rounded-full bg-[#5265F5]/14 blur-[120px]"
        />
        <div className="pt-container relative z-10">
          <SectionHeading
            as="h1"
            eyebrow="Curated Portfolio"
            headline="Work built with personality and"
            editorialAccent="purpose."
            description="Browse live web experiences, digital concepts, and supplied production reels. Ownership labels are kept deliberately neutral — we let the presentation speak without inventing client claims or metrics."
            tone="light"
            accentColor="coral"
          />
        </div>
      </section>

      <section className="bg-[#F5F0E8] pb-24 sm:pb-32">
        <div className="pt-container">
          <WorkGallery />

          <div className="mt-20 flex flex-col gap-5 rounded-[2.25rem] bg-[#17151D] p-8 text-[#F5F0E8] sm:flex-row sm:items-center sm:justify-between sm:p-12">
            <div>
              <p className="eyebrow text-[#C7F36B]">Have a brief in mind?</p>
              <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold uppercase tracking-[-0.02em]">
                Let&apos;s build something built for your brand.
              </h2>
            </div>
            <Button href="/contact" variant="coral" size="lg" showArrow>
              Start a Project
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
