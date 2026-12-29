import type { Metadata } from "next";
import { SITE_CONFIG } from "./site-config";

interface BuildMetadataInput {
  title?: string;
  description?: string;
  path?: string;
  noIndex?: boolean;
  keywords?: string[];
  type?: "website" | "article";
}

export function getCanonicalBase(): string {
  return SITE_CONFIG.siteUrl.replace(/\/$/, "");
}

export function buildMetadata({
  title,
  description = SITE_CONFIG.description,
  path = "/",
  noIndex = false,
  keywords,
  type = "website",
}: BuildMetadataInput = {}): Metadata {
  const base = getCanonicalBase();
  const fullTitle = title
    ? `${title} | ${SITE_CONFIG.name}`
    : `${SITE_CONFIG.name} | Creative, Digital Marketing & Technology Agency`;
  const canonical = new URL(path, `${base}/`).toString();

  return {
    title: fullTitle,
    description,
    keywords,
    alternates: { canonical },
    openGraph: {
      type,
      locale: "en_IN",
      url: canonical,
      siteName: SITE_CONFIG.name,
      title: fullTitle,
      description,
      images: [
        {
          url: `${base}/opengraph-image`,
          width: 1200,
          height: 630,
          alt: `${SITE_CONFIG.name} — ${SITE_CONFIG.positioning}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [`${base}/twitter-image`],
    },
    robots: noIndex
      ? { index: false, follow: false }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            "max-image-preview": "large",
            "max-snippet": -1,
            "max-video-preview": -1,
          },
        },
    ...(process.env.GOOGLE_SITE_VERIFICATION
      ? {
          verification: {
            google: process.env.GOOGLE_SITE_VERIFICATION,
          },
        }
      : {}),
  };
}

/** Shared Schema.org BreadcrumbList helper */
export function buildBreadcrumbJsonLd(
  items: Array<{ name: string; path: string }>
) {
  const base = getCanonicalBase();
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: new URL(item.path, `${base}/`).toString(),
    })),
  };
}

/** Shared Organization JSON-LD (confirmed facts only) */
export function buildOrganizationJsonLd() {
  const base = getCanonicalBase();
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE_CONFIG.name,
    url: base,
    logo: `${base}/assets/brand/logo-dark.png`,
    description: SITE_CONFIG.description,
    contactPoint: {
      "@type": "ContactPoint",
      telephone: `+${SITE_CONFIG.contact.whatsappNumberRaw}`,
      contactType: "customer service",
      areaServed: "IN",
      availableLanguage: ["en", "hi"],
    },
    address: {
      "@type": "PostalAddress",
      addressLocality: SITE_CONFIG.location.city,
      addressRegion: SITE_CONFIG.location.state,
      addressCountry: "IN",
    },
  };
}

/** Shared WebSite JSON-LD */
export function buildWebSiteJsonLd() {
  const base = getCanonicalBase();
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_CONFIG.name,
    url: base,
    inLanguage: "en",
    description: SITE_CONFIG.description,
    publisher: {
      "@type": "Organization",
      name: SITE_CONFIG.name,
      url: base,
    },
  };
}
