import { MessageCircle } from "lucide-react";
import { SITE_CONFIG } from "@/lib/site-config";
import { Button } from "@/components/ui/Button";
import { MagneticButton } from "@/components/animation/MagneticButton";
import { TextReveal } from "@/components/animation/TextReveal";

export function FinalCTA() {
  return (
    <section className="relative overflow-hidden bg-[#F5F0E8] pb-8 pt-6 sm:pt-10">
      <div className="pt-container">
        <div className="relative overflow-hidden rounded-[2.5rem] bg-[#FF7357] px-6 py-16 text-[#17151D] sm:px-12 sm:py-24 lg:px-16">
          {/* Playful studio geometry */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-20 -right-16 h-72 w-72 rounded-full bg-[#C7F36B]/75 blur-2xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 left-[12%] h-64 w-64 rounded-full bg-[#E9B8D0]/65 blur-2xl"
          />

          <div className="relative z-10 max-w-4xl">
            <p className="eyebrow inline-flex items-center gap-2 rounded-full bg-[#17151D]/10 px-4 py-1.5 text-[#17151D]">
              Start a conversation
            </p>

            <TextReveal variant="mask-up" className="mt-6">
              <h2 className="text-display-xl uppercase text-[#17151D]">
                Let&apos;s make something{" "}
                <span className="text-editorial-accent normal-case tracking-normal text-[#F5F0E8]">
                  uncommon.
                </span>
              </h2>
            </TextReveal>

            <p className="mt-6 max-w-2xl text-base sm:text-lg lg:text-xl leading-relaxed text-[#17151D]/85">
              Have an idea, a business, or a challenge worth solving? Reach out
              directly on WhatsApp or tell us about your goals and we&apos;ll map
              the clearest path forward.
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <MagneticButton>
                <Button
                  href={SITE_CONFIG.contact.whatsappHref}
                  external
                  variant="dark"
                  size="lg"
                >
                  <MessageCircle className="mr-2 inline h-4 w-4 text-[#C7F36B]" aria-hidden="true" />
                  WhatsApp {SITE_CONFIG.contact.whatsappDisplay}
                </Button>
              </MagneticButton>
              <MagneticButton>
                <Button href="/contact" variant="cream" size="lg" showArrow>
                  Start a Project Brief
                </Button>
              </MagneticButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
