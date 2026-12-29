import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/lib/site-config";
import { SERVICES } from "@/data/services";
import { INDUSTRY_CATALOG } from "@/data/industries-catalog";
import { INDUSTRIES } from "@/data/industries";
import { PORTFOLIO_PROJECTS } from "@/data/projects";
import { INSIGHTS } from "@/data/insights";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = SITE_CONFIG.siteUrl.replace(/\/$/, "");
  const now = new Date();

  const staticRoutes: Array<{
    path: string;
    priority: number;
    freq: MetadataRoute.Sitemap[number]["changeFrequency"];
  }> = [
    { path: "/", priority: 1, freq: "weekly" },
    { path: "/services", priority: 0.9, freq: "monthly" },
    { path: "/industries", priority: 0.95, freq: "weekly" },
    { path: "/quotation", priority: 0.95, freq: "weekly" },
    { path: "/work", priority: 0.9, freq: "monthly" },
    { path: "/about", priority: 0.8, freq: "monthly" },
    { path: "/insights", priority: 0.8, freq: "weekly" },
    { path: "/contact", priority: 0.9, freq: "monthly" },
    { path: "/privacy-policy", priority: 0.3, freq: "yearly" },
    { path: "/terms-and-conditions", priority: 0.3, freq: "yearly" },
    { path: "/service-scope", priority: 0.35, freq: "yearly" },
    { path: "/payment-policy", priority: 0.35, freq: "yearly" },
    { path: "/cancellation-policy", priority: 0.35, freq: "yearly" },
    { path: "/quotation-terms", priority: 0.35, freq: "yearly" },
  ];

  const industrySlugs = new Set<string>([
    ...INDUSTRY_CATALOG.map((i) => i.slug),
    ...INDUSTRIES.map((i) => i.slug),
  ]);

  return [
    ...staticRoutes.map((r) => ({
      url: `${base}${r.path}`,
      lastModified: now,
      changeFrequency: r.freq,
      priority: r.priority,
    })),
    ...SERVICES.map((s) => ({
      url: `${base}/services/${s.slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.85,
    })),
    ...[...industrySlugs].map((slug) => ({
      url: `${base}/industries/${slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.85,
    })),
    ...INDUSTRY_CATALOG.map((i) => ({
      url: `${base}/quotation/${i.slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...PORTFOLIO_PROJECTS.map((p) => ({
      url: `${base}/work/${p.slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.75,
    })),
    ...INSIGHTS.map((a) => ({
      url: `${base}/insights/${a.slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}
