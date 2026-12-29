/**
 * INTERNAL PROFITABILITY MODEL — SERVER / PLANNING USE ONLY.
 * Do NOT import this file inside any Client Component or render it publicly.
 * Figures represent rough internal capacity benchmarks (in hours & INR) for scope protection.
 */

import type { PackageTierId } from "./pricing";

export interface InternalPackageEconomics {
  tier: PackageTierId;
  monthlyFeeINR: number;
  estimatedHours: {
    strategyAndManagement: number;
    design: number;
    videoEditing: number;
    onSiteShooting: number;
    seoAndSystems: number;
    revisionsAndComms: number;
  };
  estimatedSoftwareCostINR: number;
  estimatedExternalCostINR: number;
  estimatedTravelReserveINR: number;
  estimatedInternalDeliveryCostINR: number;
  estimatedGrossMarginPercent: number;
  marginStatus: "healthy" | "watch" | "risk";
  notes: string;
}

const BLENDED_INTERNAL_RATE_INR = 450;

function calcMargin(
  fee: number,
  hours: number,
  software: number,
  external: number,
  travel: number
): { cost: number; pct: number; status: "healthy" | "watch" | "risk" } {
  const cost = Math.round(hours * BLENDED_INTERNAL_RATE_INR + software + external + travel);
  const pct = Math.round(((fee - cost) / fee) * 100);
  const status = pct >= 48 ? "healthy" : pct >= 34 ? "watch" : "risk";
  return { cost, pct, status };
}

export const INTERNAL_BASE_ECONOMICS: InternalPackageEconomics[] = [
  (() => {
    const h = {
      strategyAndManagement: 2.5,
      design: 5,
      videoEditing: 5,
      onSiteShooting: 0, // supplied footage only — protects margin!
      seoAndSystems: 2,
      revisionsAndComms: 2.5,
    };
    const total = Object.values(h).reduce((a, b) => a + b, 0);
    const m = calcMargin(20000, total, 1200, 0, 0);
    return {
      tier: "beginner",
      monthlyFeeINR: 20000,
      estimatedHours: h,
      estimatedSoftwareCostINR: 1200,
      estimatedExternalCostINR: 0,
      estimatedTravelReserveINR: 0,
      estimatedInternalDeliveryCostINR: m.cost,
      estimatedGrossMarginPercent: m.pct,
      marginStatus: m.status,
      notes:
        "UPDATED DEC 2026: Includes 9 reels + 20 carousels/month. HIGH WORKLOAD WATCH — profitable strictly with supplied footage, tight reusable carousel templates, and batched editing.",
    };
  })(),
  (() => {
    const h = {
      strategyAndManagement: 4,
      design: 7,
      videoEditing: 9,
      onSiteShooting: 0, // add-on or separately scheduled batch shoot
      seoAndSystems: 4,
      revisionsAndComms: 3.5,
    };
    const total = Object.values(h).reduce((a, b) => a + b, 0);
    const m = calcMargin(30000, total, 1800, 0, 0);
    return {
      tier: "recommended",
      monthlyFeeINR: 30000,
      estimatedHours: h,
      estimatedSoftwareCostINR: 1800,
      estimatedExternalCostINR: 0,
      estimatedTravelReserveINR: 0,
      estimatedInternalDeliveryCostINR: m.cost,
      estimatedGrossMarginPercent: m.pct,
      marginStatus: m.status,
      notes:
        "UPDATED DEC 2026: Includes 13 reels + 20 carousels/month (3-mo min ₹90,000). MARGIN WATCH — enforce batch templates, strict 2-round revisions, and quote on-site shoots separately.",
    };
  })(),
  (() => {
    const h = {
      strategyAndManagement: 6,
      design: 10,
      videoEditing: 13,
      onSiteShooting: 3, // max 1 tightly scoped Patna session if batched
      seoAndSystems: 6,
      revisionsAndComms: 4.5,
    };
    const total = Object.values(h).reduce((a, b) => a + b, 0);
    const m = calcMargin(45000, total, 2500, 0, 1200);
    return {
      tier: "professional",
      monthlyFeeINR: 45000,
      estimatedHours: h,
      estimatedSoftwareCostINR: 2500,
      estimatedExternalCostINR: 0,
      estimatedTravelReserveINR: 1200,
      estimatedInternalDeliveryCostINR: m.cost,
      estimatedGrossMarginPercent: m.pct,
      marginStatus: m.status,
      notes:
        "UPDATED DEC 2026: Includes 17 reels + 20 carousels/month. Watch scope creep on custom edits and landing pages — full websites remain separate one-time quotes.",
    };
  })(),
];
