import Link from "next/link";
import {
  AlertCircle,
  ArrowUpRight,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  FileText,
  MessageCircle,
  XCircle,
} from "lucide-react";
import type { IndustryCatalogItem } from "@/data/industries-catalog";
import { getCatalogIndustryBySlug } from "@/data/industries-catalog";
import {
  formatINR,
  GLOBAL_COMMERCIAL_RULES,
  PACKAGE_ORDER,
  PACKAGE_TIERS,
} from "@/data/pricing";
import { getProjectBySlug } from "@/data/projects";
import { cn, formatWhatsAppUrl } from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import { VideoPlayer } from "@/components/ui/VideoPlayer";
import { MagneticButton } from "@/components/animation/MagneticButton";

interface IndustryCatalogViewProps {
  industry: IndustryCatalogItem;
  beforePackagesSlot?: React.ReactNode;
}

export function IndustryCatalogView({
  industry,
  beforePackagesSlot,
}: IndustryCatalogViewProps) {
  const isDarkHero =
    industry.mood === "architectural-dark" ||
    industry.mood === "luxury-dark" ||
    industry.mood === "high-contrast";

  const heroBg =
    isDarkHero
      ? "bg-[#17151D] text-[#F5F0E8] pt-noise pt-noise-dark"
      : industry.mood === "warm-sensory"
        ? "bg-[#EDE6DA] text-[#17151D] pt-noise"
        : industry.mood === "soft-punch"
          ? "bg-[#F7EEF3] text-[#17151D] pt-noise"
          : "bg-[#F5F0E8] text-[#17151D] pt-noise";

  const waHref = formatWhatsAppUrl(
    `Hi Pepper Theory, I'm exploring digital marketing & quotation packages for my ${industry.name} business.`
  );

  const matchedProjects = industry.portfolioSlugs
    .map((slug) => getProjectBySlug(slug))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  const related = industry.relatedIndustries
    .map((slug) => getCatalogIndustryBySlug(slug))
    .filter((item): item is IndustryCatalogItem => Boolean(item));

  return (
    <>
      {/* 01 — Mood-Tailored Unique Hero */}
      <section
        data-nav-theme={isDarkHero ? "dark" : undefined}
        className={cn(
          "relative overflow-hidden pt-28 pb-18 sm:pt-36 sm:pb-24",
          heroBg
        )}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-[-6%] h-[28rem] w-[28rem] rounded-full opacity-22 blur-[130px]"
          style={{ backgroundColor: industry.accentHex }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-[-10%] left-[-5%] h-[22rem] w-[22rem] rounded-full opacity-14 blur-[120px]"
          style={{ backgroundColor: industry.secondaryHex }}
        />

        <div className="pt-container relative z-10">
          <nav
            aria-label="Breadcrumb"
            className={cn(
              "mb-7 flex flex-wrap items-center gap-1.5 text-xs font-display uppercase tracking-[0.12em]",
              isDarkHero ? "text-[#F5F0E8]/60" : "text-[#524E5D]"
            )}
          >
            <Link href="/" className="hover:underline">Home</Link>
            <ChevronRight className="h-3.5 w-3.5 opacity-50" aria-hidden="true" />
            <Link href="/industries" className="hover:underline">Industries</Link>
            <ChevronRight className="h-3.5 w-3.5 opacity-50" aria-hidden="true" />
            <span style={{ color: isDarkHero ? industry.accentHex : "#17151D" }}>
              {industry.name}
            </span>
          </nav>

          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-8">
              <div className="flex flex-wrap items-center gap-2.5">
                <span
                  className="inline-flex rounded-full px-3.5 py-1.5 font-display text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-[#17151D]"
                  style={{ backgroundColor: industry.accentHex }}
                >
                  {industry.number} · {industry.name}
                </span>
                <span
                  className={cn(
                    "eyebrow rounded-full border px-3 py-1.5",
                    isDarkHero
                      ? "border-[#F5F0E8]/16 text-[#F5F0E8]/75"
                      : "border-[#17151D]/14 text-[#524E5D]"
                  )}
                >
                  {industry.heroEyebrow}
                </span>
              </div>

              <h1 className="mt-6 text-display-xl uppercase">
                {industry.heroHeadline}{" "}
                <span
                  className="text-editorial-accent normal-case tracking-normal text-[1.12em]"
                  style={{
                    color:
                      !isDarkHero && industry.accentHex === "#C7F36B"
                        ? "#17151D"
                        : industry.accentHex,
                    textDecoration:
                      !isDarkHero && industry.accentHex === "#C7F36B"
                        ? "underline"
                        : undefined,
                    textDecorationColor: "#C7F36B",
                    textDecorationThickness: "6px",
                    textUnderlineOffset: "5px",
                  }}
                >
                  {industry.heroAccent}
                </span>
              </h1>

              <p
                className={cn(
                  "mt-6 max-w-2xl text-base sm:text-lg lg:text-xl leading-relaxed",
                  isDarkHero ? "text-[#F5F0E8]/74" : "text-[#524E5D]"
                )}
              >
                {industry.heroSubcopy}
              </p>

              {/* Ideal client pills */}
              <div className="mt-7 flex flex-wrap gap-2">
                {industry.targetClients.map((tc) => (
                  <span
                    key={tc}
                    className={cn(
                      "rounded-full border px-3 py-1 text-xs",
                      isDarkHero
                        ? "border-[#F5F0E8]/14 bg-[#F5F0E8]/[0.05] text-[#F5F0E8]/82"
                        : "border-[#17151D]/12 bg-white/65 text-[#17151D]/85"
                    )}
                  >
                    {tc}
                  </span>
                ))}
              </div>

              <div className="mt-9 flex flex-wrap items-center gap-3">
                <MagneticButton>
                  <Button
                    href={`/quotation/${industry.slug}`}
                    variant={isDarkHero ? "lime" : "coral"}
                    size="lg"
                    showArrow
                  >
                    <FileText className="mr-1.5 inline h-4 w-4" aria-hidden="true" />
                    Build {industry.name} Quotation
                  </Button>
                </MagneticButton>
                <Button
                  href="#packages"
                  variant={isDarkHero ? "outline-light" : "dark"}
                  size="lg"
                >
                  Compare 3 Packages
                </Button>
              </div>
            </div>

            {/* 02 — Industry Visual / Optional Supplied Video */}
            <div className="lg:col-span-4">
              {industry.videoSample && !industry.videoSample.localOnlyNote ? (
                <div className="mx-auto max-w-[290px]">
                  <VideoPlayer
                    src={industry.videoSample.src}
                    title={industry.videoSample.title}
                    aspect={industry.videoSample.aspect}
                    preload="none"
                    className="border border-[#F5F0E8]/15 shadow-2xl"
                  />
                  <p
                    className={cn(
                      "mt-3 text-center text-xs",
                      isDarkHero ? "text-[#F5F0E8]/55" : "text-[#524E5D]"
                    )}
                  >
                    {industry.videoSample.caption}
                  </p>
                </div>
              ) : (
                <div
                  className={cn(
                    "relative overflow-hidden rounded-[2rem] border p-7 flex flex-col justify-between min-h-[300px]",
                    isDarkHero
                      ? "border-[#F5F0E8]/14 bg-[#211E29]"
                      : "border-[#17151D]/12 bg-[#17151D] text-[#F5F0E8]"
                  )}
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-12 -right-12 h-44 w-44 rounded-full opacity-35 blur-3xl"
                    style={{ backgroundColor: industry.accentHex }}
                  />
                  <div className="relative z-10">
                    <p className="eyebrow text-[#F5F0E8]/55">Starting Retainers</p>
                    <p className="mt-4 font-display text-4xl font-bold tracking-[-0.03em] text-[#F5F0E8]">
                      ₹20k <span className="text-lg font-normal text-[#F5F0E8]/55">/ mo</span>
                    </p>
                    <p className="mt-2 text-xs text-[#F5F0E8]/68">
                      3 industry-specific tiers: ₹20,000 · ₹30,000 (3-mo min) · ₹45,000 / mo
                    </p>
                  </div>

                  <div className="relative z-10 mt-8 border-t border-[#F5F0E8]/12 pt-5 space-y-2 text-xs text-[#F5F0E8]/75">
                    <p className="font-display font-semibold uppercase tracking-[0.12em] text-[#C7F36B]">
                      {industry.group}
                    </p>
                    <p>
                      {industry.videoSample?.localOnlyNote
                        ? industry.videoSample.localOnlyNote
                        : "Tailored scope, transparent exclusions, and instant preliminary quote builder."}
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 03 — Business Challenges & Compliance Guardrail */}
      <section className="bg-[#EDE6DA] py-18 sm:py-24">
        <div className="pt-container grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="eyebrow text-[#5265F5]">Business Reality</p>
            <h2 className="mt-3 text-display-md text-[#17151D]">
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
                className="rounded-[1.5rem] border border-[#17151D]/10 bg-[#F5F0E8] p-5"
              >
                <span className="font-mono text-xs font-bold text-[#FF7357]">
                  0{idx + 1}
                </span>
                <p className="mt-2.5 text-sm font-medium leading-relaxed text-[#17151D]">
                  {ch}
                </p>
              </div>
            ))}
          </div>
        </div>

        {industry.complianceNote && (
          <div className="pt-container mt-10">
            <div className="flex flex-col gap-3 rounded-[1.75rem] bg-[#17151D] p-6 text-[#F5F0E8] sm:flex-row sm:items-start sm:gap-5 sm:p-7">
              <AlertCircle
                className="h-6 w-6 shrink-0"
                style={{ color: industry.accentHex }}
                aria-hidden="true"
              />
              <div>
                <h3 className="font-display text-base font-bold">
                  {industry.complianceNote.title}
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-[#F5F0E8]/76">
                  {industry.complianceNote.body}
                </p>
              </div>
            </div>
          </div>
        )}
      </section>

      {/* 04 & 05 — Pepper Theory Solutions + Services Included */}
      <section className="bg-[#F5F0E8] py-18 sm:py-24">
        <div className="pt-container">
          <div className="max-w-3xl">
            <p className="eyebrow text-[#FF7357]">Solutions Built For {industry.name}</p>
            <h2 className="mt-3 text-display-lg uppercase text-[#17151D]">
              How we connect brand, content &amp;{" "}
              <span className="text-editorial-accent normal-case tracking-normal text-[#5265F5]">
                enquiries.
              </span>
            </h2>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {industry.servicesIncluded.map((sol) => (
              <Link
                key={sol.title}
                href={sol.serviceHref}
                className="group flex flex-col justify-between rounded-[1.75rem] border border-[#17151D]/12 bg-[#EDE6DA]/65 p-6 transition-all duration-300 hover:-translate-y-1 hover:bg-[#17151D] hover:text-[#F5F0E8]"
              >
                <div>
                  <span
                    className="inline-block h-2.5 w-2.5 rounded-full"
                    style={{ backgroundColor: industry.accentHex }}
                    aria-hidden="true"
                  />
                  <h3 className="mt-4 font-display text-xl font-bold">{sol.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#524E5D] group-hover:text-[#F5F0E8]/74">
                    {sol.detail}
                  </p>
                </div>
                <span className="mt-5 inline-flex items-center gap-1.5 font-display text-xs font-semibold uppercase tracking-[0.12em]">
                  Explore {sol.serviceLabel}
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </Link>
            ))}
          </div>

          {/* 06 — How We Work */}
          <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {industry.journeyFlow.map((step) => (
              <div
                key={step.stage}
                className="rounded-[1.5rem] border border-[#17151D]/10 bg-[#17151D] p-5 text-[#F5F0E8]"
              >
                <p
                  className="font-display text-xs font-bold uppercase tracking-[0.14em]"
                  style={{ color: industry.accentHex }}
                >
                  {step.stage}
                </p>
                <p className="mt-2.5 text-sm leading-relaxed text-[#F5F0E8]/78">
                  {step.action}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 07 — Relevant Portfolio Examples (Neutral Labels Only) */}
      {matchedProjects.length > 0 && (
        <section className="bg-[#EDE6DA] py-16">
          <div className="pt-container">
            <p className="eyebrow text-[#5265F5]">Relevant Digital Work &amp; Concepts</p>
            <div className="mt-6 grid gap-5 md:grid-cols-2">
              {matchedProjects.map((proj) => (
                <Link
                  key={proj.slug}
                  href={`/work/${proj.slug}`}
                  className="group flex items-center justify-between gap-4 rounded-[1.75rem] border border-[#17151D]/12 bg-[#17151D] p-6 text-[#F5F0E8] transition-transform hover:-translate-y-1"
                >
                  <div>
                    <span
                      className="inline-block rounded-full px-2.5 py-0.5 font-display text-[0.62rem] font-semibold uppercase tracking-[0.12em] text-[#17151D]"
                      style={{ backgroundColor: proj.accent }}
                    >
                      {proj.statusLabel}
                    </span>
                    <h3 className="mt-3 font-display text-xl font-bold">{proj.title}</h3>
                    <p className="mt-1 text-xs text-[#F5F0E8]/68">{proj.summary}</p>
                  </div>
                  <ArrowUpRight className="h-5 w-5 shrink-0 text-[#C7F36B]" aria-hidden="true" />
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Optional Supplied Video Reel Gallery (strictly click-to-load) */}
      {industry.videoGallery && industry.videoGallery.length > 0 && (
        <section className="bg-[#F5F0E8] py-16 sm:py-20">
          <div className="pt-container">
            <p className="eyebrow text-[#FF7357]">Supplied {industry.name} Video Samples</p>
            <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold uppercase tracking-[-0.02em] text-[#17151D]">
              More reels &amp; production cuts
            </h2>
            <p className="mt-2 text-xs text-[#524E5D]">
              Click any preview to load — zero autoplay or wasted bandwidth on page load.
            </p>
            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {industry.videoGallery.map((vid) => (
                <div
                  key={vid.src}
                  className="flex flex-col gap-2.5 rounded-[1.5rem] border border-[#17151D]/10 bg-[#EDE6DA]/75 p-3"
                >
                  <VideoPlayer
                    src={vid.src}
                    title={vid.title}
                    aspect={vid.aspect}
                    preload="none"
                  />
                  <div className="px-1">
                    <p className="font-display text-xs font-bold uppercase text-[#17151D]">
                      {vid.title}
                    </p>
                    <p className="text-[0.7rem] text-[#524E5D]">{vid.caption}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {beforePackagesSlot}

      {/* 08 & 09 — Three Industry-Specific Package Cards & Comparison */}
      <section
        id="packages"
        data-nav-theme="dark"
        className="bg-[#17151D] py-20 text-[#F5F0E8] sm:py-24 scroll-mt-24 pt-noise pt-noise-dark"
      >
        <div className="pt-container">
          <div className="max-w-3xl">
            <p className="eyebrow text-[#C7F36B]">Transparent Monthly Retainers</p>
            <h2 className="mt-3 text-display-lg uppercase text-[#F5F0E8]">
              {industry.name}{" "}
              <span className="text-editorial-accent normal-case tracking-normal text-[#FF7357]">
                packages.
              </span>
            </h2>
            <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#F5F0E8]/72">
              {GLOBAL_COMMERCIAL_RULES.adSpendNote} {GLOBAL_COMMERCIAL_RULES.taxNote}
            </p>
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {PACKAGE_ORDER.map((tierId) => {
              const tier = PACKAGE_TIERS[tierId];
              const matrix = industry.packages[tierId];
              const isRec = tier.highlighted;

              return (
                <article
                  key={tierId}
                  className={cn(
                    "relative flex flex-col justify-between rounded-[2rem] border p-7 transition-transform duration-300",
                    isRec
                      ? "border-[#C7F36B] bg-[#211E29] shadow-[0_24px_60px_-24px_rgba(199,243,107,0.28)] lg:-translate-y-2"
                      : "border-[#F5F0E8]/14 bg-[#F5F0E8]/[0.04]"
                  )}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-display text-2xl font-bold uppercase tracking-[-0.02em]">
                        {tier.name}
                      </h3>
                      {tier.badge && (
                        <span className="rounded-full bg-[#C7F36B] px-3 py-1 font-display text-[0.62rem] font-bold uppercase tracking-[0.12em] text-[#17151D]">
                          Recommended
                        </span>
                      )}
                    </div>

                    <div className="mt-5">
                      <p className="font-display text-4xl font-bold tracking-[-0.03em] text-[#F5F0E8]">
                        {formatINR(tier.monthlyPriceINR)}
                        <span className="ml-1.5 text-sm font-normal text-[#F5F0E8]/55">
                          / month
                        </span>
                      </p>
                      <p
                        className={cn(
                          "mt-2 text-xs font-medium",
                          isRec ? "text-[#C7F36B]" : "text-[#F5F0E8]/60"
                        )}
                      >
                        {tier.minMonths > 1
                          ? `${tier.minMonths}-month minimum · ${formatINR(tier.minCommitmentINR)} minimum agency fee commitment`
                          : "Month-to-month agency service fee"}
                      </p>
                    </div>

                    <p className="mt-4 text-sm leading-relaxed text-[#F5F0E8]/72">
                      {matrix.summary}
                    </p>

                    <div className="mt-6 border-t border-[#F5F0E8]/12 pt-5">
                      <p className="eyebrow mb-3 text-[#F5F0E8]/50">Included Monthly</p>
                      <ul className="space-y-2.5 text-sm text-[#F5F0E8]/86">
                        {matrix.deliverables.map((d) => (
                          <li key={d.service} className="flex items-start gap-2.5">
                            <CheckCircle2
                              className="mt-0.5 h-4 w-4 shrink-0"
                              style={{ color: isRec ? "#C7F36B" : "#FF7357" }}
                              aria-hidden="true"
                            />
                            <span>
                              <strong className="font-semibold text-[#F5F0E8]">
                                {d.quantity}
                              </strong>{" "}
                              {d.service}{" "}
                              <span className="text-xs text-[#F5F0E8]/50">
                                ({d.productionMethod})
                              </span>
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-6 border-t border-[#F5F0E8]/10 pt-4 text-xs text-[#F5F0E8]/62 space-y-1.5">
                      <p>
                        <strong className="text-[#F5F0E8]/85">Platforms:</strong> {matrix.platforms}
                      </p>
                      <p>
                        <strong className="text-[#F5F0E8]/85">Revisions:</strong> {tier.revisionPolicy}
                      </p>
                      <p>
                        <strong className="text-[#F5F0E8]/85">Onboarding:</strong> {matrix.timeline}
                      </p>
                    </div>

                    <div className="mt-5 rounded-2xl bg-[#17151D]/70 p-4 text-xs text-[#F5F0E8]/65">
                      <p className="font-display font-semibold uppercase tracking-[0.1em] text-[#FF7357] mb-2">
                        Not Included
                      </p>
                      <ul className="space-y-1">
                        {matrix.exclusions.map((ex) => (
                          <li key={ex} className="flex items-start gap-2">
                            <XCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#FF7357]/80" aria-hidden="true" />
                            <span>{ex}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="mt-7">
                    <Button
                      href={`/quotation/${industry.slug}?package=${tierId}`}
                      variant={isRec ? "lime" : "coral"}
                      size="md"
                      showArrow
                      className="w-full"
                    >
                      Customise {tier.name} Quote
                    </Button>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Compact Scope Comparison Table */}
          <div className="mt-12 overflow-x-auto rounded-[1.75rem] border border-[#F5F0E8]/12 bg-[#211E29]">
            <table className="w-full min-w-[680px] text-left text-sm">
              <thead>
                <tr className="border-b border-[#F5F0E8]/12 text-xs font-display uppercase tracking-[0.12em] text-[#F5F0E8]/55">
                  <th className="p-5">Dimension</th>
                  <th className="p-5">Beginner (₹20,000/mo)</th>
                  <th className="p-5 text-[#C7F36B]">Recommended (₹30,000/mo)</th>
                  <th className="p-5">Professional (₹45,000/mo)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F5F0E8]/10 text-[#F5F0E8]/80">
                <tr>
                  <td className="p-5 font-semibold">Minimum Commitment</td>
                  <td className="p-5">1 month (₹20,000)</td>
                  <td className="p-5 text-[#C7F36B] font-semibold">3 months (₹90,000 min)</td>
                  <td className="p-5">1 month (₹45,000)</td>
                </tr>
                <tr>
                  <td className="p-5 font-semibold">Deliverable Count</td>
                  <td className="p-5">{industry.packages.beginner.deliverables.length} included lines</td>
                  <td className="p-5">{industry.packages.recommended.deliverables.length} included lines</td>
                  <td className="p-5">{industry.packages.professional.deliverables.length} included lines</td>
                </tr>
                <tr>
                  <td className="p-5 font-semibold">Revisions</td>
                  <td className="p-5">{PACKAGE_TIERS.beginner.revisionPolicy}</td>
                  <td className="p-5">{PACKAGE_TIERS.recommended.revisionPolicy}</td>
                  <td className="p-5">{PACKAGE_TIERS.professional.revisionPolicy}</td>
                </tr>
                <tr>
                  <td className="p-5 font-semibold">Ad Spend &amp; Tools</td>
                  <td className="p-5" colSpan={3}>
                    Always separate from agency fees. Paid directly to Meta/Google/third-party providers.
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 10 — FAQs */}
      <section className="bg-[#F5F0E8] py-18 sm:py-24">
        <div className="pt-container max-w-4xl">
          <p className="eyebrow text-[#5265F5]">Clear Answers</p>
          <h2 className="mt-3 text-display-md uppercase text-[#17151D]">
            {industry.name} FAQs
          </h2>

          <div className="mt-8 space-y-3">
            {industry.faqs.map((faq) => (
              <details
                key={faq.q}
                className="group rounded-2xl border border-[#17151D]/12 bg-[#EDE6DA]/70 p-5 open:bg-[#EDE6DA]"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-base font-bold text-[#17151D]">
                  <span>{faq.q}</span>
                  <ChevronDown className="h-5 w-5 shrink-0 transition-transform group-open:rotate-180" aria-hidden="true" />
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-[#524E5D]">
                  {faq.a}
                </p>
              </details>
            ))}
          </div>

          <p className="mt-6 text-xs text-[#524E5D]">
            Review our{" "}
            <Link href="/service-scope" className="underline decoration-[#FF7357]">Service Scope &amp; Exclusions</Link>,{" "}
            <Link href="/payment-policy" className="underline decoration-[#FF7357]">Payment Policy</Link>, and{" "}
            <Link href="/quotation-terms" className="underline decoration-[#FF7357]">Quotation Terms</Link>.
          </p>
        </div>
      </section>

      {/* 11, 12 & 13 — Quotation CTA + Related Industries + WhatsApp */}
      <section className="bg-[#EDE6DA] py-16 sm:py-20">
        <div className="pt-container space-y-10">
          {related.length > 0 && (
            <div>
              <p className="eyebrow mb-4 text-[#524E5D]">Related Industries</p>
              <div className="flex flex-wrap gap-2.5">
                {related.map((r) => (
                  <Link
                    key={r.slug}
                    href={`/industries/${r.slug}`}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#17151D]/15 bg-[#F5F0E8] px-4 py-2 font-display text-xs font-semibold uppercase tracking-[0.1em] text-[#17151D] transition-colors hover:bg-[#17151D] hover:text-[#F5F0E8]"
                  >
                    {r.name}
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                ))}
              </div>
            </div>
          )}

          <div className="flex flex-col gap-6 rounded-[2.25rem] bg-[#FF7357] p-8 text-[#17151D] sm:flex-row sm:items-center sm:justify-between sm:p-12">
            <div>
              <p className="eyebrow text-[#17151D]/70">Ready for an exact scope?</p>
              <h2 className="mt-2 font-display text-2xl sm:text-4xl font-bold uppercase tracking-[-0.03em]">
                Generate your {industry.name} quotation.
              </h2>
            </div>
            <div className="flex flex-wrap gap-3">
              <Button href={`/quotation/${industry.slug}`} variant="dark" size="lg" showArrow>
                Open Quotation Studio
              </Button>
              <Button href={waHref} external variant="cream" size="lg">
                <MessageCircle className="mr-1.5 inline h-4 w-4" aria-hidden="true" />
                WhatsApp
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
