import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { SITE_CONFIG } from "@/lib/site-config";

export const metadata: Metadata = buildMetadata({
  title: "Privacy Policy",
  description:
    "How Pepper Theory handles contact enquiries, basic website analytics, and privacy expectations.",
  path: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
  return (
    <section className="bg-[#F5F0E8] pt-32 pb-24 sm:pt-40 sm:pb-32">
      <div className="pt-container max-w-3xl">
        <p className="eyebrow text-[#5265F5]">Legal</p>
        <h1 className="mt-4 text-display-lg uppercase text-[#17151D]">
          Privacy Policy
        </h1>
        <p className="mt-4 text-sm text-[#524E5D]">
          Last updated: December 2026 · {SITE_CONFIG.name}, {SITE_CONFIG.location.display}
        </p>

        <div className="mt-10 space-y-8 border-t border-[#17151D]/12 pt-10 text-base leading-relaxed text-[#17151D]/85">
          <div>
            <h2 className="font-display text-xl font-bold text-[#17151D]">
              1. Information We Collect
            </h2>
            <p className="mt-2.5 text-[#524E5D]">
              When you reach out via our enquiry form or WhatsApp ({SITE_CONFIG.contact.whatsappDisplay}),
              we may receive your name, business name, contact details, industry, and project
              description solely to respond to your enquiry and discuss potential collaboration.
            </p>
          </div>

          <div>
            <h2 className="font-display text-xl font-bold text-[#17151D]">
              2. Sensitive Personal Data
            </h2>
            <p className="mt-2.5 text-[#524E5D]">
              Please do not submit confidential medical records, passwords, government ID numbers,
              or payment card details through general website enquiry forms.
            </p>
          </div>

          <div>
            <h2 className="font-display text-xl font-bold text-[#17151D]">
              3. How Information Is Used
            </h2>
            <p className="mt-2.5 text-[#524E5D]">
              Enquiry details are used strictly to communicate about your project, prepare requested
              proposals, and improve how we respond. We do not sell personal contact information to
              third parties.
            </p>
          </div>

          <div>
            <h2 className="font-display text-xl font-bold text-[#17151D]">
              4. External Links &amp; Storage
            </h2>
            <p className="mt-2.5 text-[#524E5D]">
              This website links to external project URLs and WhatsApp. External sites operate under
              their own privacy terms. Session storage may be used locally in your browser strictly
              to avoid replaying the intro preloader on repeated page views within the same session.
            </p>
          </div>

          <div>
            <h2 className="font-display text-xl font-bold text-[#17151D]">
              5. Contact Regarding Privacy
            </h2>
            <p className="mt-2.5 text-[#524E5D]">
              To request correction or removal of enquiry details you shared with us, contact{" "}
              {SITE_CONFIG.name} via WhatsApp at{" "}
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
