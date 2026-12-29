import Image from "next/image";
import Link from "next/link";
import { AlertCircle, ArrowUpRight, CheckCircle2, ChevronRight, MessageCircle } from "lucide-react";
import type { ServiceData } from "@/data/services";
import { SITE_CONFIG } from "@/lib/site-config";
import { cn, formatWhatsAppUrl } from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import { VideoPlayer } from "@/components/ui/VideoPlayer";
import { TextReveal } from "@/components/animation/TextReveal";
import { MagneticButton } from "@/components/animation/MagneticButton";
import { LiquidTransition } from "@/components/animation/LiquidTransition";
import { BrandSculptureLazy } from "@/components/three/BrandSculptureLazy";

interface ServicePageViewProps {
  service: ServiceData;
}

export function ServicePageView({ service }: ServicePageViewProps) {
  const isDarkHero =
    service.theme === "seo-dark" ||
    service.theme === "video-cinema" ||
    service.theme === "spatial-3d";

  const isMatrixDeliverables =
    service.theme === "seo-dark" ||
    service.theme === "perf-contrast" ||
    service.theme === "crm-systems";

  const waHref = formatWhatsAppUrl(
    `Hi Pepper Theory, I'm interested in ${service.name}. Let's discuss my project.`
  );

  return (
    <>
      {/* Distinct Hero Section */}
      <section
        data-nav-theme={isDarkHero ? "dark" : undefined}
        className={cn(
          "relative overflow-hidden pt-28 pb-20 sm:pt-36 sm:pb-28",
          isDarkHero
            ? "bg-[#17151D] text-[#F5F0E8] pt-noise pt-noise-dark"
            : service.theme === "ugc-punch"
              ? "bg-[#F5F0E8] text-[#17151D] pt-noise"
              : "bg-[#F5F0E8] text-[#17151D] pt-noise"
        )}
      >
        {/* Dynamic Aura */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-20 right-[-5%] h-[28rem] w-[28rem] rounded-full opacity-20 blur-[125px]"
          style={{ backgroundColor: service.accentHex }}
        />

        <div className="pt-container relative z-10">
          {/* Breadcrumbs */}
          <nav
            aria-label="Breadcrumb"
            className={cn(
              "mb-7 flex flex-wrap items-center gap-1.5 text-xs font-display uppercase tracking-[0.12em]",
              isDarkHero ? "text-[#F5F0E8]/60" : "text-[#524E5D]"
            )}
          >
            <Link href="/" className="hover:underline">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5 opacity-50" aria-hidden="true" />
            <Link href="/services" className="hover:underline">
              Services
            </Link>
            <ChevronRight className="h-3.5 w-3.5 opacity-50" aria-hidden="true" />
            <span style={{ color: isDarkHero ? service.accentHex : "#17151D" }}>
              {service.name}
            </span>
          </nav>

          <div
            className={cn(
              "grid gap-12 lg:items-center",
              service.media ? "lg:grid-cols-12" : "max-w-4xl"
            )}
          >
            <div className={service.media ? "lg:col-span-7" : undefined}>
              <div
                className={cn(
                  "mb-6 inline-flex items-center gap-2.5 rounded-full border px-4 py-1.5",
                  isDarkHero
                    ? "border-[#F5F0E8]/16 bg-[#F5F0E8]/6"
                    : "border-[#17151D]/12 bg-[#17151D]/[0.04]"
                )}
              >
                <span
                  className="h-2 w-2 rounded-full"
                  style={{ backgroundColor: service.accentHex }}
                  aria-hidden="true"
                />
                <span className="eyebrow">
                  {service.number} · {service.division}
                </span>
              </div>

              <h1
                className={cn(
                  "text-display-xl uppercase",
                  isDarkHero ? "text-[#F5F0E8]" : "text-[#17151D]"
                )}
              >
                {service.heroHeadline}{" "}
                <span
                  className="text-editorial-accent normal-case tracking-normal text-[1.12em]"
                  style={{
                    color:
                      !isDarkHero && service.accentHex === "#C7F36B"
                        ? "#17151D"
                        : service.accentHex,
                    textDecoration:
                      !isDarkHero && service.accentHex === "#C7F36B"
                        ? "underline"
                        : undefined,
                    textDecorationColor: "#C7F36B",
                    textDecorationThickness: "6px",
                    textUnderlineOffset: "5px",
                  }}
                >
                  {service.heroAccent}
                </span>
              </h1>

              <p
                className={cn(
                  "mt-6 max-w-2xl text-base sm:text-lg lg:text-xl leading-relaxed",
                  isDarkHero ? "text-[#F5F0E8]/74" : "text-[#524E5D]"
                )}
              >
                {service.heroSubcopy}
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-3.5">
                <MagneticButton>
                  <Button
                    href="/contact"
                    variant={isDarkHero ? "lime" : "coral"}
                    size="lg"
                    showArrow
                  >
                    Discuss {service.name}
                  </Button>
                </MagneticButton>
                <Button
                  href={waHref}
                  external
                  variant={isDarkHero ? "outline-light" : "outline"}
                  size="lg"
                >
                  <MessageCircle className="mr-1.5 inline h-4 w-4" aria-hidden="true" />
                  WhatsApp
                </Button>
              </div>
            </div>

            {/* Adaptive Hero Media Column */}
            {service.media && (
              <div className="lg:col-span-5">
                {service.media.type === "sculpture" ? (
                  <BrandSculptureLazy />
                ) : service.media.type === "video" && service.media.src ? (
                  <div className="mx-auto max-w-[320px] lg:max-w-[340px]">
                    <VideoPlayer
                      src={service.media.src}
                      title={`${service.name} Sample`}
                      aspect={service.media.aspect ?? "9/16"}
                      preload="none"
                      className="border border-[#17151D]/15 shadow-2xl"
                    />
                  </div>
                ) : service.media.src ? (
                  <div className="overflow-hidden rounded-[2rem] border border-[#17151D]/12 bg-[#17151D] shadow-2xl">
                    <div className="aspect-video w-full overflow-hidden">
                      <Image
                        src={service.media.src}
                        alt={service.media.caption}
                        width={1920}
                        height={1080}
                        priority
                        className="h-full w-full object-cover"
                      />
                    </div>
                  </div>
                ) : null}
                <p
                  className={cn(
                    "mt-3 text-center text-xs",
                    isDarkHero ? "text-[#F5F0E8]/55" : "text-[#524E5D]"
                  )}
                >
                  {service.media.caption}
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      {isDarkHero && <LiquidTransition topColor="#17151D" bottomColor="#EDE6DA" />}

      {/* Problem Being Solved */}
      <section className="bg-[#EDE6DA] py-20 sm:py-28">
        <div className="pt-container grid gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            <p className="eyebrow text-[#5265F5]">The Problem We Solve</p>
            <h2 className="mt-4 text-display-md text-[#17151D]">
              {service.problemTitle}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#524E5D]">
              {service.problemBody}
            </p>
          </div>

          <div className="lg:col-span-7 grid gap-3.5 sm:grid-cols-2">
            {service.problemPoints.map((pt, idx) => (
              <TextReveal key={pt} variant="fade-up" delay={idx * 0.05}>
                <div className="flex h-full flex-col justify-between rounded-[1.5rem] border border-[#17151D]/10 bg-[#F5F0E8] p-6">
                  <span
                    className="font-mono text-xs font-bold"
                    style={{
                      color:
                        service.accentHex === "#C7F36B"
                          ? "#17151D"
                          : service.accentHex,
                    }}
                  >
                    0{idx + 1}
                  </span>
                  <p className="mt-4 text-sm sm:text-base font-medium leading-relaxed text-[#17151D]">
                    {pt}
                  </p>
                </div>
              </TextReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Transparency / Ethics Banner (SEO, UGC, Performance Marketing) */}
      {service.noteBanner && (
        <section className="bg-[#EDE6DA] pb-6">
          <div className="pt-container">
            <div className="flex flex-col gap-3 rounded-[1.75rem] border border-[#17151D]/15 bg-[#17151D] p-6 text-[#F5F0E8] sm:flex-row sm:items-start sm:gap-5 sm:p-8">
              <AlertCircle
                className="h-6 w-6 shrink-0"
                style={{ color: service.accentHex }}
                aria-hidden="true"
              />
              <div>
                <h3 className="font-display text-lg font-bold text-[#F5F0E8]">
                  {service.noteBanner.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#F5F0E8]/75">
                  {service.noteBanner.body}
                </p>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* What's Included — Alternates Matrix vs Editorial Rows */}
      <section className="bg-[#F5F0E8] py-20 sm:py-28">
        <div className="pt-container">
          <div className="max-w-3xl">
            <p className="eyebrow text-[#FF7357]">What This Service Includes</p>
            <h2 className="mt-3 text-display-lg uppercase text-[#17151D]">
              Practical deliverables, zero{" "}
              <span className="text-editorial-accent normal-case tracking-normal text-[#5265F5]">
                filler.
              </span>
            </h2>
          </div>

          {isMatrixDeliverables ? (
            <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {service.deliverables.map((d, idx) => (
                <TextReveal key={d.title} variant="fade-up" delay={idx * 0.04}>
                  <div className="flex h-full flex-col justify-between rounded-[1.75rem] border border-[#17151D]/12 bg-[#17151D] p-6 text-[#F5F0E8]">
                    <div>
                      <span
                        className="inline-flex h-8 w-8 items-center justify-center rounded-full font-mono text-xs font-bold text-[#17151D]"
                        style={{ backgroundColor: service.accentHex }}
                      >
                        0{idx + 1}
                      </span>
                      <h3 className="mt-5 font-display text-xl font-bold text-[#F5F0E8]">
                        {d.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-[#F5F0E8]/72">
                        {d.detail}
                      </p>
                    </div>
                  </div>
                </TextReveal>
              ))}
            </div>
          ) : (
            <div className="mt-12 divide-y divide-[#17151D]/12 border-y border-[#17151D]/12">
              {service.deliverables.map((d, idx) => (
                <div
                  key={d.title}
                  className="grid gap-3 py-6 sm:grid-cols-12 sm:items-baseline sm:gap-6"
                >
                  <span
                    className="font-mono text-xs font-bold sm:col-span-1"
                    style={{
                      color:
                        service.accentHex === "#C7F36B"
                          ? "#17151D"
                          : service.accentHex,
                    }}
                  >
                    0{idx + 1}
                  </span>
                  <h3 className="font-display text-xl sm:text-2xl font-bold text-[#17151D] sm:col-span-4">
                    {d.title}
                  </h3>
                  <p className="text-sm sm:text-base leading-relaxed text-[#524E5D] sm:col-span-7">
                    {d.detail}
                  </p>
                </div>
              ))}
            </div>
          )}

          {/* Secondary Supplied Video (when relevant, strictly click-to-load) */}
          {service.secondaryVideo && (
            <div className="mt-16 grid gap-8 rounded-[2rem] border border-[#17151D]/12 bg-[#EDE6DA] p-6 sm:p-10 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7">
                <p className="eyebrow text-[#FF7357]">Supplied Sample Media</p>
                <h3 className="mt-3 font-display text-2xl sm:text-3xl font-bold text-[#17151D]">
                  {service.secondaryVideo.title}
                </h3>
                <p className="mt-3 max-w-lg text-sm sm:text-base text-[#524E5D]">
                  {service.secondaryVideo.caption}
                </p>
              </div>
              <div className="lg:col-span-5">
                <div className="mx-auto max-w-[280px]">
                  <VideoPlayer
                    src={service.secondaryVideo.src}
                    title={service.secondaryVideo.title}
                    aspect={service.secondaryVideo.aspect}
                    preload="none"
                  />
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Benefits + Process */}
      <section
        data-nav-theme="dark"
        className="bg-[#17151D] py-20 text-[#F5F0E8] sm:py-28 pt-noise pt-noise-dark"
      >
        <div className="pt-container grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="eyebrow text-[#C7F36B]">Why It Matters</p>
            <h2 className="mt-3 text-display-md uppercase text-[#F5F0E8]">
              Outcomes this work supports
            </h2>
            <ul className="mt-7 space-y-3.5">
              {service.benefits.map((b) => (
                <li
                  key={b}
                  className="flex items-start gap-3 text-sm sm:text-base text-[#F5F0E8]/85"
                >
                  <CheckCircle2
                    className="mt-0.5 h-5 w-5 shrink-0"
                    style={{ color: service.accentHex }}
                    aria-hidden="true"
                  />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-7">
            <p className="eyebrow text-[#E9B8D0]">How We Run It</p>
            <h2 className="mt-3 text-display-md uppercase text-[#F5F0E8]">
              Focused four-step workflow
            </h2>
            <div className="mt-7 grid gap-4 sm:grid-cols-2">
              {service.processSteps.map((st) => (
                <div
                  key={st.step}
                  className="rounded-[1.5rem] border border-[#F5F0E8]/12 bg-[#F5F0E8]/[0.05] p-5"
                >
                  <p
                    className="font-display text-sm font-bold uppercase tracking-[0.1em]"
                    style={{ color: service.accentHex }}
                  >
                    {st.step}
                  </p>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#F5F0E8]/74">
                    {st.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Related Links + CTA */}
      <section className="bg-[#F5F0E8] py-20 sm:py-24">
        <div className="pt-container">
          <div className="grid gap-10 md:grid-cols-2">
            <div className="rounded-[1.75rem] border border-[#17151D]/10 bg-[#EDE6DA] p-7">
              <p className="eyebrow text-[#5265F5]">Best-Fit Industries</p>
              <div className="mt-5 flex flex-wrap gap-2.5">
                {service.relatedIndustries.map((ind) => (
                  <Link
                    key={ind.href}
                    href={ind.href}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#17151D]/15 bg-[#F5F0E8] px-4 py-2 font-display text-xs font-semibold uppercase tracking-[0.1em] text-[#17151D] transition-colors hover:bg-[#17151D] hover:text-[#F5F0E8]"
                  >
                    {ind.label}
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                ))}
              </div>
            </div>

            <div className="rounded-[1.75rem] border border-[#17151D]/10 bg-[#EDE6DA] p-7">
              <p className="eyebrow text-[#FF7357]">Pairs Well With</p>
              <div className="mt-5 flex flex-wrap gap-2.5">
                {service.relatedServices.map((rel) => (
                  <Link
                    key={rel.href}
                    href={rel.href}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#17151D]/15 bg-[#F5F0E8] px-4 py-2 font-display text-xs font-semibold uppercase tracking-[0.1em] text-[#17151D] transition-colors hover:bg-[#FF7357] hover:border-transparent"
                  >
                    {rel.label}
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-10 flex flex-col gap-5 rounded-[2rem] bg-[#FF7357] p-8 text-[#17151D] sm:flex-row sm:items-center sm:justify-between sm:p-10">
            <div>
              <p className="eyebrow text-[#17151D]/70">Ready to start?</p>
              <h3 className="mt-2 font-display text-2xl sm:text-3xl font-bold uppercase tracking-[-0.02em]">
                Let&apos;s plan {service.name} for your brand.
              </h3>
            </div>
            <div className="flex flex-wrap gap-3">
              <Button href="/contact" variant="dark" size="md" showArrow>
                Start a Brief
              </Button>
              <Button
                href={SITE_CONFIG.contact.whatsappHref}
                external
                variant="cream"
                size="md"
              >
                WhatsApp
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
