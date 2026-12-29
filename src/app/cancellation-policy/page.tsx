import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { SITE_CONFIG } from "@/lib/site-config";

export const metadata: Metadata = buildMetadata({
  title: "Cancellation & Refund Policy",
  description:
    "Clear terms covering cancellation notice, minimum commitments, active cycle work, and refund eligibility at Pepper Theory.",
  path: "/cancellation-policy",
});

export default function CancellationPolicyPage() {
  return (
    <section className="bg-[#F5F0E8] pt-32 pb-24 sm:pt-40 sm:pb-32">
      <div className="pt-container max-w-3xl">
        <p className="eyebrow text-[#5265F5]">Commercial Policy · Draft For Legal Review</p>
        <h1 className="mt-4 text-display-lg uppercase text-[#17151D]">
          Cancellation Policy
        </h1>
        <p className="mt-4 text-sm text-[#524E5D]">
          Last updated: December 2026 · {SITE_CONFIG.name}, {SITE_CONFIG.location.display}
        </p>

        <div className="mt-10 space-y-8 border-t border-[#17151D]/12 pt-10 text-base leading-relaxed text-[#524E5D]">
          <div>
            <h2 className="font-display text-xl font-bold text-[#17151D]">1. Notice Period</h2>
            <p className="mt-2">
              For month-to-month retainers (after any applicable minimum commitment period), clients may
              pause or cancel upcoming cycles with at least 15 days&apos; written notice before the next
              billing date.
            </p>
          </div>
          <div>
            <h2 className="font-display text-xl font-bold text-[#17151D]">2. Recommended Package Commitment</h2>
            <p className="mt-2">
              The Recommended tier (₹30,000/month) carries a 3-month minimum commitment (₹90,000 minimum
              agency fee) because strategy, creative systems, and local search work require a full 90-day
              execution cycle. Early voluntary withdrawal does not waive committed cycle fees unless
              mutually agreed in writing.
            </p>
          </div>
          <div>
            <h2 className="font-display text-xl font-bold text-[#17151D]">3. Refund Conditions</h2>
            <p className="mt-2">
              Agency retainers reserve founder, strategy, design, and editing capacity. Fees for active
              or completed billing cycles, custom discovery work, and booked external production costs
              are generally non-refundable once work has commenced.
            </p>
          </div>
          <div>
            <h2 className="font-display text-xl font-bold text-[#17151D]">4. Handoff on Termination</h2>
            <p className="mt-2">
              Upon settlement of all undisputed dues, approved final exports delivered during paid
              cycles remain usable by the client under agreed licensing terms. Contact{" "}
              {SITE_CONFIG.contact.whatsappDisplay} on WhatsApp for account queries.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
