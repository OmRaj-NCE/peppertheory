import type { GalleryCardItem } from "@/components/animation/HorizontalGallery";
import { VIDEO_ASSETS } from "@/lib/assets";

export type WorkFilterCategory =
  | "All Work"
  | "Websites"
  | "Video Production"
  | "UGC"
  | "Social Media"
  | "3D Experiences"
  | "Campaigns";

export const WORK_FILTERS: WorkFilterCategory[] = [
  "All Work",
  "Websites",
  "Video Production",
  "UGC",
  "Social Media",
  "3D Experiences",
  "Campaigns",
];

export interface PortfolioProject extends GalleryCardItem {
  slug: string;
  industry: string;
  statusLabel: string;
  liveUrl: string;
  services: string[];
  filterCategories: WorkFilterCategory[];
  overview: string;
  focusAreas: string[];
  experienceNotes: string[];
  relatedServiceHref: string;
  relatedServiceLabel: string;
}

export interface MediaReelItem {
  id: string;
  title: string;
  category: string;
  filterCategories: WorkFilterCategory[];
  src: string;
  aspect: "9/16" | "16/9";
  durationLabel: string;
  note: string;
  accent: string;
}

/**
 * Supplied portfolio URLs only.
 * Neutral ownership labels used intentionally — no invented client claims,
 * metrics, revenue figures, or testimonials.
 */
export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: "vicky-balloon-decoration",
    slug: "vicky-balloon-decoration",
    title: "Vicky Balloon Decoration",
    category: "Website Experience",
    tag: "Event Decor · Live URL",
    industry: "Hospitality & Events",
    statusLabel: "Selected Digital Work",
    summary:
      "Public web experience structured around visual decor discovery, event categories, and direct enquiry flow.",
    liveUrl: "https://www.vickyballoondecoration.in/",
    href: "/work/vicky-balloon-decoration",
    external: false,
    accent: "#FF7357",
    services: ["Web Design & Development", "Responsive UI"],
    filterCategories: ["All Work", "Websites"],
    overview:
      "A visual, service-led website presentation focused on making event decoration options easy to browse and straightforward to enquire about on mobile devices.",
    focusAreas: [
      "Category-led browsing for different event occasions",
      "Direct contact pathways suited to mobile visitors",
      "Clean visual hierarchy keeping imagery front and centre",
    ],
    experienceNotes: [
      "Published as a live external web experience. No commercial performance metrics, testimonials, or revenue figures are claimed on this page.",
    ],
    relatedServiceHref: "/services/web-development",
    relatedServiceLabel: "Web Development",
  },
  {
    id: "aayojan-house",
    slug: "aayojan-house",
    title: "Aayojan House",
    category: "Web Design & Dev",
    tag: "Events & Spaces · Live URL",
    industry: "Hospitality & Events",
    statusLabel: "Selected Digital Work",
    summary:
      "Editorial event-planning website concept highlighting clean visual hierarchy and straightforward navigation.",
    liveUrl: "https://ayojan-house.vercel.app/",
    href: "/work/aayojan-house",
    external: false,
    accent: "#C7F36B",
    services: ["Web Design & Development", "Digital Experience"],
    filterCategories: ["All Work", "Websites"],
    overview:
      "A refined event-house digital experience structured to communicate atmosphere, services, and enquiry readiness without visual clutter.",
    focusAreas: [
      "Balanced editorial spacing and typography",
      "Responsive layout tuning across desktop and mobile screens",
      "Intuitive section pacing guiding visitors toward contact",
    ],
    experienceNotes: [
      "Listed neutrally as Selected Digital Work linking to the live deployment.",
    ],
    relatedServiceHref: "/services/web-development",
    relatedServiceLabel: "Web Development",
  },
  {
    id: "walkthrough",
    slug: "walkthrough",
    title: "Walkthrough",
    category: "Interactive Web",
    tag: "3D & Spatial · Concept",
    industry: "Real Estate",
    statusLabel: "Digital Concept",
    summary:
      "Interactive digital walkthrough concept designed for presenting spaces and environments directly in the browser.",
    liveUrl: "https://walkthrough-one-gold.vercel.app/",
    href: "/work/walkthrough",
    external: false,
    accent: "#5265F5",
    services: ["Interactive Experience", "3D Presentation"],
    filterCategories: ["All Work", "Websites", "3D Experiences"],
    overview:
      "An exploration of browser-based spatial storytelling aimed at giving real estate and architectural concepts stronger digital immersion than flat brochures.",
    focusAreas: [
      "Interactive visual exploration in the browser",
      "Minimal interface chrome keeping focus on the space",
      "Foundation adaptable for property launch microsites",
    ],
    experienceNotes: [
      "Presented transparently as a Digital Concept rather than a claimed commercial developer commission.",
    ],
    relatedServiceHref: "/services/3d-visualization",
    relatedServiceLabel: "3D Visualisation",
  },
  {
    id: "parkshare",
    slug: "parkshare",
    title: "ParkShare",
    category: "Digital Concept",
    tag: "Utility Platform · Concept",
    industry: "Automotive & Mobility",
    statusLabel: "Digital Concept",
    summary:
      "Responsive web platform concept exploring clean interface architecture for peer-to-peer space discovery.",
    liveUrl: "https://parkshare-blue.vercel.app/",
    href: "/work/parkshare",
    external: false,
    accent: "#E9B8D0",
    services: ["Product UI", "Web Development"],
    filterCategories: ["All Work", "Websites"],
    overview:
      "A product-thinking web concept focused on clarity, straightforward user flows, and modern responsive interface patterns for everyday mobility utility.",
    focusAreas: [
      "Clean utility-first UI hierarchy",
      "Mobile-accessible navigation and layout structure",
      "Clear value communication right above the fold",
    ],
    experienceNotes: [
      "Shared as a Digital Concept showcasing product and interface direction.",
    ],
    relatedServiceHref: "/services/web-development",
    relatedServiceLabel: "Web Development",
  },
  {
    id: "the-potbelly-patna",
    slug: "the-potbelly-patna",
    title: "The Potbelly Patna",
    category: "Hospitality Web",
    tag: "Restaurant · Concept",
    industry: "Hospitality",
    statusLabel: "Website Experience",
    summary:
      "Restaurant web showcase tailored around atmosphere, curated menu presentation, and effortless mobile browsing.",
    liveUrl: "https://thepotbellypatna.vercel.app/",
    href: "/work/the-potbelly-patna",
    external: false,
    accent: "#FF7357",
    services: ["Web Design & Development", "Menu Experience"],
    filterCategories: ["All Work", "Websites"],
    overview:
      "A hospitality-focused digital experience celebrating warmth, menu scannability, and local brand presence for mobile-first diners.",
    focusAreas: [
      "Readable on-screen menu presentation replacing sluggish PDFs",
      "Warm editorial typography matching hospitality mood",
      "Smooth browsing from hero impression to location details",
    ],
    experienceNotes: [
      "Labelled neutrally as a Website Experience without claiming unverified client metrics or endorsements.",
    ],
    relatedServiceHref: "/industries/hospitality",
    relatedServiceLabel: "Hospitality Solutions",
  },
  {
    id: "patna-prime-digital",
    slug: "patna-prime-digital",
    title: "Patna Prime Digital",
    category: "Web Design & Dev",
    tag: "Agency Concept · Live URL",
    industry: "Digital Services",
    statusLabel: "Digital Concept",
    summary:
      "Service-driven digital agency web layout presenting capabilities clearly with conversion-focused CTAs.",
    liveUrl: "https://patnaprimedigital.vercel.app/",
    href: "/work/patna-prime-digital",
    external: false,
    accent: "#C7F36B",
    services: ["Web Design & Development", "Conversion Structure"],
    filterCategories: ["All Work", "Websites", "Campaigns"],
    overview:
      "A structured agency web presentation demonstrating clear service grouping, strong headline hierarchy, and concise enquiry prompts.",
    focusAreas: [
      "Scannable service breakdown for busy business owners",
      "Consistent conversion CTA cadence across sections",
      "Responsive grid pacing across desktop and mobile",
    ],
    experienceNotes: [
      "Presented as a Digital Concept demonstrating web architecture and positioning.",
    ],
    relatedServiceHref: "/services/performance-marketing",
    relatedServiceLabel: "Performance Marketing",
  },
  {
    id: "cafe-website",
    slug: "cafe-website",
    title: "Cafe Website",
    category: "Hospitality Web",
    tag: "Food & Beverage · Concept",
    industry: "Hospitality",
    statusLabel: "Digital Concept",
    summary:
      "Mobile-first café web concept focused on warm visual storytelling, quick scanning, and local discovery.",
    liveUrl: "https://cafe-website-flax.vercel.app/",
    href: "/work/cafe-website",
    external: false,
    accent: "#5265F5",
    services: ["Web Design & Development", "Hospitality UX"],
    filterCategories: ["All Work", "Websites"],
    overview:
      "A compact, welcoming café website concept designed so visitors on phones can absorb the vibe, browse highlights, and locate details effortlessly.",
    focusAreas: [
      "Quick-loading mobile hospitality structure",
      "Editorial food & vibe framing",
      "Straightforward navigation and contact flow",
    ],
    experienceNotes: [
      "Shared as a Digital Concept with direct link to the live preview.",
    ],
    relatedServiceHref: "/industries/hospitality",
    relatedServiceLabel: "Hospitality Solutions",
  },
];

export const SUPPLIED_MEDIA_REELS: MediaReelItem[] = [
  {
    id: "reel-real-estate-1",
    title: "Real Estate Reel 1",
    category: "Real Estate · Video",
    filterCategories: ["All Work", "Video Production", "3D Experiences"],
    src: "/assets/videos/Real%20Estate%201.mp4",
    aspect: "9/16",
    durationLabel: "19.7s · 9:16",
    note: "Supplied 1080×1920 vertical property reel (deployed live).",
    accent: "#FF7357",
  },
  {
    id: "reel-real-estate-2",
    title: "Real Estate Reel 2",
    category: "Real Estate · Video",
    filterCategories: ["All Work", "Video Production"],
    src: "/assets/videos/Real%20Estate%202.mp4",
    aspect: "9/16",
    durationLabel: "38.3s · 9:16",
    note: "Supplied 1080×1920 vertical property reel (deployed live).",
    accent: "#C7F36B",
  },
  {
    id: "reel-real-estate-3",
    title: "Real Estate Reel 3",
    category: "Real Estate · Video",
    filterCategories: ["All Work", "Video Production"],
    src: "/assets/videos/Real%20Estate%203.mp4",
    aspect: "9/16",
    durationLabel: "9.3s · 9:16",
    note: "Supplied 720×1280 vertical property reel (deployed live).",
    accent: "#5265F5",
  },
  {
    id: "reel-real-estate-4",
    title: "Real Estate Reel 4",
    category: "Real Estate · Video",
    filterCategories: ["All Work", "Video Production"],
    src: "/assets/videos/Real%20Estate%204.mp4",
    aspect: "9/16",
    durationLabel: "6.8s · 9:16",
    note: "Supplied 720×1280 vertical property reel (deployed live).",
    accent: "#E9B8D0",
  },
  {
    id: "reel-real-estate-5",
    title: "Real Estate Reel 5",
    category: "Real Estate · Video",
    filterCategories: ["All Work", "Video Production"],
    src: "/assets/videos/Real%20Estate%205.mp4",
    aspect: "9/16",
    durationLabel: "85.5s · 9:16",
    note: "Supplied 1080×1920 vertical property reel (deployed live).",
    accent: "#FF7357",
  },
  {
    id: "reel-doctor-1",
    title: "Doctor Reel 1",
    category: "Healthcare · Video",
    filterCategories: ["All Work", "Video Production", "Social Media"],
    src: "/assets/videos/Doctor%201.mp4",
    aspect: "9/16",
    durationLabel: "18.1s · 9:16",
    note: "Supplied 1080×1920 vertical doctor reel (deployed live).",
    accent: "#5265F5",
  },
  {
    id: "reel-cafe-glowup",
    title: "Café Glow-Up Motion Reel",
    category: "Social Media · Strategy Reel",
    filterCategories: ["All Work", "Social Media", "Campaigns"],
    src: VIDEO_ASSETS.cafeGlowupReel.src,
    aspect: "9/16",
    durationLabel: "39.6s · 9:16",
    note: "Included as-is per Phase 02; displays EDITOR RAJ top-right text.",
    accent: "#E9B8D0",
  },
  {
    id: "reel-short-edit",
    title: "Short-Form Edit Sample",
    category: "UGC · Short-Form Edit",
    filterCategories: ["All Work", "UGC", "Video Production"],
    src: VIDEO_ASSETS.shortEdit.src,
    aspect: "9/16",
    durationLabel: "14.4s · 9:16",
    note: "Supplied 720×1280 vertical edit sample (deployed live).",
    accent: "#C7F36B",
  },
  {
    id: "reel-jewellery-2",
    title: "Jewellery Grid Reveal Reel",
    category: "Jewellery · Editorial Reel",
    filterCategories: ["All Work", "Video Production", "Social Media"],
    src: "/assets/videos/Jwellery%202.mp4",
    aspect: "9/16",
    durationLabel: "12.7s · 9:16",
    note: "Monochrome-to-colour luxury earring reveal sample (deployed live).",
    accent: "#E9B8D0",
  },
  {
    id: "reel-jewellery-3",
    title: "Jewellery Showroom Walkthrough",
    category: "Jewellery · Showroom Reel",
    filterCategories: ["All Work", "Video Production"],
    src: "/assets/videos/Jwellery%203.mp4",
    aspect: "9/16",
    durationLabel: "46.1s · 9:16",
    note: "Supplied showroom & bridal styling sample (neutral label).",
    accent: "#FF7357",
  },
  {
    id: "reel-jewellery-1",
    title: "Instagram Profile Makeover Demo",
    category: "Social Media · Audit Reel",
    filterCategories: ["All Work", "Social Media", "Campaigns"],
    src: "/assets/videos/Jwellery%201.mp4",
    aspect: "9/16",
    durationLabel: "34.7s · 9:16",
    note: "Demo profile optimisation concept illustrating Instagram Audit deliverable.",
    accent: "#C7F36B",
  },
  {
    id: "reel-jewellery-5",
    title: "Editorial Stop-Scroll Jewellery Reveal",
    category: "Jewellery · Motion Reel",
    filterCategories: ["All Work", "Video Production", "Social Media"],
    src: "/assets/videos/jwellery%205.mp4",
    aspect: "9/16",
    durationLabel: "8.9s · 9:16",
    note: "Lightweight kinetic typography showcase ('STOP → THIS → ANDD').",
    accent: "#E9B8D0",
  },
  {
    id: "reel-jewellery-4",
    title: "Hook-to-Showroom Jewellery Reveal",
    category: "Jewellery · Hook Reel",
    filterCategories: ["All Work", "Video Production", "Campaigns"],
    src: "/assets/videos/Jwellery%204.mp4",
    aspect: "9/16",
    durationLabel: "12.0s · 9:16",
    note: "Supplied pattern-interrupt showroom sample (neutral label).",
    accent: "#5265F5",
  },
  {
    id: "reel-promo-2",
    title: "Before / After Commercial Property Edit",
    category: "Real Estate · VFX Edit",
    filterCategories: ["All Work", "Video Production", "Campaigns"],
    src: "/assets/videos/Promotional%20content%202.mp4",
    aspect: "9/16",
    durationLabel: "25.6s · 9:16",
    note: "Split-screen raw footage vs. colour-graded motion-tracked edit.",
    accent: "#C7F36B",
  },
  {
    id: "reel-promo-3",
    title: "Retail Menswear Storefront VFX Promo",
    category: "Fashion · Promo Reel",
    filterCategories: ["All Work", "Video Production", "Social Media"],
    src: "/assets/videos/Promotional%20content%203.mp4",
    aspect: "9/16",
    durationLabel: "18.5s · 9:16",
    note: "Supplied retail storefront & VFX intro sample (neutral label).",
    accent: "#FF7357",
  },
];

export function getProjectBySlug(slug: string): PortfolioProject | undefined {
  return PORTFOLIO_PROJECTS.find((p) => p.slug === slug);
}
