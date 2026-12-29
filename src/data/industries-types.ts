import type { PackageTierId } from "./pricing";

export type IndustryVisualMood =
  | "calm-clinical"
  | "editorial-personal"
  | "architectural-dark"
  | "luxury-dark"
  | "bold-editorial"
  | "warm-sensory"
  | "structured-light"
  | "high-contrast"
  | "soft-punch";

export interface IndustryDeliverableLine {
  service: string;
  quantity: string;
  frequency: string;
  productionMethod: string;
}

export interface IndustryPackageMatrix {
  tierId: PackageTierId;
  summary: string;
  deliverables: IndustryDeliverableLine[];
  platforms: string;
  timeline: string;
  clientProvides: string[];
  exclusions: string[];
  additionalCharges: string;
}

export interface IndustryCatalogItem {
  slug: string;
  number: string;
  name: string;
  group: "Healthcare" | "Property & Spaces" | "Retail & Lifestyle" | "Hospitality & Events" | "Growth & B2B";
  isResearchedAddition?: boolean;
  mood: IndustryVisualMood;
  accentHex: string;
  secondaryHex: string;
  metaTitle: string;
  metaDescription: string;
  heroEyebrow: string;
  heroHeadline: string;
  heroAccent: string;
  heroSubcopy: string;
  targetClients: string[];
  challengeTitle: string;
  challengeBody: string;
  challenges: string[];
  servicesIncluded: Array<{
    title: string;
    detail: string;
    serviceHref: string;
    serviceLabel: string;
  }>;
  recommendedServiceNames: string[];
  journeyFlow: Array<{ stage: string; action: string }>;
  packages: Record<PackageTierId, IndustryPackageMatrix>;
  faqs: Array<{ q: string; a: string }>;
  relatedIndustries: string[];
  portfolioSlugs: string[];
  videoSample?: {
    src: string;
    title: string;
    caption: string;
    localOnlyNote?: string;
    aspect: "9/16" | "16/9";
  };
  videoGallery?: Array<{
    src: string;
    title: string;
    caption: string;
    aspect: "9/16" | "16/9";
  }>;
  complianceNote?: {
    title: string;
    body: string;
  };
}
