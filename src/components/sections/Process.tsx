import { PROCESS_STAGES } from "@/data/homepage";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TextReveal } from "@/components/animation/TextReveal";
import { LiquidTransition } from "@/components/animation/LiquidTransition";

export function Process() {
  return (
    <section
      id="process"
      data-nav-theme="dark"
      className="relative overflow-hidden bg-[#17151D] text-[#F5F0E8] pt-noise pt-noise-dark"
    >
      <LiquidTransition topColor="#F5F0E8" bottomColor="#17151D" />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-40 right-6 h-80 w-80 rounded-full bg-[#5265F5]/16 blur-[120px]"
      />

      <div className="pt-container relative z-10 py-16 sm:py-20 lg:py-24">
        <SectionHeading
          eyebrow="Our Approach"
          headline="Think clearly. Create boldly. Build"
          editorialAccent="purposefully."
          description="A disciplined five-stage rhythm that keeps creative ideas commercially grounded and technical builds cleanly launched."
          tone="dark"
          accentColor="lime"
        />

        {/* Editorial 5-Stage Timeline */}
        <div className="mt-16 grid gap-5 md:grid-cols-2 lg:grid-cols-5">
          {PROCESS_STAGES.map((stage, idx) => (
            <TextReveal key={stage.number} variant="fade-up" delay={idx * 0.06}>
              <div className="group relative flex h-full flex-col justify-between rounded-[1.75rem] border border-[#F5F0E8]/12 bg-[#F5F0E8]/[0.04] p-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-[#F5F0E8]/28 hover:bg-[#F5F0E8]/[0.07]">
                <div>
                  <div className="flex items-center justify-between">
                    <span
                      className="font-mono text-sm font-bold"
                      style={{ color: stage.accent }}
                    >
                      {stage.number}
                    </span>
                    <span
                      className="h-2.5 w-2.5 rounded-full transition-transform duration-300 group-hover:scale-150"
                      style={{ backgroundColor: stage.accent }}
                      aria-hidden="true"
                    />
                  </div>
                  <h3 className="mt-6 font-display text-2xl font-bold uppercase tracking-[-0.02em] text-[#F5F0E8]">
                    {stage.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#F5F0E8]/70">
                    {stage.description}
                  </p>
                </div>

                <div
                  className="mt-8 h-[2px] w-10 rounded-full transition-all duration-300 group-hover:w-full"
                  style={{ backgroundColor: stage.accent }}
                  aria-hidden="true"
                />
              </div>
            </TextReveal>
          ))}
        </div>
      </div>

      <LiquidTransition topColor="#17151D" bottomColor="#F5F0E8" />
    </section>
  );
}
