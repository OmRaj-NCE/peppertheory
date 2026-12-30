"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Sparkles,
} from "lucide-react";
import {
  getCatalogIndustryBySlug,
  INDUSTRY_CATALOG,
} from "@/data/industries-catalog";
import {
  formatINR,
  PACKAGE_ORDER,
  PACKAGE_TIERS,
  QUOTATION_ADDONS,
  type PackageTierId,
} from "@/data/pricing";
import { NEW_YEAR_OFFER } from "@/data/jewellery-campaign";
import { SERVICE_OPTIONS } from "@/lib/validation";
import { cn } from "@/lib/utils";
import { QuotationPreloader } from "./QuotationPreloader";
import { ProposalCard, type ProposalFormValues } from "./ProposalCard";

interface QuotationStudioProps {
  initialIndustrySlug?: string;
}

const STEPS = [
  { num: 1, label: "Industry" },
  { num: 2, label: "Business" },
  { num: 3, label: "Services" },
  { num: 4, label: "Package" },
  { num: 5, label: "Add-Ons" },
  { num: 6, label: "Details" },
  { num: 7, label: "Proposal" },
] as const;

const BUSINESS_STAGES = [
  "New Launch / Starting Out",
  "Growing Local Business",
  "Established Multi-Location Brand",
  "Expanding Online / D2C",
];

const OBJECTIVES = [
  "Stronger brand presence & consistency",
  "More local Google Maps & search visibility",
  "Consistent reels & video storytelling",
  "Better website & smoother enquiry flow",
  "Structured CRM & faster WhatsApp follow-ups",
];

function generateReferenceId(slug: string): string {
  const code = slug.slice(0, 3).toUpperCase().replace(/[^A-Z]/g, "X");
  const stamp = String(Date.now()).slice(-5);
  return `PT-Q-${code}-${stamp}`;
}

export function QuotationStudio({ initialIndustrySlug }: QuotationStudioProps) {
  const searchParams = useSearchParams();
  const urlPkg = searchParams.get("package") as PackageTierId | null;
  const urlAddons = searchParams.get("addons");
  const urlBonus = searchParams.get("bonus");
  const bonusRequested = urlBonus === NEW_YEAR_OFFER.slug;

  const defaultSlug =
    (initialIndustrySlug && getCatalogIndustryBySlug(initialIndustrySlug)
      ? initialIndustrySlug
      : INDUSTRY_CATALOG[0].slug);

  const [step, setStep] = useState<number>(initialIndustrySlug ? 2 : 1);
  const [industrySlug, setIndustrySlug] = useState<string>(defaultSlug);
  const [packageId, setPackageId] = useState<PackageTierId>(
    urlPkg && urlPkg in PACKAGE_TIERS ? urlPkg : "recommended"
  );
  const [addonIds, setAddonIds] = useState<string[]>(() =>
    urlAddons
      ? urlAddons
          .split(",")
          .filter((id) => QUOTATION_ADDONS.some((a) => a.id === id))
      : []
  );

  const industry = useMemo(
    () => getCatalogIndustryBySlug(industrySlug) ?? INDUSTRY_CATALOG[0],
    [industrySlug]
  );

  const bonusActive =
    NEW_YEAR_OFFER.active &&
    bonusRequested &&
    industry.slug === "jewellery";

  const [values, setValues] = useState<ProposalFormValues>({
    businessName: "",
    location: "",
    website: "",
    social: "",
    stage: "",
    objective: "",
    selectedServices: industry.recommendedServiceNames,
    contactName: "",
    phone: "",
    email: "",
    preferredContact: "WhatsApp",
    notes: "",
    consent: false,
  });

  const [refId, setRefId] = useState<string>(() =>
    generateReferenceId(defaultSlug)
  );

  const handleSelectIndustry = (slug: string) => {
    const next = getCatalogIndustryBySlug(slug);
    setIndustrySlug(slug);
    setRefId(generateReferenceId(slug));
    if (next) {
      setValues((prev) => ({
        ...prev,
        selectedServices: next.recommendedServiceNames,
      }));
    }
    setStep(2);
  };

  const toggleService = (svc: string) => {
    setValues((prev) => ({
      ...prev,
      selectedServices: prev.selectedServices.includes(svc)
        ? prev.selectedServices.filter((s) => s !== svc)
        : [...prev.selectedServices, svc],
    }));
  };

  const toggleAddon = (id: string) => {
    setAddonIds((prev) =>
      prev.includes(id) ? prev.filter((a) => a !== id) : [...prev, id]
    );
  };

  const inputClass =
    "w-full rounded-2xl border border-[#17151D]/16 bg-[#F5F0E8] px-4 py-3 text-sm text-[#17151D] placeholder:text-[#524E5D]/60 focus:border-[#5265F5] focus:outline-none";

  return (
    <>
      <QuotationPreloader />

      <div className="space-y-8">
        {bonusActive && (
          <div className="flex flex-col gap-3 rounded-[1.75rem] border border-[#E9B8D0]/45 bg-[#17151D] p-5 text-[#F5F0E8] sm:flex-row sm:items-center sm:justify-between print:hidden">
            <div className="flex items-start gap-3">
              <Sparkles
                className="mt-0.5 h-5 w-5 shrink-0 text-[#E9B8D0]"
                aria-hidden="true"
              />
              <div>
                <p className="font-display text-xs font-bold uppercase tracking-[0.12em] text-[#E9B8D0]">
                  New Year Bonus Selected · Eligible New Jewellery Clients
                </p>
                <p className="mt-1 text-xs sm:text-sm text-[#F5F0E8]/78">
                  Includes complimentary Jewellery Brand &amp; Instagram Audit +
                  Campaign Creative Concept. Added strategic service — standard
                  monthly package pricing remains unchanged.
                </p>
              </div>
            </div>
            <span className="shrink-0 self-start rounded-full bg-[#C7F36B] px-3 py-1 font-display text-[0.65rem] font-bold uppercase tracking-[0.12em] text-[#17151D] sm:self-center">
              Added Value
            </span>
          </div>
        )}

        {/* Progress Stepper (hidden in print) */}
        <div className="overflow-x-auto pb-2 print:hidden">
          <div className="flex min-w-max items-center gap-2">
            {STEPS.map((s) => {
              const active = step === s.num;
              const done = step > s.num;
              return (
                <button
                  key={s.num}
                  type="button"
                  onClick={() => setStep(s.num)}
                  className={cn(
                    "inline-flex items-center gap-2 rounded-full border px-3.5 py-2 font-display text-xs font-semibold uppercase tracking-[0.08em] transition-all",
                    active
                      ? "border-[#17151D] bg-[#17151D] text-[#C7F36B]"
                      : done
                        ? "border-[#17151D]/20 bg-[#C7F36B]/35 text-[#17151D]"
                        : "border-[#17151D]/12 bg-[#EDE6DA]/70 text-[#524E5D] hover:border-[#17151D]/35"
                  )}
                >
                  <span className="font-mono text-[0.7rem]">0{s.num}</span>
                  <span>{s.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Step Container */}
        {step < 7 ? (
          <div className="rounded-[2.25rem] border border-[#17151D]/12 bg-[#EDE6DA] p-6 sm:p-9 lg:p-11 print:hidden">
            {/* STEP 01 — Industry Selection */}
            {step === 1 && (
              <div>
                <p className="eyebrow text-[#5265F5]">Step 01 of 07</p>
                <h2 className="mt-2 font-display text-2xl sm:text-4xl font-bold uppercase tracking-[-0.03em] text-[#17151D]">
                  Select your industry
                </h2>
                <p className="mt-2 max-w-xl text-sm text-[#524E5D]">
                  Deliverables, creative approach, and exclusions adapt immediately to your sector.
                </p>

                <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                  {INDUSTRY_CATALOG.map((ind) => {
                    const selected = ind.slug === industrySlug;
                    return (
                      <button
                        key={ind.slug}
                        type="button"
                        onClick={() => handleSelectIndustry(ind.slug)}
                        className={cn(
                          "flex flex-col items-start justify-between rounded-2xl border p-4 text-left transition-all hover:-translate-y-0.5",
                          selected
                            ? "border-[#17151D] bg-[#17151D] text-[#F5F0E8]"
                            : "border-[#17151D]/12 bg-[#F5F0E8] text-[#17151D] hover:border-[#17151D]/40"
                        )}
                      >
                        <div className="flex w-full items-center justify-between">
                          <span
                            className="h-2.5 w-2.5 rounded-full"
                            style={{ backgroundColor: ind.accentHex }}
                          />
                          <span className="font-mono text-[0.65rem] opacity-60">
                            {ind.number}
                          </span>
                        </div>
                        <p className="mt-4 font-display text-sm font-bold leading-snug">
                          {ind.name}
                        </p>
                        <p className="mt-1 text-[0.68rem] opacity-65">{ind.group}</p>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* STEP 02 — Business Info */}
            {step === 2 && (
              <div className="space-y-6">
                <div>
                  <p className="eyebrow text-[#5265F5]">Step 02 of 07 · {industry.name}</p>
                  <h2 className="mt-2 font-display text-2xl sm:text-4xl font-bold uppercase tracking-[-0.03em] text-[#17151D]">
                    Tell us about your business
                  </h2>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="q-bname" className="mb-1.5 block font-display text-xs font-semibold uppercase tracking-[0.12em]">
                      Business Name
                    </label>
                    <input
                      id="q-bname"
                      type="text"
                      placeholder="e.g. Aroma Coffee House"
                      value={values.businessName}
                      onChange={(e) => setValues((p) => ({ ...p, businessName: e.target.value }))}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label htmlFor="q-loc" className="mb-1.5 block font-display text-xs font-semibold uppercase tracking-[0.12em]">
                      City / Location
                    </label>
                    <input
                      id="q-loc"
                      type="text"
                      placeholder="e.g. Patna, Bihar"
                      value={values.location}
                      onChange={(e) => setValues((p) => ({ ...p, location: e.target.value }))}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label htmlFor="q-web" className="mb-1.5 block font-display text-xs font-semibold uppercase tracking-[0.12em]">
                      Website URL (optional)
                    </label>
                    <input
                      id="q-web"
                      type="text"
                      placeholder="https://..."
                      value={values.website}
                      onChange={(e) => setValues((p) => ({ ...p, website: e.target.value }))}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label htmlFor="q-ig" className="mb-1.5 block font-display text-xs font-semibold uppercase tracking-[0.12em]">
                      Instagram / Social (optional)
                    </label>
                    <input
                      id="q-ig"
                      type="text"
                      placeholder="@yourbrand"
                      value={values.social}
                      onChange={(e) => setValues((p) => ({ ...p, social: e.target.value }))}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label htmlFor="q-stage" className="mb-1.5 block font-display text-xs font-semibold uppercase tracking-[0.12em]">
                      Business Stage
                    </label>
                    <select
                      id="q-stage"
                      value={values.stage}
                      onChange={(e) => setValues((p) => ({ ...p, stage: e.target.value }))}
                      className={inputClass}
                    >
                      <option value="">Select stage</option>
                      {BUSINESS_STAGES.map((st) => (
                        <option key={st} value={st}>{st}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label htmlFor="q-obj" className="mb-1.5 block font-display text-xs font-semibold uppercase tracking-[0.12em]">
                      Main Business Objective
                    </label>
                    <select
                      id="q-obj"
                      value={values.objective}
                      onChange={(e) => setValues((p) => ({ ...p, objective: e.target.value }))}
                      className={inputClass}
                    >
                      <option value="">Select priority</option>
                      {OBJECTIVES.map((o) => (
                        <option key={o} value={o}>{o}</option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>
            )}

            {/* STEP 03 — Services */}
            {step === 3 && (
              <div className="space-y-6">
                <div>
                  <p className="eyebrow text-[#5265F5]">Step 03 of 07 · Preselected for {industry.name}</p>
                  <h2 className="mt-2 font-display text-2xl sm:text-4xl font-bold uppercase tracking-[-0.03em] text-[#17151D]">
                    Select your focus areas
                  </h2>
                  <p className="mt-2 text-sm text-[#524E5D]">
                    We preselected common recommendations for {industry.name}. Adjust freely.
                  </p>
                </div>

                <div className="flex flex-wrap gap-2.5">
                  {[
                    ...SERVICE_OPTIONS,
                    "Local SEO",
                    "Branding",
                    "Content Strategy",
                    "Lead Generation Systems",
                  ]
                    .filter((v, i, arr) => arr.indexOf(v) === i)
                    .map((svc) => {
                      const active = values.selectedServices.includes(svc);
                      return (
                        <button
                          key={svc}
                          type="button"
                          aria-pressed={active}
                          onClick={() => toggleService(svc)}
                          className={cn(
                            "rounded-full border px-4 py-2.5 font-display text-xs font-semibold transition-all",
                            active
                              ? "border-[#17151D] bg-[#17151D] text-[#C7F36B]"
                              : "border-[#17151D]/16 bg-[#F5F0E8] text-[#17151D] hover:border-[#17151D]/45"
                          )}
                        >
                          {active ? "✓ " : "+ "}
                          {svc}
                        </button>
                      );
                    })}
                </div>
              </div>
            )}

            {/* STEP 04 — Choose Package */}
            {step === 4 && (
              <div className="space-y-6">
                <div>
                  <p className="eyebrow text-[#5265F5]">Step 04 of 07 · {industry.name} Packages</p>
                  <h2 className="mt-2 font-display text-2xl sm:text-4xl font-bold uppercase tracking-[-0.03em] text-[#17151D]">
                    Choose your monthly tier
                  </h2>
                </div>

                <div className="grid gap-5 lg:grid-cols-3">
                  {PACKAGE_ORDER.map((id) => {
                    const tier = PACKAGE_TIERS[id];
                    const matrix = industry.packages[id];
                    const active = packageId === id;
                    return (
                      <button
                        key={id}
                        type="button"
                        onClick={() => setPackageId(id)}
                        className={cn(
                          "flex flex-col justify-between rounded-[1.75rem] border p-6 text-left transition-all",
                          active
                            ? "border-[#17151D] bg-[#17151D] text-[#F5F0E8] shadow-xl"
                            : "border-[#17151D]/14 bg-[#F5F0E8] text-[#17151D] hover:border-[#17151D]/45"
                        )}
                      >
                        <div>
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-display text-xl font-bold uppercase">
                              {tier.name}
                            </span>
                            {tier.highlighted && (
                              <span className="rounded-full bg-[#C7F36B] px-2.5 py-0.5 font-display text-[0.6rem] font-bold uppercase tracking-[0.1em] text-[#17151D]">
                                Recommended
                              </span>
                            )}
                          </div>

                          <p className="mt-4 font-display text-3xl font-bold">
                            {formatINR(tier.monthlyPriceINR)}
                            <span className="text-xs font-normal opacity-60"> / mo</span>
                          </p>
                          <p
                            className={cn(
                              "mt-1.5 text-xs font-medium",
                              active ? "text-[#C7F36B]" : "text-[#524E5D]"
                            )}
                          >
                            {tier.minMonths > 1
                              ? `3-month min (${formatINR(tier.minCommitmentINR)} min agency fee)`
                              : "Month-to-month"}
                          </p>

                          <ul className="mt-5 space-y-2 text-xs">
                            {matrix.deliverables.slice(0, 4).map((d) => (
                              <li key={d.service} className="flex items-start gap-2">
                                <CheckCircle2
                                  className="mt-0.5 h-3.5 w-3.5 shrink-0"
                                  style={{ color: active ? "#C7F36B" : "#FF7357" }}
                                />
                                <span>
                                  <strong>{d.quantity}</strong> {d.service}
                                </span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <p
                          className={cn(
                            "mt-5 border-t pt-3 font-display text-[0.7rem] font-semibold uppercase tracking-[0.12em]",
                            active
                              ? "border-[#F5F0E8]/14 text-[#C7F36B]"
                              : "border-[#17151D]/10 text-[#524E5D]"
                          )}
                        >
                          {active ? "Selected" : "Select Package"}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* STEP 05 — Optional Add-Ons */}
            {step === 5 && (
              <div className="space-y-6">
                <div>
                  <p className="eyebrow text-[#5265F5]">Step 05 of 07 · Optional</p>
                  <h2 className="mt-2 font-display text-2xl sm:text-4xl font-bold uppercase tracking-[-0.03em] text-[#17151D]">
                    Add optional builds or shoots
                  </h2>
                  <p className="mt-2 text-sm text-[#524E5D]">
                    Websites, on-site shoots, ads management, and CRM setups are priced transparently outside core retainers.
                  </p>
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                  {QUOTATION_ADDONS.map((addon) => {
                    const active = addonIds.includes(addon.id);
                    return (
                      <button
                        key={addon.id}
                        type="button"
                        onClick={() => toggleAddon(addon.id)}
                        className={cn(
                          "flex flex-col justify-between rounded-[1.5rem] border p-5 text-left transition-all",
                          active
                            ? "border-[#17151D] bg-[#17151D] text-[#F5F0E8]"
                            : "border-[#17151D]/12 bg-[#F5F0E8] text-[#17151D] hover:border-[#17151D]/40"
                        )}
                      >
                        <div>
                          <div className="flex items-start justify-between gap-2">
                            <span className="font-display text-base font-bold">
                              {addon.name}
                            </span>
                            <span
                              className={cn(
                                "shrink-0 rounded-full px-2.5 py-0.5 font-mono text-xs font-bold",
                                active ? "bg-[#C7F36B] text-[#17151D]" : "bg-[#EDE6DA] text-[#17151D]"
                              )}
                            >
                              {formatINR(addon.priceINR)}
                            </span>
                          </div>
                          <p className="mt-1 text-[0.7rem] uppercase tracking-[0.12em] opacity-60">
                            {addon.billingType} · {addon.category}
                          </p>
                          <p className="mt-2.5 text-xs leading-relaxed opacity-80">
                            {addon.summary}
                          </p>
                        </div>
                        <p className="mt-3 text-[0.68rem] opacity-60">
                          <strong>Excludes:</strong> {addon.exclusions}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* STEP 06 — Personalise Details */}
            {step === 6 && (
              <div className="space-y-6">
                <div>
                  <p className="eyebrow text-[#5265F5]">Step 06 of 07 · Personalise</p>
                  <h2 className="mt-2 font-display text-2xl sm:text-4xl font-bold uppercase tracking-[-0.03em] text-[#17151D]">
                    Prepare your proposal
                  </h2>
                  <p className="mt-2 text-sm text-[#524E5D]">
                    Do not submit sensitive medical records, passwords, or ID documents.
                  </p>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="q-cname" className="mb-1.5 block font-display text-xs font-semibold uppercase tracking-[0.12em]">
                      Contact Person *
                    </label>
                    <input
                      id="q-cname"
                      type="text"
                      placeholder="Your full name"
                      value={values.contactName}
                      onChange={(e) => setValues((p) => ({ ...p, contactName: e.target.value }))}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label htmlFor="q-phone" className="mb-1.5 block font-display text-xs font-semibold uppercase tracking-[0.12em]">
                      Phone / WhatsApp *
                    </label>
                    <input
                      id="q-phone"
                      type="tel"
                      placeholder="+91 98XXXXXXXX"
                      value={values.phone}
                      onChange={(e) => setValues((p) => ({ ...p, phone: e.target.value }))}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label htmlFor="q-email" className="mb-1.5 block font-display text-xs font-semibold uppercase tracking-[0.12em]">
                      Email (optional)
                    </label>
                    <input
                      id="q-email"
                      type="email"
                      placeholder="you@company.com"
                      value={values.email}
                      onChange={(e) => setValues((p) => ({ ...p, email: e.target.value }))}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label htmlFor="q-pref" className="mb-1.5 block font-display text-xs font-semibold uppercase tracking-[0.12em]">
                      Preferred Contact
                    </label>
                    <select
                      id="q-pref"
                      value={values.preferredContact}
                      onChange={(e) => setValues((p) => ({ ...p, preferredContact: e.target.value }))}
                      className={inputClass}
                    >
                      <option value="WhatsApp">WhatsApp</option>
                      <option value="Phone Call">Phone Call</option>
                      <option value="Email">Email</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="q-notes" className="mb-1.5 block font-display text-xs font-semibold uppercase tracking-[0.12em]">
                    Additional Requirements (optional)
                  </label>
                  <textarea
                    id="q-notes"
                    rows={3}
                    placeholder="Upcoming launches, shoot locations, special goals..."
                    value={values.notes}
                    onChange={(e) => setValues((p) => ({ ...p, notes: e.target.value }))}
                    className={inputClass}
                  />
                </div>

                <label className="flex cursor-pointer items-start gap-3 text-xs sm:text-sm text-[#524E5D]">
                  <input
                    type="checkbox"
                    checked={values.consent}
                    onChange={(e) => setValues((p) => ({ ...p, consent: e.target.checked }))}
                    className="mt-1 h-4 w-4 shrink-0 accent-[#17151D]"
                  />
                  <span>
                    I consent to Pepper Theory contacting me about this preliminary estimate.
                  </span>
                </label>
              </div>
            )}

            {/* Navigation Footer */}
            <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-[#17151D]/12 pt-6">
              <button
                type="button"
                onClick={() => setStep((s) => Math.max(1, s - 1))}
                disabled={step === 1}
                className="inline-flex items-center gap-2 rounded-full border border-[#17151D]/20 px-5 py-3 font-display text-xs font-semibold uppercase tracking-[0.12em] text-[#17151D] transition-colors hover:bg-[#17151D] hover:text-[#F5F0E8] disabled:opacity-40"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                Back
              </button>

              {step < 6 ? (
                <button
                  type="button"
                  onClick={() => setStep((s) => Math.min(7, s + 1))}
                  className="inline-flex items-center gap-2 rounded-full bg-[#17151D] px-6 py-3 font-display text-xs font-semibold uppercase tracking-[0.12em] text-[#C7F36B] transition-colors hover:bg-[#FF7357] hover:text-[#17151D]"
                >
                  Continue
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => setStep(7)}
                  className="inline-flex items-center gap-2 rounded-full bg-[#FF7357] px-7 py-3.5 font-display text-xs font-semibold uppercase tracking-[0.12em] text-[#17151D] shadow-lg transition-colors hover:bg-[#ff856c]"
                >
                  <Sparkles className="h-4 w-4" aria-hidden="true" />
                  Reveal My Preliminary Estimate
                </button>
              )}
            </div>
          </div>
        ) : (
          /* STEP 07 — Signature Liquid-Glass Proposal Reveal */
          <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3 print:hidden">
              <button
                type="button"
                onClick={() => setStep(6)}
                className="inline-flex items-center gap-2 font-display text-xs font-semibold uppercase tracking-[0.12em] text-[#17151D] hover:text-[#FF7357]"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                Edit Details or Steps
              </button>
              <span className="eyebrow text-[#5265F5]">
                Interactive Proposal Ready · Adjust tier anytime
              </span>
            </div>

            <ProposalCard
              referenceId={refId}
              industry={industry}
              packageId={packageId}
              addonIds={addonIds}
              bonusActive={bonusActive}
              values={values}
              onPackageChange={setPackageId}
              onToggleAddon={toggleAddon}
            />
          </div>
        )}
      </div>
    </>
  );
}
