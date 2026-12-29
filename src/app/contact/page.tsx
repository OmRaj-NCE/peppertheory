import type { Metadata } from "next";
import { MapPin, MessageCircle, ShieldCheck } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { SITE_CONFIG } from "@/lib/site-config";
import { ContactForm } from "@/components/sections/ContactForm";

export const metadata: Metadata = buildMetadata({
  title: "Contact — Start a Project with Pepper Theory",
  description:
    "Tell Pepper Theory about your website, SEO, video production, UGC, 3D visualisation, or CRM automation challenge — or reach us directly on WhatsApp.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <section className="relative overflow-hidden bg-[#F5F0E8] pt-32 pb-24 sm:pt-40 sm:pb-32 pt-noise">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 right-[-6%] h-96 w-96 rounded-full bg-[#FF7357]/16 blur-[125px]"
      />
      <div className="pt-container relative z-10 grid gap-12 lg:grid-cols-12 lg:items-start">
        {/* Left Info Rail */}
        <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-8">
          <div>
            <p className="eyebrow text-[#5265F5]">Start a Conversation</p>
            <h1 className="mt-4 text-display-xl uppercase text-[#17151D]">
              Tell us what you want to{" "}
              <span className="text-editorial-accent normal-case tracking-normal text-[#FF7357]">
                build.
              </span>
            </h1>
            <p className="mt-5 text-base sm:text-lg leading-relaxed text-[#524E5D]">
              Share a clear summary of your business, goals, and timeline. Both
              Om and Vivek review incoming briefs directly.
            </p>
          </div>

          {/* Direct Verified WhatsApp Card */}
          <div className="rounded-[2rem] bg-[#17151D] p-7 text-[#F5F0E8]">
            <p className="eyebrow text-[#C7F36B]">Fastest Direct Channel</p>
            <h2 className="mt-3 font-display text-2xl font-bold">
              Message us on WhatsApp
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#F5F0E8]/70">
              Prefer a quick voice note or direct chat instead of filling a form?
              Our verified line is ready.
            </p>
            <a
              href={SITE_CONFIG.contact.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#C7F36B] px-5 py-3.5 font-display text-xs font-semibold uppercase tracking-[0.12em] text-[#17151D] transition-colors hover:bg-[#d7f98d]"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              {SITE_CONFIG.contact.whatsappDisplay}
            </a>
          </div>

          <div className="space-y-3 text-sm text-[#524E5D]">
            <p className="flex items-center gap-2.5">
              <MapPin className="h-4 w-4 shrink-0 text-[#FF7357]" aria-hidden="true" />
              <span>{SITE_CONFIG.location.display} · Serving India &amp; Global</span>
            </p>
            <p className="flex items-start gap-2.5">
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#5265F5]" aria-hidden="true" />
              <span>
                Please never submit sensitive patient medical data, passwords, or
                payment card details in this form.
              </span>
            </p>
          </div>
        </div>

        {/* Right Form */}
        <div className="lg:col-span-7">
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
