import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getIndustryBySlug, INDUSTRIES } from "@/data/industries";
import { buildMetadata } from "@/lib/seo";
import { IndustryPageView } from "@/components/sections/IndustryPageView";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return INDUSTRIES.map((i) => ({ slug: i.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const industry = getIndustryBySlug(slug);
  if (!industry) return buildMetadata({ title: "Industry Not Found", noIndex: true });

  return buildMetadata({
    title: industry.metaTitle,
    description: industry.metaDescription,
    path: `/industries/${industry.slug}`,
  });
}

export default async function IndustryDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const industry = getIndustryBySlug(slug);
  if (!industry) notFound();

  return <IndustryPageView industry={industry} />;
}
