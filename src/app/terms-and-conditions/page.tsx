import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { SITE_CONFIG } from "@/lib/site-config";

export const metadata: Metadata = buildMetadata({
  title: "Terms & Conditions",
  description:
    "General terms governing use of the Pepper Theory website, portfolio content, and service enquiries.",
  path: "/terms-and-conditions",
});

export default function TermsPage() {
  return (
    <section className="bg-[#F5F0E8] pt-32 pb-24 sm:pt-40 sm:pb-32">
      <div className="pt-container max-w-3xl">
        <p className="eyebrow text-[#5265F5]">Legal</p>
        <h1 className="mt-4 text-display-lg uppercase text-[#17151D]">
          Terms &amp; Conditions
        </h1>
        <p className="mt-4 text-sm text-[#524E5D]">
          Last updated: December 2026 · {SITE_CONFIG.name}, {SITE_CONFIG.location.display}
        </p>

        <div className="mt-10 space-y-8 border-t border-[#17151D]/12 pt-10 text-base leading-relaxed text-[#17151D]/85">
          <div>
            <h2 className="font-display text-xl font-bold text-[#17151D]">
              1. Website Purpose
            </h2>
            <p className="mt-2.5 text-[#524E5D]">
              This website provides general information about {SITE_CONFIG.name}&apos;s creative,
              digital marketing, and technology capabilities. Project descriptions, concepts, and
              sample reels are presented for illustration and do not constitute binding guarantees
              of commercial outcomes.
            </p>
          </div>

          <div>
            <h2 className="font-display text-xl font-bold text-[#17151D]">
              2. No Guaranteed Rankings or Revenue
            </h2>
            <p className="mt-2.5 text-[#524E5D]">
              Search rankings, advertising costs, return on ad spend, and lead volumes depend on
              many external factors outside any agency&apos;s control. Paid media budgets are always
              separate from agency service fees unless explicitly agreed in a signed proposal.
            </p>
          </div>

          <div>
            <h2 className="font-display text-xl font-bold text-[#17151D]">
              3. Project Scope &amp; Agreements
            </h2>
            <p className="mt-2.5 text-[#524E5D]">
              Specific deliverables, timelines, revisions, ownership rights, and payment schedules
              are governed solely by the written agreement executed for each individual project.
            </p>
          </div>

          <div>
            <h2 className="font-display text-xl font-bold text-[#17151D]">
              4. Intellectual Property
            </h2>
            <p className="mt-2.5 text-[#524E5D]">
              Unless stated otherwise, original website copy, brand graphics, and code created for
              this site remain the property of {SITE_CONFIG.name}. Third-party trademarks or linked
              external websites belong to their respective owners.
            </p>
          </div>

          <div>
            <h2 className="font-display text-xl font-bold text-[#17151D]">
              5. Questions
            </h2>
            <p className="mt-2.5 text-[#524E5D]">
              For questions about these terms, reach out via WhatsApp at{" "}
              <a
                href={SITE_CONFIG.contact.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-[#17151D] underline decoration-[#FF7357] underline-offset-4"
              >
                {SITE_CONFIG.contact.whatsappDisplay}
              </a>
              .
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
