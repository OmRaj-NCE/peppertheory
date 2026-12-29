import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { GLOBAL_COMMERCIAL_RULES } from "@/data/pricing";
import { SITE_CONFIG } from "@/lib/site-config";

export const metadata: Metadata = buildMetadata({
  title: "Service Scope & Exclusions",
  description:
    "Clear boundaries covering deliverables, revision limits, approvals, ad spend separation, and third-party subscriptions at Pepper Theory.",
  path: "/service-scope",
});

export default function ServiceScopePage() {
  return (
    <section className="bg-[#F5F0E8] pt-32 pb-24 sm:pt-40 sm:pb-32">
      <div className="pt-container max-w-3xl">
        <p className="eyebrow text-[#5265F5]">Commercial Policy · Draft For Legal Review</p>
        <h1 className="mt-4 text-display-lg uppercase text-[#17151D]">
          Service Scope &amp; Exclusions
        </h1>
        <p className="mt-4 text-sm text-[#524E5D]">
          Last updated: December 2026 · {SITE_CONFIG.name}, {SITE_CONFIG.location.display}
        </p>

        <div className="mt-10 space-y-8 border-t border-[#17151D]/12 pt-10 text-base leading-relaxed text-[#524E5D]">
          <div>
            <h2 className="font-display text-xl font-bold text-[#17151D]">1. Content Production Boundaries</h2>
            <p className="mt-2">
              Monthly packages explicitly specify post and reel counts, platforms, and production method.
              Standard retainers use supplied footage editing unless an on-site shoot session is booked
              separately. Outstation travel, studio rentals, paid models, props, and drone permits are
              quoted separately at actuals.
            </p>
          </div>
          <div>
            <h2 className="font-display text-xl font-bold text-[#17151D]">2. Website &amp; Technical Work</h2>
            <p className="mt-2">
              Full website design, e-commerce storefronts, and custom web applications are scoped as
              separate one-time projects and are never bundled inside a small monthly marketing retainer.
              Additional pages or complex third-party integrations require written change approval.
            </p>
          </div>
          <div>
            <h2 className="font-display text-xl font-bold text-[#17151D]">3. Revision Limits &amp; Approvals</h2>
            <p className="mt-2">
              Beginner and Recommended tiers include up to 2 consolidated revision rounds per deliverable;
              Professional includes up to 3. {GLOBAL_COMMERCIAL_RULES.approvalRule}
            </p>
          </div>
          <div>
            <h2 className="font-display text-xl font-bold text-[#17151D]">4. Ad Spend &amp; Third-Party Charges</h2>
            <p className="mt-2">
              {GLOBAL_COMMERCIAL_RULES.adSpendNote} {GLOBAL_COMMERCIAL_RULES.thirdPartyNote}
            </p>
          </div>
          <div>
            <h2 className="font-display text-xl font-bold text-[#17151D]">5. Asset Licensing &amp; Confidentiality</h2>
            <p className="mt-2">
              Client-supplied footage must be owned or properly licensed by the client. Pepper Theory
              treats unpublished pricing, internal business notes, and campaign briefs as confidential.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
