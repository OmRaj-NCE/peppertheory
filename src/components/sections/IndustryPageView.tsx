import Link from "next/link";
import { AlertCircle, ArrowUpRight, ChevronRight, MessageCircle } from "lucide-react";
import type { IndustryData } from "@/data/industries";
import { cn, formatWhatsAppUrl } from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import { VideoPlayer } from "@/components/ui/VideoPlayer";
import { MagneticButton } from "@/components/animation/MagneticButton";
import { TextReveal } from "@/components/animation/TextReveal";

interface IndustryPageViewProps {
  industry: IndustryData;
}

export function IndustryPageView({ industry }: IndustryPageViewProps) {
  const waHref = formatWhatsAppUrl(
    `Hi Pepper Theory, I'd like to discuss digital solutions for my ${industry.name} business.`
  );

  return (
    <>
      {/* Editorial Dark Hero */}
      <section
        data-nav-theme="dark"
        className="relative overflow-hidden bg-[#17151D] pt-28 pb-20 text-[#F5F0E8] sm:pt-36 sm:pb-28 pt-noise pt-noise-dark"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-[-6%] h-[30rem] w-[30rem] rounded-full opacity-22 blur-[130px]"
          style={{ backgroundColor: industry.accentHex }}
        />

        <div className="pt-container relative z-10">
          <nav
            aria-label="Breadcrumb"
            className="mb-7 flex flex-wrap items-center gap-1.5 text-xs font-display uppercase tracking-[0.12em] text-[#F5F0E8]/60"
          >
            <Link href="/" className="hover:underline">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5 opacity-50" aria-hidden="true" />
            <Link href="/industries" className="hover:underline">
              Industries
            </Link>
            <ChevronRight className="h-3.5 w-3.5 opacity-50" aria-hidden="true" />
            <span style={{ color: industry.accentHex }}>{industry.name}</span>
          </nav>

          <div
            className={cn(
              "grid gap-12 lg:items-center",
              industry.videoSample ? "lg:grid-cols-12" : "max-w-4xl"
            )}
          >
            <div className={industry.videoSample ? "lg:col-span-7" : undefined}>
              <span
                className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 font-display text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-[#17151D]"
                style={{ backgroundColor: industry.accentHex }}
              >
                {industry.number} · {industry.name}
              </span>

              <h1 className="mt-6 text-display-xl uppercase text-[#F5F0E8]">
                {industry.heroHeadline}{" "}
                <span
                  className="text-editorial-accent normal-case tracking-normal text-[1.12em]"
                  style={{ color: industry.accentHex }}
                >
                  {industry.heroAccent}
                </span>
              </h1>

              <p className="mt-6 max-w-2xl text-base sm:text-lg lg:text-xl leading-relaxed text-[#F5F0E8]/74">
                {industry.heroSubcopy}
              </p>

              <div className="mt-9 flex flex-wrap gap-3.5">
                <MagneticButton>
                  <Button href="/contact" variant="coral" size="lg" showArrow>
                    Plan Your {industry.name} Strategy
                  </Button>
                </MagneticButton>
                <Button href={waHref} external variant="outline-light" size="lg">
                  <MessageCircle className="mr-1.5 inline h-4 w-4" aria-hidden="true" />
                  WhatsApp
                </Button>
              </div>
            </div>

            {industry.videoSample && (
              <div className="lg:col-span-5">
                <div className="mx-auto max-w-[300px]">
                  <VideoPlayer
                    src={industry.videoSample.src}
                    title={industry.videoSample.title}
                    aspect={industry.videoSample.aspect}
                    preload="none"
                    className="border border-[#F5F0E8]/14 shadow-2xl"
                  />
                  <p className="mt-3 text-center text-xs text-[#F5F0E8]/55">
                    {industry.videoSample.caption}
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Sector Challenge */}
      <section className="bg-[#EDE6DA] py-20 sm:py-28">
        <div className="pt-container grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="eyebrow text-[#5265F5]">Industry Reality</p>
            <h2 className="mt-4 text-display-md text-[#17151D]">
              {industry.challengeTitle}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#524E5D]">
              {industry.challengeBody}
            </p>
          </div>
          <div className="lg:col-span-7 grid gap-3.5 sm:grid-cols-2">
            {industry.challenges.map((ch, idx) => (
              <div
                key={ch}
                className="rounded-[1.5rem] border border-[#17151D]/10 bg-[#F5F0E8] p-6"
              >
                <span className="font-mono text-xs font-bold text-[#FF7357]">
                  0{idx + 1}
                </span>
                <p className="mt-3 text-sm sm:text-base font-medium leading-relaxed text-[#17151D]">
                  {ch}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Healthcare / Ethical Guardrail Note */}
      {industry.noteBanner && (
        <section className="bg-[#EDE6DA] pb-8">
          <div className="pt-container">
            <div className="flex flex-col gap-3 rounded-[1.75rem] bg-[#17151D] p-6 text-[#F5F0E8] sm:flex-row sm:items-start sm:gap-5 sm:p-8">
              <AlertCircle
                className="h-6 w-6 shrink-0"
                style={{ color: industry.accentHex }}
                aria-hidden="true"
              />
              <div>
                <h3 className="font-display text-lg font-bold">
                  {industry.noteBanner.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#F5F0E8]/76">
                  {industry.noteBanner.body}
                </p>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Connected Capabilities Grid */}
      <section className="bg-[#F5F0E8] py-20 sm:py-28">
        <div className="pt-container">
          <div className="max-w-3xl">
            <p className="eyebrow text-[#FF7357]">Connected System</p>
            <h2 className="mt-3 text-display-lg uppercase text-[#17151D]">
              How our capabilities work{" "}
              <span className="text-editorial-accent normal-case tracking-normal text-[#5265F5]">
                together.
              </span>
            </h2>
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-2">
            {industry.connectedSolutions.map((sol, idx) => (
              <TextReveal key={sol.title} variant="fade-up" delay={idx * 0.05}>
                <Link
                  href={sol.serviceHref}
                  className="group flex h-full flex-col justify-between rounded-[2rem] border border-[#17151D]/12 bg-[#EDE6DA]/70 p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#17151D]/35 hover:bg-[#17151D] hover:text-[#F5F0E8]"
                >
                  <div>
                    <span
                      className="inline-block h-2.5 w-2.5 rounded-full"
                      style={{ backgroundColor: industry.accentHex }}
                      aria-hidden="true"
                    />
                    <h3 className="mt-5 font-display text-2xl font-bold tracking-[-0.02em]">
                      {sol.title}
                    </h3>
                    <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#524E5D] group-hover:text-[#F5F0E8]/74">
                      {sol.detail}
                    </p>
                  </div>
                  <div className="mt-7 inline-flex items-center gap-2 font-display text-xs font-semibold uppercase tracking-[0.12em]">
                    <span>Explore {sol.serviceLabel}</span>
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </Link>
              </TextReveal>
            ))}
          </div>

          {industry.secondaryVideoSample && (
            <div className="mt-14 grid gap-8 rounded-[2rem] border border-[#17151D]/12 bg-[#17151D] p-7 text-[#F5F0E8] sm:p-10 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7">
                <p className="eyebrow text-[#C7F36B]">Additional Supplied Reel</p>
                <h3 className="mt-3 font-display text-2xl sm:text-3xl font-bold">
                  {industry.secondaryVideoSample.title}
                </h3>
                <p className="mt-3 max-w-lg text-sm text-[#F5F0E8]/70">
                  {industry.secondaryVideoSample.caption}
                </p>
              </div>
              <div className="lg:col-span-5">
                <div className="mx-auto max-w-[260px]">
                  <VideoPlayer
                    src={industry.secondaryVideoSample.src}
                    title={industry.secondaryVideoSample.title}
                    aspect={industry.secondaryVideoSample.aspect}
                    preload="none"
                  />
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Customer Journey Strip */}
      <section className="bg-[#EDE6DA] py-20 sm:py-24">
        <div className="pt-container">
          <p className="eyebrow text-[#5265F5]">End-to-End Customer Flow</p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {industry.journeyFlow.map((item) => (
              <div
                key={item.stage}
                className="rounded-[1.5rem] border border-[#17151D]/10 bg-[#F5F0E8] p-6"
              >
                <p
                  className="font-display text-xs font-bold uppercase tracking-[0.14em]"
                  style={{
                    color:
                      industry.accentHex === "#C7F36B"
                        ? "#17151D"
                        : industry.accentHex,
                  }}
                >
                  {item.stage}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[#524E5D]">
                  {item.action}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-12 flex flex-col gap-5 rounded-[2rem] bg-[#17151D] p-8 text-[#F5F0E8] sm:flex-row sm:items-center sm:justify-between sm:p-10">
            <div>
              <p className="eyebrow text-[#C7F36B]">Built for {industry.name}</p>
              <h3 className="mt-2 font-display text-2xl sm:text-3xl font-bold uppercase tracking-[-0.02em]">
                Ready to connect your brand, content, and leads?
              </h3>
            </div>
            <div className="flex flex-wrap gap-3">
              <Button href="/contact" variant="coral" size="md" showArrow>
                Start a Conversation
              </Button>
              <Button href={waHref} external variant="outline-light" size="md">
                WhatsApp
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
