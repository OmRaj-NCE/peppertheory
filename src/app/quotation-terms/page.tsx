import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { GLOBAL_COMMERCIAL_RULES } from "@/data/pricing";
import { SITE_CONFIG } from "@/lib/site-config";

export const metadata: Metadata = buildMetadata({
  title: "Quotation Terms",
  description:
    "How Pepper Theory's Preliminary Estimates differ from Confirmed Proposals, validity periods, and scope confirmation.",
  path: "/quotation-terms",
});

export default function QuotationTermsPage() {
  return (
    <section className="bg-[#F5F0E8] pt-32 pb-24 sm:pt-40 sm:pb-32">
      <div className="pt-container max-w-3xl">
        <p className="eyebrow text-[#5265F5]">Commercial Policy · Draft For Legal Review</p>
        <h1 className="mt-4 text-display-lg uppercase text-[#17151D]">
          Quotation Terms
        </h1>
        <p className="mt-4 text-sm text-[#524E5D]">
          Last updated: December 2026 · {SITE_CONFIG.name}, {SITE_CONFIG.location.display}
        </p>

        <div className="mt-10 space-y-8 border-t border-[#17151D]/12 pt-10 text-base leading-relaxed text-[#524E5D]">
          <div>
            <h2 className="font-display text-xl font-bold text-[#17151D]">1. Preliminary Estimate vs. Confirmed Proposal</h2>
            <p className="mt-2">{GLOBAL_COMMERCIAL_RULES.estimateDisclaimer}</p>
          </div>
          <div>
            <h2 className="font-display text-xl font-bold text-[#17151D]">2. Validity Window</h2>
            <p className="mt-2">
              Standard estimates remain valid for {GLOBAL_COMMERCIAL_RULES.proposalValidityDays} days
              from issue date, subject to founder capacity and shoot scheduling availability.
            </p>
          </div>
          <div>
            <h2 className="font-display text-xl font-bold text-[#17151D]">3. Pricing &amp; Server Integrity</h2>
            <p className="mt-2">
              All monthly tiers and add-ons shown inside the Quotation Studio are recalculated against
              Pepper Theory&apos;s central pricing configuration during submission. Client-modified browser
              amounts are never binding.
            </p>
          </div>
          <div>
            <h2 className="font-display text-xl font-bold text-[#17151D]">4. Scope Changes &amp; Add-Ons</h2>
            <p className="mt-2">
              Any deliverable outside the selected package matrix — including extra shoots, custom web
              development, third-party tools, or additional campaigns — will be estimated and approved
              separately in writing before execution.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
