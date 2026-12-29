import Link from "next/link";
import { ArrowUpRight, MapPin, MessageCircle } from "lucide-react";
import {
  FOOTER_INDUSTRY_LINKS,
  FOOTER_LEGAL_LINKS,
  FOOTER_SERVICE_LINKS,
  PRIMARY_NAV,
} from "@/data/navigation";
import { getPublicContactChannels, SITE_CONFIG } from "@/lib/site-config";
import { BrandMark } from "@/components/ui/BrandMark";
import { Button } from "@/components/ui/Button";
import { LiquidTransition } from "@/components/animation/LiquidTransition";

export function Footer() {
  const publicChannels = getPublicContactChannels();
  const year = new Date().getFullYear();

  return (
    <footer
      data-nav-theme="dark"
      className="relative mt-16 overflow-hidden bg-[#17151D] text-[#F5F0E8] pt-noise pt-noise-dark"
    >
      {/* Interactive liquid wave transition crest */}
      <LiquidTransition
        topColor="#F5F0E8"
        bottomColor="#17151D"
        className="relative z-20 -mt-px"
      />

      {/* Subtle brand aura accents */}
      <div
        className="pointer-events-none absolute top-28 right-8 h-80 w-80 rounded-full bg-[#FF7357]/12 blur-[110px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-12 left-6 h-72 w-72 rounded-full bg-[#5265F5]/14 blur-[110px]"
        aria-hidden="true"
      />

      <div className="pt-container relative z-10 pt-24 pb-10 sm:pt-32 sm:pb-12">
        {/* Top Conversion Statement */}
        <div className="grid gap-10 border-b border-[#F5F0E8]/12 pb-14 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <p className="eyebrow mb-4 text-[#C7F36B]">
              Pepper Theory · {SITE_CONFIG.location.display}
            </p>
            <h2 className="text-display-xl uppercase text-[#F5F0E8]">
              Let&apos;s make something{" "}
              <span className="text-editorial-accent normal-case tracking-normal text-[#FF7357]">
                uncommon.
              </span>
            </h2>
            <p className="mt-5 max-w-xl text-base text-[#F5F0E8]/70 leading-relaxed">
              Have an idea, a brand, or a digital challenge worth solving? Let&apos;s
              talk about what creativity and technology can build together.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
            <Button href="/contact" variant="coral" size="lg" showArrow>
              Start a conversation
            </Button>
            <Button
              href={SITE_CONFIG.contact.whatsappHref}
              external
              variant="outline-light"
              size="lg"
            >
              <MessageCircle className="mr-1.5 inline h-4 w-4" aria-hidden="true" />
              WhatsApp
            </Button>
          </div>
        </div>

        {/* Main Footer Columns */}
        <div className="grid gap-12 py-14 sm:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <Link href="/" aria-label="Pepper Theory home" className="inline-block">
              <BrandMark tone="dark" size="lg" />
            </Link>
            <p className="max-w-sm text-sm leading-relaxed text-[#F5F0E8]/68">
              {SITE_CONFIG.philosophy.summary}
            </p>
            <div className="flex flex-wrap items-center gap-3 text-xs text-[#F5F0E8]/65">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#F5F0E8]/14 bg-[#F5F0E8]/5 px-3 py-1.5">
                <MapPin className="h-3.5 w-3.5 text-[#FF7357]" aria-hidden="true" />
                {SITE_CONFIG.location.display}
              </span>
              {publicChannels.map((ch) => (
                <a
                  key={ch.label}
                  href={ch.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#C7F36B]/30 bg-[#C7F36B]/10 px-3 py-1.5 text-[#C7F36B] transition-colors hover:bg-[#C7F36B] hover:text-[#17151D]"
                >
                  <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                  {ch.value}
                </a>
              ))}
            </div>
          </div>

          {/* Studio Nav */}
          <div className="lg:col-span-2">
            <h3 className="eyebrow mb-4 text-[#F5F0E8]/45">Studio</h3>
            <ul className="space-y-2.5 text-sm">
              {PRIMARY_NAV.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="pt-link-underline text-[#F5F0E8]/80 transition-colors hover:text-[#C7F36B]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/contact"
                  className="pt-link-underline text-[#F5F0E8]/80 transition-colors hover:text-[#C7F36B]"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-3">
            <h3 className="eyebrow mb-4 text-[#F5F0E8]/45">Services</h3>
            <ul className="space-y-2.5 text-sm">
              {FOOTER_SERVICE_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="pt-link-underline text-[#F5F0E8]/80 transition-colors hover:text-[#FF7357]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Industries */}
          <div className="lg:col-span-3">
            <h3 className="eyebrow mb-4 text-[#F5F0E8]/45">Industries</h3>
            <ul className="space-y-2.5 text-sm">
              {FOOTER_INDUSTRY_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="pt-link-underline text-[#F5F0E8]/80 transition-colors hover:text-[#E9B8D0]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-6 rounded-2xl border border-[#F5F0E8]/10 bg-[#F5F0E8]/[0.04] p-4">
              <p className="font-display text-xs uppercase tracking-[0.12em] text-[#F5F0E8]/55">
                Direct line
              </p>
              <a
                href={SITE_CONFIG.contact.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="group mt-1 inline-flex items-center gap-1.5 font-display text-sm font-semibold text-[#F5F0E8] hover:text-[#C7F36B]"
              >
                {SITE_CONFIG.contact.whatsappDisplay}
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Legal Row */}
        <div className="flex flex-col gap-4 border-t border-[#F5F0E8]/10 pt-6 text-xs text-[#F5F0E8]/50 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {SITE_CONFIG.name}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-5">
            {FOOTER_LEGAL_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="transition-colors hover:text-[#F5F0E8]"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
