import { SectionHeading } from "@/components/ui/SectionHeading";
import { FounderShowcase } from "@/components/animation/FounderShowcase";

export function Founders() {
  return (
    <section id="founders" className="bg-[#F5F0E8] py-18 sm:py-24 lg:py-28 scroll-mt-24">
      <div className="pt-container">
        <SectionHeading
          eyebrow="The Founders"
          headline="Two different minds. One shared"
          editorialAccent="direction."
          description="Both founders collaborate on strategy, client relationships, and project quality — uniting engineering clarity with creative production energy."
          tone="light"
          accentColor="coral"
          className="mb-14"
        />
        <FounderShowcase />
      </div>
    </section>
  );
}
