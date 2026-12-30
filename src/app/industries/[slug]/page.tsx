import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  getCatalogIndustryBySlug,
  INDUSTRY_CATALOG,
} from "@/data/industries-catalog";
import { getIndustryBySlug, INDUSTRIES } from "@/data/industries";
import { buildBreadcrumbJsonLd, buildMetadata, getCanonicalBase } from "@/lib/seo";
import { SITE_CONFIG } from "@/lib/site-config";
import { IndustryCatalogView } from "@/components/sections/IndustryCatalogView";
import { IndustryPageView } from "@/components/sections/IndustryPageView";
import { JewelleryExperience } from "@/components/sections/JewelleryExperience";

interface PageProps {
  params: Promise<{ slug: string }>;
}

/** Combine all 20 rich catalog routes + preserved legacy hub slugs (healthcare, hospitality). */
export function generateStaticParams() {
  const slugSet = new Set<string>([
    ...INDUSTRY_CATALOG.map((i) => i.slug),
    ...INDUSTRIES.map((i) => i.slug),
  ]);
  return [...slugSet].map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const catalog = getCatalogIndustryBySlug(slug);
  if (catalog) {
    return buildMetadata({
      title: catalog.metaTitle,
      description: catalog.metaDescription,
      path: `/industries/${catalog.slug}`,
    });
  }

  const legacy = getIndustryBySlug(slug);
  if (legacy) {
    return buildMetadata({
      title: legacy.metaTitle,
      description: legacy.metaDescription,
      path: `/industries/${legacy.slug}`,
    });
  }

  return buildMetadata({ title: "Industry Not Found", noIndex: true });
}

export default async function IndustryDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const catalog = getCatalogIndustryBySlug(slug);

  if (catalog) {
    const base = getCanonicalBase();
    const jsonLd = {
      "@context": "https://schema.org",
      "@graph": [
        buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Industries", path: "/industries" },
          { name: catalog.name, path: `/industries/${catalog.slug}` },
        ]),
        {
          "@type": "Service",
          name: `${catalog.name} Digital Marketing & Growth Packages`,
          description: catalog.metaDescription,
          provider: {
            "@type": "Organization",
            name: SITE_CONFIG.name,
            url: base,
          },
          areaServed: "IN",
          url: `${base}/industries/${catalog.slug}`,
        },
      ],
    };

    return (
      <>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <IndustryCatalogView
          industry={catalog}
          beforePackagesSlot={
            catalog.slug === "jewellery" ? <JewelleryExperience /> : undefined
          }
        />
      </>
    );
  }

  const legacy = getIndustryBySlug(slug);
  if (legacy) return <IndustryPageView industry={legacy} />;

  notFound();
}
