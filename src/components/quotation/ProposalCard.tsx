"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import {
  AlertTriangle,
  Check,
  CheckCircle2,
  Copy,
  Download,
  Loader2,
  MessageCircle,
  Send,
  Sparkles,
  XCircle,
} from "lucide-react";
import type { IndustryCatalogItem } from "@/data/industries-catalog";
import { NEW_YEAR_OFFER } from "@/data/jewellery-campaign";
import {
  calculateEstimateTotals,
  formatINR,
  GLOBAL_COMMERCIAL_RULES,
  PACKAGE_ORDER,
  PACKAGE_TIERS,
  QUOTATION_ADDONS,
  type PackageTierId,
} from "@/data/pricing";
import { BRAND_ASSETS } from "@/lib/assets";
import { SITE_CONFIG } from "@/lib/site-config";
import { cn } from "@/lib/utils";

export interface ProposalFormValues {
  businessName: string;
  location: string;
  website: string;
  social: string;
  stage: string;
  objective: string;
  selectedServices: string[];
  contactName: string;
  phone: string;
  email: string;
  preferredContact: string;
  notes: string;
  consent: boolean;
}

interface ProposalCardProps {
  referenceId: string;
  industry: IndustryCatalogItem;
  packageId: PackageTierId;
  addonIds: string[];
  bonusActive?: boolean;
  values: ProposalFormValues;
  onPackageChange: (tier: PackageTierId) => void;
  onToggleAddon: (addonId: string) => void;
}

export function ProposalCard({
  referenceId,
  industry,
  packageId,
  addonIds,
  bonusActive = false,
  values,
  onPackageChange,
  onToggleAddon,
}: ProposalCardProps) {
  const [copied, setCopied] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [apiState, setApiState] = useState<
    | { kind: "idle" }
    | { kind: "success"; msg: string; wa: string }
    | { kind: "unconfigured"; msg: string; wa: string }
    | { kind: "error"; msg: string; wa?: string }
  >({ kind: "idle" });

  const totals = calculateEstimateTotals(packageId, addonIds);
  const matrix = industry.packages[packageId];
  const issueDate = new Date().toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

  const waLines = [
    `Hi Pepper Theory, I generated a Preliminary Estimate (${referenceId}).`,
    ``,
    `Business: ${values.businessName || "—"}`,
    `Industry: ${industry.name}`,
    `Package: ${totals.pkg.name} (${formatINR(totals.pkg.monthlyPriceINR)}/month)`,
    totals.pkg.minMonths > 1
      ? `Commitment: ${totals.pkg.minMonths} months min (${formatINR(totals.pkg.minCommitmentINR)} min agency fee)`
      : `Commitment: Month-to-month`,
    values.selectedServices.length > 0
      ? `Focus Services: ${values.selectedServices.join(", ")}`
      : null,
    totals.selectedAddons.length > 0
      ? `Add-Ons: ${totals.selectedAddons.map((a) => `${a.name} (${formatINR(a.priceINR)} ${a.billingType})`).join("; ")}`
      : null,
    bonusActive
      ? `New Year Bonus Requested (Added Value, Non-Monetary): Complimentary Jewellery Brand & Instagram Audit + Campaign Creative Concept (eligible new jewellery clients; no discount on monthly fee)`
      : null,
    `Estimated Minimum Agency Total: ${formatINR(totals.minimumAgencyCommitment)}`,
    values.contactName ? `Contact: ${values.contactName} (${values.phone || "—"})` : null,
    values.notes ? `Notes: ${values.notes}` : null,
  ].filter(Boolean);

  const waHref = `https://wa.me/918789777497?text=${encodeURIComponent(waLines.join("\n"))}`;

  const handleCopyShareLink = async () => {
    const params = new URLSearchParams();
    params.set("package", packageId);
    if (addonIds.length > 0) params.set("addons", addonIds.join(","));
    if (bonusActive) params.set("bonus", NEW_YEAR_OFFER.slug);
    const url = `${window.location.origin}/quotation/${industry.slug}?${params.toString()}`;
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // ignore clipboard restrictions
    }
  };

  const handlePrintPdf = () => {
    window.print();
  };

  const handleSubmitOnline = async () => {
    if (!values.contactName.trim() || !values.phone.trim() || !values.consent) {
      setApiState({
        kind: "error",
        msg: "Please return to Step 06 and complete Contact Name, Phone Number, and Consent before submitting online.",
        wa: waHref,
      });
      return;
    }

    setSubmitting(true);
    setApiState({ kind: "idle" });

    try {
      const res = await fetch("/api/quotation", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          referenceId,
          industrySlug: industry.slug,
          packageId,
          addonIds,
          bonusSlug: bonusActive ? NEW_YEAR_OFFER.slug : undefined,
          businessName: values.businessName,
          location: values.location,
          website: values.website,
          social: values.social,
          stage: values.stage,
          objective: values.objective,
          selectedServices: values.selectedServices,
          contactName: values.contactName,
          phone: values.phone,
          email: values.email,
          preferredContact: values.preferredContact,
          notes: values.notes,
          consent: values.consent,
          honeypot: "",
        }),
      });
      const json = (await res.json()) as {
        ok?: boolean;
        configured?: boolean;
        message?: string;
        whatsappUrl?: string;
      };
      const wa = json.whatsappUrl ?? waHref;
      if (res.ok && json.ok) {
        setApiState({
          kind: "success",
          msg: json.message ?? "Your quotation request has been saved.",
          wa,
        });
      } else if (res.status === 503 && json.configured === false) {
        setApiState({
          kind: "unconfigured",
          msg: json.message ?? "Online backend is not connected yet — send this quote directly on WhatsApp.",
          wa,
        });
      } else {
        setApiState({
          kind: "error",
          msg: json.message ?? "Could not submit online. Please use WhatsApp below.",
          wa,
        });
      }
    } catch {
      setApiState({
        kind: "error",
        msg: "Network error while submitting. Please send this quotation on WhatsApp.",
        wa: waHref,
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Signature Floating Liquid-Glass Proposal Document */}
      <div
        id="pt-proposal-sheet"
        className="relative overflow-hidden rounded-[2.25rem] border border-[#F5F0E8]/18 bg-[#17151D] p-6 text-[#F5F0E8] shadow-[0_38px_90px_-30px_rgba(0,0,0,0.85)] sm:p-10 lg:p-12 print:rounded-none print:border-0 print:bg-white print:p-6 print:text-black print:shadow-none"
      >
        {/* Subtle refracted edge glows (hidden in print) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-16 h-72 w-72 rounded-full opacity-25 blur-[110px] print:hidden"
          style={{ backgroundColor: industry.accentHex }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 left-[12%] h-64 w-64 rounded-full bg-[#C7F36B]/14 blur-[110px] print:hidden"
        />

        <div className="relative z-10 space-y-8">
          {/* Header Row */}
          <div className="flex flex-col gap-5 border-b border-[#F5F0E8]/14 pb-7 sm:flex-row sm:items-start sm:justify-between print:border-black/20">
            <div className="flex items-center gap-3">
              <Image
                src={BRAND_ASSETS.favicon}
                alt="Pepper Theory"
                width={38}
                height={38}
                className="h-9 w-9 object-contain"
              />
              <div>
                <p className="font-display text-lg font-bold uppercase tracking-[-0.03em]">
                  Pepper<span className="text-[#FF7357]">.</span>Theory
                </p>
                <p className="text-[0.68rem] uppercase tracking-[0.14em] text-[#F5F0E8]/55 print:text-black/60">
                  {SITE_CONFIG.positioning}
                </p>
              </div>
            </div>

            <div className="sm:text-right">
              <span className="inline-flex rounded-full bg-[#FF7357] px-3 py-1 font-display text-[0.65rem] font-bold uppercase tracking-[0.14em] text-[#17151D]">
                Preliminary Estimate
              </span>
              <p className="mt-2 font-mono text-xs text-[#F5F0E8]/75 print:text-black">
                Ref: {referenceId}
              </p>
              <p className="text-xs text-[#F5F0E8]/50 print:text-black/60">
                Issued {issueDate} · Valid {GLOBAL_COMMERCIAL_RULES.proposalValidityDays} days
              </p>
            </div>
          </div>

          {/* Client & Live Package Switcher */}
          <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-6 space-y-1.5">
              <p className="eyebrow text-[#C7F36B] print:text-black/60">Prepared For</p>
              <h2 className="font-display text-3xl font-bold tracking-[-0.03em] text-[#F5F0E8] print:text-black">
                {values.businessName || "Your Business"}
              </h2>
              <p className="text-sm text-[#F5F0E8]/70 print:text-black/75">
                {industry.name}
                {values.location ? ` · ${values.location}` : ""}
                {values.contactName ? ` · Attn: ${values.contactName}` : ""}
              </p>
            </div>

            {/* Interactive Package Switcher (hidden in print) */}
            <div className="lg:col-span-6 flex flex-wrap gap-2 lg:justify-end print:hidden">
              {PACKAGE_ORDER.map((id) => {
                const t = PACKAGE_TIERS[id];
                const active = id === packageId;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => onPackageChange(id)}
                    className={cn(
                      "rounded-full border px-4 py-2 font-display text-xs font-semibold uppercase tracking-[0.08em] transition-colors",
                      active
                        ? "border-[#C7F36B] bg-[#C7F36B] text-[#17151D]"
                        : "border-[#F5F0E8]/20 text-[#F5F0E8]/75 hover:border-[#F5F0E8]/45"
                    )}
                  >
                    {t.name} · {formatINR(t.monthlyPriceINR)}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Price Composition Hero Strip */}
          <div className="grid gap-4 rounded-[1.75rem] border border-[#F5F0E8]/14 bg-[#F5F0E8]/[0.06] p-6 sm:grid-cols-3 print:border-black/20 print:bg-neutral-100">
            <div>
              <p className="eyebrow text-[#F5F0E8]/55 print:text-black/60">Monthly Agency Fee</p>
              <p className="mt-2 font-display text-3xl sm:text-4xl font-bold text-[#F5F0E8] print:text-black">
                {formatINR(totals.monthlyTotal)}
              </p>
              <p className="mt-1 text-xs text-[#F5F0E8]/60 print:text-black/70">
                Base {totals.pkg.name}: {formatINR(totals.pkg.monthlyPriceINR)}
                {totals.monthlyAddonsTotal > 0
                  ? ` + ${formatINR(totals.monthlyAddonsTotal)} monthly add-ons`
                  : ""}
              </p>
            </div>

            <div>
              <p className="eyebrow text-[#F5F0E8]/55 print:text-black/60">Minimum Commitment</p>
              <p className="mt-2 font-display text-2xl sm:text-3xl font-bold text-[#C7F36B] print:text-black">
                {totals.pkg.minMonths} {totals.pkg.minMonths > 1 ? "months" : "month"}
              </p>
              <p className="mt-1 text-xs text-[#F5F0E8]/68 print:text-black/70">
                Package min: {formatINR(totals.packageMinCommitment)}
              </p>
            </div>

            <div>
              <p className="eyebrow text-[#F5F0E8]/55 print:text-black/60">
                Est. Total Min. Agency Fee
              </p>
              <p className="mt-2 font-display text-2xl sm:text-3xl font-bold text-[#FF7357] print:text-black">
                {formatINR(totals.minimumAgencyCommitment)}
              </p>
              <p className="mt-1 text-xs text-[#F5F0E8]/60 print:text-black/70">
                {totals.oneTimeAddonsTotal > 0
                  ? `Includes ${formatINR(totals.oneTimeAddonsTotal)} one-time add-ons`
                  : "Before applicable taxes & ad spend"}
              </p>
            </div>
          </div>

          {/* Deliverables Breakdown */}
          <div>
            <p className="eyebrow mb-4 text-[#C7F36B] print:text-black/70">
              {industry.name} — {totals.pkg.name} Monthly Deliverables
            </p>
            <div className="divide-y divide-[#F5F0E8]/10 rounded-2xl border border-[#F5F0E8]/12 bg-[#121018]/70 px-5 print:divide-black/10 print:border-black/20 print:bg-white">
              {matrix.deliverables.map((d) => (
                <div
                  key={d.service}
                  className="grid gap-1 py-3.5 text-sm sm:grid-cols-12 sm:items-center"
                >
                  <span className="font-semibold text-[#F5F0E8] sm:col-span-5 print:text-black">
                    {d.service}
                  </span>
                  <span className="text-[#C7F36B] font-mono text-xs sm:col-span-2 print:text-black">
                    {d.quantity}
                  </span>
                  <span className="text-xs text-[#F5F0E8]/60 sm:col-span-2 print:text-black/70">
                    {d.frequency}
                  </span>
                  <span className="text-xs text-[#F5F0E8]/70 sm:col-span-3 sm:text-right print:text-black/70">
                    {d.productionMethod}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* New Year Bonus — Added Value (Non-Monetary) */}
          {bonusActive && (
            <div className="rounded-2xl border border-[#E9B8D0]/40 bg-[#E9B8D0]/[0.08] p-5 print:border-black/25 print:bg-neutral-50">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="inline-flex items-center gap-1.5 font-display text-xs font-bold uppercase tracking-[0.12em] text-[#E9B8D0] print:text-black">
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  New Year Bonus — Added Value (Not a Discount)
                </p>
                <span className="rounded-full bg-[#C7F36B] px-2.5 py-0.5 font-display text-[0.62rem] font-bold uppercase tracking-[0.1em] text-[#17151D] print:border print:border-black/20 print:bg-white">
                  Eligible New Clients
                </span>
              </div>
              <div className="mt-4 grid gap-4 md:grid-cols-2">
                {NEW_YEAR_OFFER.bonusDeliverables.map((bonus) => (
                  <div key={bonus.title} className="text-xs text-[#F5F0E8]/82 print:text-black/85">
                    <p className="font-display font-bold text-[#F5F0E8] print:text-black">
                      {bonus.title}
                    </p>
                    <ul className="mt-2 space-y-1">
                      {bonus.items.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <CheckCircle2
                            className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#C7F36B] print:text-black"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
              <p className="mt-3 text-[0.68rem] text-[#F5F0E8]/60 print:text-black/65">
                Standard monthly package fees remain unchanged. This bonus carries no cash value and excludes execution shoots, paid ads, and creator fees.
              </p>
            </div>
          )}

          {/* Selected Optional Add-Ons (interactive toggle in live mode) */}
          {totals.selectedAddons.length > 0 && (
            <div>
              <p className="eyebrow mb-3 text-[#E9B8D0] print:text-black/70">
                Selected Optional Add-Ons
              </p>
              <div className="space-y-2">
                {totals.selectedAddons.map((addon) => (
                  <div
                    key={addon.id}
                    className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#F5F0E8]/12 bg-[#F5F0E8]/[0.04] px-4 py-3 text-sm print:border-black/20 print:bg-neutral-50"
                  >
                    <div>
                      <span className="font-semibold">{addon.name}</span>
                      <span className="ml-2 text-xs text-[#F5F0E8]/55 print:text-black/60">
                        ({addon.billingType})
                      </span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="font-mono font-bold text-[#C7F36B] print:text-black">
                        {formatINR(addon.priceINR)}
                      </span>
                      <button
                        type="button"
                        onClick={() => onToggleAddon(addon.id)}
                        className="text-xs text-[#FF7357] hover:underline print:hidden"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Quick Add-On Chips (hidden in print) */}
          <div className="print:hidden">
            <p className="eyebrow mb-2.5 text-[#F5F0E8]/45">Quick-Toggle Add-Ons</p>
            <div className="flex flex-wrap gap-2">
              {QUOTATION_ADDONS.map((addon) => {
                const active = addonIds.includes(addon.id);
                return (
                  <button
                    key={addon.id}
                    type="button"
                    onClick={() => onToggleAddon(addon.id)}
                    className={cn(
                      "rounded-full border px-3 py-1.5 text-[0.7rem] font-medium transition-colors",
                      active
                        ? "border-[#FF7357] bg-[#FF7357]/20 text-[#F5F0E8]"
                        : "border-[#F5F0E8]/14 text-[#F5F0E8]/65 hover:border-[#F5F0E8]/35"
                    )}
                  >
                    {active ? "✓ " : "+ "}
                    {addon.name} ({formatINR(addon.priceINR)})
                  </button>
                );
              })}
            </div>
          </div>

          {/* Scope Boundaries, Client Responsibilities & Exclusions */}
          <div className="grid gap-5 md:grid-cols-2 border-t border-[#F5F0E8]/12 pt-6 print:border-black/20">
            <div className="rounded-2xl bg-[#F5F0E8]/[0.04] p-5 text-xs leading-relaxed text-[#F5F0E8]/75 print:bg-neutral-50 print:text-black/80">
              <p className="eyebrow mb-2.5 text-[#C7F36B] print:text-black">
                Client Responsibilities
              </p>
              <ul className="space-y-1.5">
                {matrix.clientProvides.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#C7F36B] print:text-black" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl bg-[#F5F0E8]/[0.04] p-5 text-xs leading-relaxed text-[#F5F0E8]/75 print:bg-neutral-50 print:text-black/80">
              <p className="eyebrow mb-2.5 text-[#FF7357] print:text-black">
                Explicit Exclusions
              </p>
              <ul className="space-y-1.5">
                {matrix.exclusions.map((ex) => (
                  <li key={ex} className="flex items-start gap-2">
                    <XCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#FF7357] print:text-black" aria-hidden="true" />
                    <span>{ex}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Commercial Notes & Estimate Disclaimer */}
          <div className="space-y-2 border-t border-[#F5F0E8]/12 pt-5 text-[0.72rem] leading-relaxed text-[#F5F0E8]/58 print:border-black/20 print:text-black/75">
            <p>
              <strong className="text-[#F5F0E8]/85 print:text-black">Notice:</strong>{" "}
              {GLOBAL_COMMERCIAL_RULES.estimateDisclaimer}
            </p>
            <p>
              <strong className="text-[#F5F0E8]/85 print:text-black">Taxes &amp; Ad Spend:</strong>{" "}
              {GLOBAL_COMMERCIAL_RULES.taxNote} {GLOBAL_COMMERCIAL_RULES.adSpendNote}
            </p>
            <p>
              <strong className="text-[#F5F0E8]/85 print:text-black">Third-Party Costs &amp; Payments:</strong>{" "}
              {GLOBAL_COMMERCIAL_RULES.thirdPartyNote} {GLOBAL_COMMERCIAL_RULES.paymentTerms}
            </p>
            <p>
              <strong className="text-[#F5F0E8]/85 print:text-black">Revisions &amp; Approvals:</strong>{" "}
              {totals.pkg.revisionPolicy}. {GLOBAL_COMMERCIAL_RULES.approvalRule}
            </p>
            <p className="pt-1 print:text-black">
              Verified WhatsApp: <strong>{SITE_CONFIG.contact.whatsappDisplay}</strong> ·{" "}
              {SITE_CONFIG.location.display}
            </p>
          </div>
        </div>
      </div>

      {/* Action Bar (hidden in print) */}
      <div className="flex flex-wrap items-center gap-3 print:hidden">
        <button
          type="button"
          onClick={handleSubmitOnline}
          disabled={submitting}
          className="inline-flex items-center gap-2 rounded-full bg-[#17151D] px-6 py-3.5 font-display text-xs font-semibold uppercase tracking-[0.12em] text-[#C7F36B] transition-colors hover:bg-[#FF7357] hover:text-[#17151D] disabled:opacity-60"
        >
          {submitting ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
          Submit Quotation Enquiry
        </button>

        <a
          href={waHref}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full bg-[#FF7357] px-6 py-3.5 font-display text-xs font-semibold uppercase tracking-[0.12em] text-[#17151D] transition-colors hover:bg-[#ff866e]"
        >
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
          Send via WhatsApp
        </a>

        <button
          type="button"
          onClick={handlePrintPdf}
          className="inline-flex items-center gap-2 rounded-full border border-[#17151D]/22 bg-[#F5F0E8] px-5 py-3.5 font-display text-xs font-semibold uppercase tracking-[0.12em] text-[#17151D] transition-colors hover:bg-[#17151D] hover:text-[#F5F0E8]"
        >
          <Download className="h-4 w-4" aria-hidden="true" />
          Download / Print PDF
        </button>

        <button
          type="button"
          onClick={handleCopyShareLink}
          className="inline-flex items-center gap-2 rounded-full border border-[#17151D]/22 bg-[#F5F0E8] px-5 py-3.5 font-display text-xs font-semibold uppercase tracking-[0.12em] text-[#17151D] transition-colors hover:bg-[#EDE6DA]"
        >
          {copied ? <Check className="h-4 w-4 text-green-700" /> : <Copy className="h-4 w-4" />}
          {copied ? "Link Copied" : "Share Quote Link"}
        </button>
      </div>

      {/* API Status Feedback */}
      {apiState.kind === "success" && (
        <div role="status" className="rounded-2xl border border-[#17151D]/15 bg-[#C7F36B]/45 p-5 text-sm text-[#17151D] print:hidden">
          <p className="font-semibold">{apiState.msg}</p>
        </div>
      )}
      {apiState.kind === "unconfigured" && (
        <div role="alert" className="flex flex-col gap-3 rounded-2xl bg-[#17151D] p-5 text-sm text-[#F5F0E8] sm:flex-row sm:items-center sm:justify-between print:hidden">
          <div className="flex items-start gap-2.5">
            <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-[#FF7357]" />
            <p className="text-[#F5F0E8]/85">{apiState.msg}</p>
          </div>
          <a
            href={apiState.wa}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#C7F36B] px-4 py-2 font-display text-xs font-semibold uppercase tracking-[0.1em] text-[#17151D]"
          >
            <MessageCircle className="h-3.5 w-3.5" />
            Send on WhatsApp
          </a>
        </div>
      )}
      {apiState.kind === "error" && (
        <div role="alert" className="rounded-2xl border border-[#FF7357] bg-[#FF7357]/12 p-4 text-sm text-[#17151D] print:hidden">
          {apiState.msg}
        </div>
      )}

      <p className="text-xs text-[#524E5D] print:hidden">
        Need full details? Read our{" "}
        <Link href="/quotation-terms" className="underline decoration-[#FF7357]">Quotation Terms</Link>,{" "}
        <Link href="/service-scope" className="underline decoration-[#FF7357]">Service Scope</Link>,{" "}
        <Link href="/payment-policy" className="underline decoration-[#FF7357]">Payment Policy</Link>, and{" "}
        <Link href="/cancellation-policy" className="underline decoration-[#FF7357]">Cancellation Policy</Link>.
      </p>
    </div>
  );
}
