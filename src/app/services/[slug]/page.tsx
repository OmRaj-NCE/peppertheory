import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getServiceBySlug, SERVICES } from "@/data/services";
import { buildBreadcrumbJsonLd, buildMetadata, getCanonicalBase } from "@/lib/seo";
import { SITE_CONFIG } from "@/lib/site-config";
import { ServicePageView } from "@/components/sections/ServicePageView";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return buildMetadata({ title: "Service Not Found", noIndex: true });

  return buildMetadata({
    title: service.metaTitle,
    description: service.metaDescription,
    path: `/services/${service.slug}`,
  });
}

export default async function ServiceDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  const base = getCanonicalBase();
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      buildBreadcrumbJsonLd([
        { name: "Home", path: "/" },
        { name: "Services", path: "/services" },
        { name: service.name, path: `/services/${service.slug}` },
      ]),
      {
        "@type": "Service",
        name: service.name,
        description: service.metaDescription,
        provider: {
          "@type": "Organization",
          name: SITE_CONFIG.name,
          url: base,
          address: {
            "@type": "PostalAddress",
            addressLocality: SITE_CONFIG.location.city,
            addressRegion: SITE_CONFIG.location.state,
            addressCountry: "IN",
          },
        },
        areaServed: "IN",
        url: `${base}/services/${service.slug}`,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ServicePageView service={service} />
    </>
  );
}
