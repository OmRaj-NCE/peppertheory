import { HEALTHCARE_AND_PROPERTY_INDUSTRIES } from "./industries-healthcare-property";
import { RETAIL_AND_HOSPITALITY_INDUSTRIES } from "./industries-retail-hospitality";
import { GROWTH_AND_B2B_INDUSTRIES } from "./industries-growth-b2b";
import type { IndustryCatalogItem } from "./industries-types";

export type {
  IndustryCatalogItem,
  IndustryDeliverableLine,
  IndustryPackageMatrix,
  IndustryVisualMood,
} from "./industries-types";

export const INDUSTRY_CATALOG: IndustryCatalogItem[] = [
  ...HEALTHCARE_AND_PROPERTY_INDUSTRIES,
  ...RETAIL_AND_HOSPITALITY_INDUSTRIES,
  ...GROWTH_AND_B2B_INDUSTRIES,
].sort((a, b) => Number(a.number) - Number(b.number));

export function getCatalogIndustryBySlug(
  slug: string
): IndustryCatalogItem | undefined {
  return INDUSTRY_CATALOG.find((item) => item.slug === slug);
}

export const INDUSTRY_GROUPS = [
  "Healthcare",
  "Property & Spaces",
  "Retail & Lifestyle",
  "Hospitality & Events",
  "Growth & B2B",
] as const;
