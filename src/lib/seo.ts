import type { Metadata } from "next";
import { SITE_CONFIG } from "./site-config";

interface BuildMetadataInput {
  title?: string;
  description?: string;
  path?: string;
  noIndex?: boolean;
}

export function buildMetadata({
  title,
  description = SITE_CONFIG.description,
  path = "/",
  noIndex = false,
}: BuildMetadataInput = {}): Metadata {
  const fullTitle = title
    ? `${title} | ${SITE_CONFIG.name}`
    : `${SITE_CONFIG.name} — ${SITE_CONFIG.tagline}`;
  const canonical = new URL(path, SITE_CONFIG.siteUrl).toString();

  return {
    title: fullTitle,
    description,
    alternates: { canonical },
    openGraph: {
      type: "website",
      locale: "en_IN",
      url: canonical,
      siteName: SITE_CONFIG.name,
      title: fullTitle,
      description,
      images: [
        {
          url: "/assets/brand/logo-dark.png",
          width: 1254,
          height: 1254,
          alt: `${SITE_CONFIG.name} — ${SITE_CONFIG.positioning}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: ["/assets/brand/logo-dark.png"],
    },
    robots: noIndex
      ? { index: false, follow: false }
      : { index: true, follow: true },
  };
}
