import Image from "next/image";
import { SITE_CONFIG } from "@/lib/site-config";
import { SCROLL_STORY_POSTER } from "@/lib/assets";
import { TextReveal } from "@/components/animation/TextReveal";
import { ScrollParallax } from "@/components/animation/ScrollParallax";
import { ImageReveal } from "@/components/animation/ImageReveal";

export function Manifesto() {
  return (
    <section className="relative overflow-hidden bg-[#EDE6DA] py-18 sm:py-24 lg:py-28">
      {/* Subtle geometric circle accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-1/2 h-80 w-80 -translate-y-1/2 rounded-full border border-[#17151D]/8"
      />

      <div className="pt-container relative z-10">
        <div className="grid gap-14 lg:grid-cols-12 lg:items-start">
          {/* Left Editorial Statement */}
          <div className="lg:col-span-7">
            <TextReveal variant="mask-up">
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#17151D]/12 bg-[#F5F0E8] px-3.5 py-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-[#5265F5]" aria-hidden="true" />
                <span className="eyebrow text-[#17151D]/85">Brand Manifesto</span>
              </div>
            </TextReveal>

            <TextReveal variant="skew-up" delay={0.06}>
              <h2 className="text-display-xl uppercase text-[#17151D]">
                The world doesn&apos;t need more content. It needs{" "}
                <span className="text-editorial-accent normal-case tracking-normal text-[#FF7357] text-[1.12em]">
                  better ideas.
                </span>
              </h2>
            </TextReveal>

            <TextReveal variant="fade-up" delay={0.14}>
              <p className="mt-7 max-w-xl text-base sm:text-lg lg:text-xl leading-relaxed text-[#524E5D]">
                Attention is easy to chase. Meaningful impact takes thought. We
                believe the strongest brands are built when creative thinking
                meets purposeful execution.
              </p>
            </TextReveal>

            {/* Pepper vs Theory Duality Cards */}
            <div className="mt-10 grid gap-4 sm:grid-cols-2">
              <div className="rounded-[1.75rem] bg-[#FF7357] p-6 text-[#17151D] transition-transform duration-300 hover:-translate-y-1">
                <p className="eyebrow text-[#17151D]/70">01 · Pepper</p>
                <p className="mt-3 font-display text-2xl font-bold tracking-[-0.02em]">
                  Bold personality.
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[#17151D]/85">
                  {SITE_CONFIG.philosophy.pepper}
                </p>
              </div>
              <div className="rounded-[1.75rem] bg-[#5265F5] p-6 text-[#F5F0E8] transition-transform duration-300 hover:-translate-y-1">
                <p className="eyebrow text-[#F5F0E8]/75">02 · Theory</p>
                <p className="mt-3 font-display text-2xl font-bold tracking-[-0.02em]">
                  Strategic clarity.
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[#F5F0E8]/88">
                  {SITE_CONFIG.philosophy.theory}
                </p>
              </div>
            </div>
          </div>

          {/* Right Layered Visual Composition */}
          <div className="lg:col-span-5 lg:pt-12">
            <ScrollParallax yOffset={-36}>
              <ImageReveal
                direction="scale"
                className="rounded-[2rem] border border-[#17151D]/12 bg-[#17151D] shadow-[0_30px_70px_-30px_rgba(23,21,29,0.45)]"
              >
                <div className="aspect-video w-full overflow-hidden">
                  <Image
                    src={SCROLL_STORY_POSTER}
                    alt="Pepper Theory combining creative ideas with connected technology"
                    width={1920}
                    height={1080}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="flex items-center justify-between px-5 py-4 text-xs text-[#F5F0E8]/75">
                  <span className="font-display uppercase tracking-[0.12em]">
                    Strategy × Creativity × Tech
                  </span>
                  <span className="h-2 w-2 rounded-full bg-[#C7F36B]" aria-hidden="true" />
                </div>
              </ImageReveal>
            </ScrollParallax>

            <ScrollParallax yOffset={28} rotate={-1.5} className="mt-5 sm:ml-10">
              <div className="rounded-[1.75rem] border border-[#17151D]/10 bg-[#17151D] p-6 text-[#F5F0E8]">
                <p className="font-editorial text-2xl sm:text-3xl italic leading-snug text-[#E9B8D0]">
                  &ldquo;Your business deserves more than ordinary marketing.&rdquo;
                </p>
                <p className="mt-3 font-display text-[0.7rem] uppercase tracking-[0.15em] text-[#F5F0E8]/55">
                  One studio · Connected thinking
                </p>
              </div>
            </ScrollParallax>
          </div>
        </div>
      </div>
    </section>
  );
}
