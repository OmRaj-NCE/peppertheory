import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { GLOBAL_COMMERCIAL_RULES } from "@/data/pricing";
import { SITE_CONFIG } from "@/lib/site-config";

export const metadata: Metadata = buildMetadata({
  title: "Payment Policy",
  description:
    "Billing cycles, advance payments, Recommended 3-month minimum commitment, taxes, and separate ad spend rules for Pepper Theory engagements.",
  path: "/payment-policy",
});

export default function PaymentPolicyPage() {
  return (
    <section className="bg-[#F5F0E8] pt-32 pb-24 sm:pt-40 sm:pb-32">
      <div className="pt-container max-w-3xl">
        <p className="eyebrow text-[#5265F5]">Commercial Policy · Draft For Legal Review</p>
        <h1 className="mt-4 text-display-lg uppercase text-[#17151D]">
          Payment Policy
        </h1>
        <p className="mt-4 text-sm text-[#524E5D]">
          Last updated: December 2026 · {SITE_CONFIG.name}, {SITE_CONFIG.location.display}
        </p>

        <div className="mt-10 space-y-8 border-t border-[#17151D]/12 pt-10 text-base leading-relaxed text-[#524E5D]">
          <div>
            <h2 className="font-display text-xl font-bold text-[#17151D]">1. Advance &amp; Billing Cycle</h2>
            <p className="mt-2">{GLOBAL_COMMERCIAL_RULES.paymentTerms}</p>
          </div>
          <div>
            <h2 className="font-display text-xl font-bold text-[#17151D]">2. Minimum Commitment</h2>
            <p className="mt-2">
              Beginner (₹20,000/month) and Professional (₹45,000/month) operate month-to-month. The
              Recommended package (₹30,000/month) carries a 3-month minimum commitment (₹90,000 minimum
              total agency service fee). {GLOBAL_COMMERCIAL_RULES.afterThreeMonths}
            </p>
          </div>
          <div>
            <h2 className="font-display text-xl font-bold text-[#17151D]">3. Taxes &amp; GST Notice</h2>
            <p className="mt-2">{GLOBAL_COMMERCIAL_RULES.taxNote}</p>
          </div>
          <div>
            <h2 className="font-display text-xl font-bold text-[#17151D]">4. Advertising Budgets &amp; Third-Party Tools</h2>
            <p className="mt-2">
              {GLOBAL_COMMERCIAL_RULES.adSpendNote} {GLOBAL_COMMERCIAL_RULES.thirdPartyNote}
            </p>
          </div>
          <div>
            <h2 className="font-display text-xl font-bold text-[#17151D]">5. Project Commencement</h2>
            <p className="mt-2">
              Work schedules begin only after written scope confirmation, receipt of applicable advance
              payment, and completion of onboarding inputs (logos, access, footage, or factual approvals).
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
