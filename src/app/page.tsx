import { PORTFOLIO_PROJECTS } from "@/data/projects";
import { SITE_CONFIG } from "@/lib/site-config";
import {
  buildOrganizationJsonLd,
  buildWebSiteJsonLd,
  getCanonicalBase,
} from "@/lib/seo";
import { Hero } from "@/components/sections/Hero";
import { Manifesto } from "@/components/sections/Manifesto";
import { LiquidExperience } from "@/components/sections/LiquidExperience";
import { Capabilities } from "@/components/sections/Capabilities";
import { HorizontalGallery } from "@/components/animation/HorizontalGallery";
import { Industries } from "@/components/sections/Industries";
import { Process } from "@/components/sections/Process";
import { Founders } from "@/components/sections/Founders";
import { FinalCTA } from "@/components/sections/FinalCTA";

const CANONICAL_BASE = getCanonicalBase();

const LOCAL_BUSINESS_JSONLD = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: SITE_CONFIG.name,
  description: SITE_CONFIG.description,
  url: CANONICAL_BASE,
  telephone: `+${SITE_CONFIG.contact.whatsappNumberRaw}`,
  areaServed: [
    { "@type": "City", name: SITE_CONFIG.location.city },
    { "@type": "State", name: SITE_CONFIG.location.state },
    { "@type": "Country", name: SITE_CONFIG.location.country },
  ],
  address: {
    "@type": "PostalAddress",
    addressLocality: SITE_CONFIG.location.city,
    addressRegion: SITE_CONFIG.location.state,
    addressCountry: "IN",
  },
  logo: `${CANONICAL_BASE}/assets/brand/logo-dark.png`,
};

const HOME_GRAPH_JSONLD = {
  "@context": "https://schema.org",
  "@graph": [
    buildOrganizationJsonLd(),
    buildWebSiteJsonLd(),
    LOCAL_BUSINESS_JSONLD,
  ],
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(HOME_GRAPH_JSONLD) }}
      />
      {/* 01 — Cinematic Hero */}
      <Hero />

      {/* 02 — Brand Manifesto */}
      <Manifesto />

      {/* 03 — Signature Liquid Glass & Water Droplets Experience */}
      <LiquidExperience />

      {/* 04 — Capabilities (4 Connected Divisions) */}
      <Capabilities />

      {/* 05 — Selected Work (Editorial Horizontal Gallery) */}
      <div id="selected-work" className="scroll-mt-24">
        <HorizontalGallery
          items={PORTFOLIO_PROJECTS}
          eyebrow="Selected Digital Work & Concepts"
          heading="Built with personality & structure"
        />
      </div>

      {/* 06 — Industries (Interactive 6-Sector Solutions) */}
      <Industries />

      {/* 07 — Our Process (5-Stage Timeline) */}
      <Process />

      {/* 08 — Founders (Om & Vivek) */}
      <Founders />

      {/* 09 — Final CTA (WhatsApp + Project Brief) */}
      <FinalCTA />
    </>
  );
}
