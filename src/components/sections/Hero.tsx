import { ArrowDownRight, MessageCircle, Play } from "lucide-react";
import { SITE_CONFIG } from "@/lib/site-config";
import { Button } from "@/components/ui/Button";
import { HeroReveal } from "@/components/animation/HeroReveal";
import { MagneticButton } from "@/components/animation/MagneticButton";
import { ScrollParallax } from "@/components/animation/ScrollParallax";
import { BrandSculptureLazy } from "@/components/three/BrandSculptureLazy";
import { PreloaderReplayButton } from "@/components/animation/PreloaderReplayButton";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-[#F5F0E8] pt-28 sm:pt-32 lg:pt-36 pt-noise">
      {/* Controlled studio colour aura */}
      <div
        className="pointer-events-none absolute -top-12 right-[-5%] h-[30rem] w-[30rem] rounded-full bg-[#FF7357]/16 blur-[130px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-12 left-[-6%] h-[26rem] w-[26rem] rounded-full bg-[#5265F5]/14 blur-[125px]"
        aria-hidden="true"
      />

      <div className="pt-container relative z-10 pb-14 sm:pb-20 lg:pb-24">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-8">
          {/* Left: Kinetic Typography & Conversion Stack */}
          <div className="lg:col-span-7">
            <div className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-[#17151D]/12 bg-[#17151D]/[0.04] px-4 py-2 sm:mb-8">
              <span
                className="h-2 w-2 rounded-full bg-[#FF7357] animate-pt-pulse-soft"
                aria-hidden="true"
              />
              <span className="eyebrow text-[#17151D]/85">
                {SITE_CONFIG.positioning} · {SITE_CONFIG.location.city}
              </span>
            </div>

            <HeroReveal
              lines={[
                { text: "We make brands" },
                { text: "impossible", accent: true },
                { text: "to ignore.", accentWord: "ignore." },
              ]}
            >
              <p className="pt-hero-stagger mt-7 max-w-xl text-base sm:text-lg lg:text-xl leading-relaxed text-[#524E5D]">
                We bring creativity, technology and strategy together to build
                brands, digital experiences and growth systems that move
                businesses forward.
              </p>

              <div className="pt-hero-stagger mt-8 flex flex-wrap items-center gap-3 sm:mt-10 sm:gap-3.5">
                <MagneticButton>
                  <Button href="/contact" variant="coral" size="lg" showArrow>
                    Let&apos;s Talk
                  </Button>
                </MagneticButton>
                <MagneticButton>
                  <Button href="#selected-work" variant="dark" size="lg">
                    Explore Our Work
                    <ArrowDownRight
                      className="ml-1.5 inline h-4 w-4"
                      aria-hidden="true"
                    />
                  </Button>
                </MagneticButton>
              </div>

              {/* Subtle quick-proof trust line (zero invented stats!) */}
              <div className="pt-hero-stagger mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-[#17151D]/10 pt-5 text-xs text-[#524E5D]">
                <span className="font-display font-semibold uppercase tracking-[0.12em] text-[#17151D]">
                  Patna · India · Global Vision
                </span>
                <a
                  href={SITE_CONFIG.contact.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-medium text-[#17151D]/80 transition-colors hover:text-[#FF7357]"
                >
                  <MessageCircle className="h-3.5 w-3.5 text-[#FF7357]" aria-hidden="true" />
                  WhatsApp {SITE_CONFIG.contact.whatsappDisplay}
                </a>
                <PreloaderReplayButton
                  label="Watch Intro"
                  icon={<Play className="h-3 w-3 fill-current" aria-hidden="true" />}
                  className="border-transparent bg-transparent px-2 py-1 text-[0.7rem] text-[#17151D]/75 hover:bg-[#17151D]/[0.06] hover:text-[#17151D]"
                />
              </div>
            </HeroReveal>
          </div>

          {/* Right: Selective 3D Brand Sculpture */}
          <div className="relative lg:col-span-5">
            <ScrollParallax yOffset={-32} rotate={1.5}>
              <BrandSculptureLazy />
            </ScrollParallax>

            {/* Editorial corner pill */}
            <div className="pointer-events-none absolute -bottom-4 left-4 hidden rounded-full border border-[#17151D]/12 bg-[#F5F0E8]/92 px-4 py-2 shadow-lg backdrop-blur-md sm:inline-flex sm:items-center sm:gap-2">
              <span className="h-2 w-2 rounded-full bg-[#C7F36B]" aria-hidden="true" />
              <span className="eyebrow text-[#17151D]">
                Creativity × Technology
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Full-bleed Studio Marquee Band */}
      <div className="relative z-10 overflow-hidden bg-[#17151D] py-4 text-[#F5F0E8]">
        <div className="flex w-max items-center gap-10 whitespace-nowrap animate-pt-marquee">
          {[
            ...SITE_CONFIG.supportingStatements,
            ...SITE_CONFIG.supportingStatements,
          ].map((statement, idx) => (
            <span
              key={idx}
              className="inline-flex items-center gap-10 font-display text-xs sm:text-sm font-semibold uppercase tracking-[0.15em]"
            >
              <span>{statement}</span>
              <span
                className="h-2 w-2 rounded-full"
                style={{
                  backgroundColor:
                    idx % 3 === 0
                      ? "#FF7357"
                      : idx % 3 === 1
                        ? "#C7F36B"
                        : "#5265F5",
                }}
                aria-hidden="true"
              />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
