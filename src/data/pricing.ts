export type PackageTierId = "beginner" | "recommended" | "professional";

export interface PackageTierConfig {
  id: PackageTierId;
  name: string;
  monthlyPriceINR: number;
  minMonths: number;
  /** Minimum total agency fee commitment (monthlyPriceINR * minMonths). */
  minCommitmentINR: number;
  highlighted: boolean;
  badge?: string;
  positioning: string;
  commitmentLabel: string;
  revisionPolicy: string;
  onboardingDays: string;
}

export const PACKAGE_TIERS: Record<PackageTierId, PackageTierConfig> = {
  beginner: {
    id: "beginner",
    name: "Beginner",
    monthlyPriceINR: 20000,
    minMonths: 1,
    minCommitmentINR: 20000,
    highlighted: false,
    positioning:
      "For businesses ready to establish a professional digital presence and build steady monthly consistency.",
    commitmentLabel: "Month-to-month (no lock-in beyond active cycle)",
    revisionPolicy: "2 consolidated revision rounds per deliverable",
    onboardingDays: "5–7 working days after kickoff & assets received",
  },
  recommended: {
    id: "recommended",
    name: "Recommended",
    monthlyPriceINR: 30000,
    minMonths: 3,
    minCommitmentINR: 90000,
    highlighted: true,
    badge: "Most Balanced · 3-Month Min",
    positioning:
      "For businesses ready to invest consistently in content, local visibility, and structured marketing over a full 90-day cycle.",
    commitmentLabel:
      "₹30,000/month · 3-month minimum (₹90,000 minimum agency fee commitment)",
    revisionPolicy: "2 consolidated revision rounds per deliverable",
    onboardingDays: "5–7 working days after kickoff & assets received",
  },
  professional: {
    id: "professional",
    name: "Professional",
    monthlyPriceINR: 45000,
    minMonths: 1,
    minCommitmentINR: 45000,
    highlighted: false,
    positioning:
      "For businesses seeking deeper creative output, campaign strategy, local search execution, and active monthly optimisation.",
    commitmentLabel: "Month-to-month (quarterly planning recommended)",
    revisionPolicy: "3 consolidated revision rounds per deliverable",
    onboardingDays: "7–10 working days after kickoff & brand audit",
  },
};

export const PACKAGE_ORDER: PackageTierId[] = [
  "beginner",
  "recommended",
  "professional",
];

export interface QuotationAddon {
  id: string;
  name: string;
  priceINR: number;
  billingType: "one-time" | "monthly";
  category: "Web" | "Production" | "Growth" | "Systems" | "Brand";
  summary: string;
  deliverables: string[];
  dependencies: string;
  exclusions: string;
}

export const QUOTATION_ADDONS: QuotationAddon[] = [
  {
    id: "business-website",
    name: "Custom Business Website (Up to 5 Pages)",
    priceINR: 35000,
    billingType: "one-time",
    category: "Web",
    summary:
      "Fast, mobile-first Next.js business website designed separately from monthly marketing retainers.",
    deliverables: [
      "Up to 5 custom-designed responsive pages",
      "Technical SEO metadata, sitemap & robots setup",
      "Enquiry form & pre-filled WhatsApp handoff",
    ],
    dependencies: "Brand logo, core text approvals & verified business details",
    exclusions:
      "Domain registration, paid hosting plans, custom e-commerce checkout, copy photography",
  },
  {
    id: "landing-page",
    name: "Focused Campaign Landing Page",
    priceINR: 15000,
    billingType: "one-time",
    category: "Web",
    summary:
      "Single conversion-focused page built specifically to support Meta or Google ad campaigns.",
    deliverables: [
      "1 responsive campaign page aligned to ad message",
      "Lead form + WhatsApp CTA integration",
      "Basic conversion event hook setup",
    ],
    dependencies: "Offer details, visuals, and ad platform access",
    exclusions: "Ad spend, domain/hosting fees, third-party CRM subscriptions",
  },
  {
    id: "onsite-shoot-day",
    name: "On-Site Shoot Session (Patna · Half-Day)",
    priceINR: 12000,
    billingType: "one-time",
    category: "Production",
    summary:
      "Planned half-day shooting session (up to 4 hours, single location inside Patna) for fresh reels and brand stills.",
    deliverables: [
      "Pre-shoot shot list & creative brief",
      "Up to 4 hours of on-site vertical/photo capture",
      "Raw footage organised for monthly editing queue",
    ],
    dependencies: "Confirmed location permissions, talent availability & lighting access",
    exclusions: "Outstation travel, studio rental, paid models, props, drone permits",
  },
  {
    id: "meta-google-ads-mgmt",
    name: "Paid Ads Management (Meta or Google)",
    priceINR: 12000,
    billingType: "monthly",
    category: "Growth",
    summary:
      "Structured setup, audience targeting, monitoring, and monthly reporting for up to 2 active campaigns.",
    deliverables: [
      "Campaign architecture & audience/keyword setup",
      "Bi-weekly optimisation check-ins",
      "Plain-English monthly spend vs. enquiry report",
    ],
    dependencies: "Client-owned ad account & active billing card on Meta/Google",
    exclusions: "Ad spend budget (always paid directly to Meta/Google), guaranteed ROAS/leads",
  },
  {
    id: "whatsapp-crm-setup",
    name: "WhatsApp & Basic CRM Pipeline Setup",
    priceINR: 18000,
    billingType: "one-time",
    category: "Systems",
    summary:
      "Structured lead-tracking pipeline connecting website enquiries and WhatsApp follow-ups cleanly.",
    deliverables: [
      "4–6 stage lead pipeline configuration",
      "Website form routing & instant notification setup",
      "Team walkthrough guide for daily usage",
    ],
    dependencies: "Business WhatsApp number & chosen CRM account access",
    exclusions: "WhatsApp Business API provider charges, CRM licence fees, complex ERP sync",
  },
  {
    id: "brand-identity-kit",
    name: "Brand Identity Refresh Kit",
    priceINR: 22000,
    billingType: "one-time",
    category: "Brand",
    summary:
      "Cohesive visual language covering logo refinement, colour system, typography pairing, and social templates.",
    deliverables: [
      "Logo variations (dark, cream & icon formats)",
      "Official colour palette & font hierarchy guide",
      "5 editable social carousel/post master templates",
    ],
    dependencies: "Discovery call & brand positioning sign-off",
    exclusions: "Trademark filing, print production costs, custom font licensing fees",
  },
  {
    id: "ugc-demo-pack",
    name: "Creator-Style UGC Pack (4 Videos)",
    priceINR: 16000,
    billingType: "one-time",
    category: "Production",
    summary:
      "4 scripted vertical creator-style demonstration videos built for organic reels and paid-social testing.",
    deliverables: [
      "Hook scripting & visual storyboard for 4 clips",
      "Vertical 9:16 edited cuts with captions",
      "Clear separation of demo vs. genuine testimonials",
    ],
    dependencies: "Product samples supplied on time or approved shoot schedule",
    exclusions: "Paid influencer licensing, celebrity talent, product shipping/returns",
  },
  {
    id: "3d-visual-concept",
    name: "3D Visualisation / Motion Concept",
    priceINR: 25000,
    billingType: "one-time",
    category: "Production",
    summary:
      "Custom motion-led architectural, spatial, or product presentation concept for web and campaign launches.",
    deliverables: [
      "1 hero motion or interactive web concept sequence",
      "Lighting & material lookdev in brand mood",
      "Optimised mobile/fallback export",
    ],
    dependencies: "CAD/dimensions, clear references, or product photos",
    exclusions: "Full multi-room VR engineering, paid 3D asset packs, revision beyond 2 rounds",
  },
];

export const GLOBAL_COMMERCIAL_RULES = {
  proposalValidityDays: 14,
  estimateDisclaimer:
    "This is a Preliminary Estimate generated for planning purposes — not a binding contract or final tax invoice. Final scope, timelines, and terms are confirmed only in a signed written proposal.",
  taxNote:
    "All listed fees are agency service fees before any applicable taxes. No GST registration number is published until formally confirmed on the final invoice.",
  adSpendNote:
    "Advertising spend on Meta, Google, or any paid platform is ALWAYS separate from Pepper Theory's agency fees and paid directly by the client to the platform.",
  thirdPartyNote:
    "Domains, hosting, paid themes/plugins, CRM subscriptions, booking engines, payment gateway fees, stock licences, and WhatsApp API charges are billed directly by third-party providers.",
  paymentTerms:
    "100% monthly retainer advance prior to cycle start (or agreed milestone schedule for one-time projects). Work commences after written confirmation, advance receipt, and onboarding assets.",
  afterThreeMonths:
    "After the initial 3-month minimum cycle on the Recommended package, collaboration continues month-to-month or upgrades flexibly based on real business priorities.",
  approvalRule:
    "Timely client feedback (within 2 working days per batch) keeps publishing schedules on track. Delayed approvals may shift posting dates without extending free deliverables.",
} as const;

export function formatINR(amount: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function calculateEstimateTotals(
  packageId: PackageTierId,
  addonIds: string[]
) {
  const pkg = PACKAGE_TIERS[packageId];
  const selectedAddons = QUOTATION_ADDONS.filter((a) => addonIds.includes(a.id));

  const monthlyAddonsTotal = selectedAddons
    .filter((a) => a.billingType === "monthly")
    .reduce((sum, a) => sum + a.priceINR, 0);

  const oneTimeAddonsTotal = selectedAddons
    .filter((a) => a.billingType === "one-time")
    .reduce((sum, a) => sum + a.priceINR, 0);

  const monthlyTotal = pkg.monthlyPriceINR + monthlyAddonsTotal;
  const minimumAgencyCommitment =
    pkg.monthlyPriceINR * pkg.minMonths +
    monthlyAddonsTotal * pkg.minMonths +
    oneTimeAddonsTotal;

  return {
    pkg,
    selectedAddons,
    monthlyAddonsTotal,
    oneTimeAddonsTotal,
    monthlyTotal,
    minimumMonths: pkg.minMonths,
    packageMinCommitment: pkg.minCommitmentINR,
    minimumAgencyCommitment,
  };
}
