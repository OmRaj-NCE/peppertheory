import type { Metadata } from "next";
import { buildBreadcrumbJsonLd, buildMetadata, getCanonicalBase } from "@/lib/seo";
import { SITE_CONFIG } from "@/lib/site-config";
import { PROCESS_STAGES } from "@/data/homepage";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FounderShowcase } from "@/components/animation/FounderShowcase";
import { BrandSculptureLazy } from "@/components/three/BrandSculptureLazy";
import { Button } from "@/components/ui/Button";
import { TextReveal } from "@/components/animation/TextReveal";

export const metadata: Metadata = buildMetadata({
  title: "About — Brand Philosophy & Founders",
  description:
    "Meet Om and Vivek and discover why Pepper Theory exists at the intersection of creative energy, strategic thinking, and digital engineering in Patna, Bihar.",
  path: "/about",
});

const PRINCIPLES = [
  {
    title: "Ideas before noise",
    body: "More content rarely fixes a weak message. Clear thinking comes before cameras roll or code ships.",
    accent: "#FF7357",
  },
  {
    title: "Honest expectations",
    body: "No fake metrics, no invented testimonials, no guaranteed Google rankings. Clarity builds stronger client relationships.",
    accent: "#C7F36B",
  },
  {
    title: "Connected execution",
    body: "Websites, reels, search visibility, and WhatsApp follow-ups perform far better as one system than disconnected tasks.",
    accent: "#5265F5",
  },
  {
    title: "Craft on every screen",
    body: "Desktop impression matters — mobile performance, readability, and touch comfort matter just as much.",
    accent: "#E9B8D0",
  },
];

export default function AboutPage() {
  const base = getCanonicalBase();
  const aboutJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      buildBreadcrumbJsonLd([
        { name: "Home", path: "/" },
        { name: "About", path: "/about" },
      ]),
      ...SITE_CONFIG.founders.map((f) => ({
        "@type": "Person",
        name: f.name,
        jobTitle: f.role,
        worksFor: {
          "@type": "Organization",
          name: SITE_CONFIG.name,
          url: base,
        },
        description: f.bio,
      })),
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutJsonLd) }}
      />
      {/* Brand Story Hero */}
      <section className="relative overflow-hidden bg-[#F5F0E8] pt-32 pb-20 sm:pt-40 sm:pb-28 pt-noise">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-[-6%] h-96 w-96 rounded-full bg-[#FF7357]/16 blur-[120px]"
        />
        <div className="pt-container relative z-10 grid gap-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <p className="eyebrow text-[#5265F5]">About Pepper Theory</p>
            <h1 className="mt-5 text-display-xl uppercase text-[#17151D]">
              Creative thinking meets digital{" "}
              <span className="text-editorial-accent normal-case tracking-normal text-[#FF7357]">
                execution.
              </span>
            </h1>
            <p className="mt-6 max-w-xl text-base sm:text-xl leading-relaxed text-[#524E5D]">
              Pepper Theory exists at the intersection of bold creative energy
              and structured technology. We believe a business deserves more
              than disconnected marketing activities — it deserves one coherent
              digital presence.
            </p>
            <p className="mt-4 max-w-xl text-sm sm:text-base leading-relaxed text-[#524E5D]">
              Based in {SITE_CONFIG.location.display}, focused on ambitious
              brands across {SITE_CONFIG.location.primaryMarket} with a global
              outlook.
            </p>
          </div>
          <div className="lg:col-span-5">
            <BrandSculptureLazy />
          </div>
        </div>
      </section>

      {/* Meaning of Pepper & Theory */}
      <section
        data-nav-theme="dark"
        className="bg-[#17151D] py-20 text-[#F5F0E8] sm:py-28 pt-noise pt-noise-dark"
      >
        <div className="pt-container grid gap-6 md:grid-cols-2">
          <TextReveal variant="fade-up">
            <div className="h-full rounded-[2rem] bg-[#FF7357] p-8 text-[#17151D] sm:p-10">
              <p className="eyebrow text-[#17151D]/70">The Name · Part 01</p>
              <h2 className="mt-4 font-display text-4xl font-bold uppercase tracking-[-0.03em]">
                Pepper
              </h2>
              <p className="mt-4 text-base sm:text-lg leading-relaxed text-[#17151D]/88">
                {SITE_CONFIG.philosophy.pepper}
              </p>
            </div>
          </TextReveal>
          <TextReveal variant="fade-up" delay={0.08}>
            <div className="h-full rounded-[2rem] bg-[#5265F5] p-8 text-[#F5F0E8] sm:p-10">
              <p className="eyebrow text-[#F5F0E8]/75">The Name · Part 02</p>
              <h2 className="mt-4 font-display text-4xl font-bold uppercase tracking-[-0.03em]">
                Theory
              </h2>
              <p className="mt-4 text-base sm:text-lg leading-relaxed text-[#F5F0E8]/90">
                {SITE_CONFIG.philosophy.theory}
              </p>
            </div>
          </TextReveal>
        </div>
      </section>

      {/* Founders */}
      <section className="bg-[#F5F0E8] py-20 sm:py-28">
        <div className="pt-container">
          <SectionHeading
            eyebrow="Leadership"
            headline="Two different minds. One shared"
            editorialAccent="direction."
            description="Om and Vivek both collaborate across strategy, client relationships, and project quality."
            tone="light"
            accentColor="coral"
            className="mb-14"
          />
          <FounderShowcase />
        </div>
      </section>

      {/* Principles */}
      <section className="bg-[#EDE6DA] py-20 sm:py-28">
        <div className="pt-container">
          <SectionHeading
            eyebrow="Studio Principles"
            headline="How we prefer to"
            editorialAccent="work."
            tone="light"
            accentColor="blue"
          />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {PRINCIPLES.map((p) => (
              <div
                key={p.title}
                className="rounded-[1.75rem] border border-[#17151D]/10 bg-[#F5F0E8] p-6"
              >
                <span
                  className="inline-block h-3 w-3 rounded-full"
                  style={{ backgroundColor: p.accent }}
                  aria-hidden="true"
                />
                <h3 className="mt-5 font-display text-xl font-bold text-[#17151D]">
                  {p.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#524E5D]">
                  {p.body}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-14 grid gap-4 sm:grid-cols-5">
            {PROCESS_STAGES.map((st) => (
              <div
                key={st.number}
                className="rounded-2xl bg-[#17151D] p-5 text-[#F5F0E8]"
              >
                <span
                  className="font-mono text-xs font-bold"
                  style={{ color: st.accent }}
                >
                  {st.number}
                </span>
                <p className="mt-2 font-display text-lg font-bold uppercase">
                  {st.title}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-14 text-center">
            <Button href="/contact" variant="dark" size="lg" showArrow>
              Start a Conversation
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
