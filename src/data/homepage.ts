export interface CapabilityItem {
  number: string;
  title: string;
  href: string;
  accent: "blue" | "coral" | "lime" | "pink";
  summary: string;
  problemSolved: string;
  includes: string[];
  ctaLabel: string;
}

export const HOMEPAGE_CAPABILITIES: CapabilityItem[] = [
  {
    number: "01",
    title: "Digital Experiences",
    href: "/services/web-development",
    accent: "blue",
    summary:
      "We design and develop websites and digital platforms that turn first impressions into meaningful experiences.",
    problemSolved:
      "Built for businesses whose current site looks outdated, loads slowly on mobile, or fails to convert visitors into enquiries.",
    includes: [
      "Business & Landing Websites",
      "E-commerce Storefronts",
      "Interactive 3D Experiences",
      "Performance & Technical SEO",
    ],
    ctaLabel: "Explore Web & 3D",
  },
  {
    number: "02",
    title: "Content & Production",
    href: "/services/video-production",
    accent: "coral",
    summary:
      "We produce visual stories, videos and creator-led content that give brands a recognisable personality.",
    problemSolved:
      "Designed to replace forgettable template posts with purposeful reels, product visuals, and cohesive brand direction.",
    includes: [
      "Promotional & Brand Films",
      "Hospitality & Property Reels",
      "UGC & Creator-Style Assets",
      "Editing & Short-Form Systems",
    ],
    ctaLabel: "Explore Production",
  },
  {
    number: "03",
    title: "Growth & Marketing",
    href: "/services/seo-growth",
    accent: "lime",
    summary:
      "We build strategies that strengthen visibility, reach relevant audiences and support measurable growth.",
    problemSolved:
      "Connects search intent, Google local discovery, social consistency, and structured campaigns instead of random posting.",
    includes: [
      "Technical & Local SEO",
      "Google Business Optimisation",
      "Social Media Management",
      "Meta & Google Ad Campaigns",
    ],
    ctaLabel: "Explore Growth",
  },
  {
    number: "04",
    title: "Automation & Systems",
    href: "/services/crm-automation",
    accent: "pink",
    summary:
      "We connect enquiries, communication and business workflows through practical digital systems.",
    problemSolved:
      "Helps stop leads slipping through missed DMs, slow follow-ups, and disconnected spreadsheets.",
    includes: [
      "WhatsApp Enquiry Flows",
      "CRM Pipeline Setup",
      "Lead Routing & Notifications",
      "Appointment & Follow-up Flows",
    ],
    ctaLabel: "Explore Systems",
  },
];

export interface IndustryShowcaseItem {
  id: string;
  name: string;
  href: string;
  accent: string;
  headline: string;
  challenge: string;
  solutions: string[];
  outcomeFocus: string;
}

export const HOMEPAGE_INDUSTRIES: IndustryShowcaseItem[] = [
  {
    id: "real-estate",
    name: "Real Estate",
    href: "/industries/real-estate",
    accent: "#FF7357",
    headline: "Turn listings into digital experiences buyers remember.",
    challenge:
      "Static brochures and slow enquiry follow-ups lose serious property prospects before a site visit even happens.",
    solutions: [
      "Property showcase websites",
      "Villa & project video reels",
      "3D walkthroughs & visualisation",
      "WhatsApp lead capture pipelines",
    ],
    outcomeFocus: "Qualified site-visit enquiries & stronger project presentation",
  },
  {
    id: "healthcare",
    name: "Healthcare",
    href: "/industries/healthcare",
    accent: "#5265F5",
    headline: "Clear, ethical digital trust for patients and families.",
    challenge:
      "Patients search online first and need accurate service clarity, easy navigation, and respectful communication.",
    solutions: [
      "Hospital & clinic websites",
      "Clear department & service pages",
      "Ethical awareness content",
      "Appointment enquiry workflows",
    ],
    outcomeFocus: "Accessible information & smoother enquiry coordination",
  },
  {
    id: "hospitality",
    name: "Hospitality",
    href: "/industries/hospitality",
    accent: "#C7F36B",
    headline: "Atmosphere people can taste before they step inside.",
    challenge:
      "Cafés, restaurants, and venues compete for local attention every hour — ordinary feeds blur together fast.",
    solutions: [
      "Menu-first café & restaurant sites",
      "Food & ambience reels",
      "Instagram content calendars",
      "Local search & booking prompts",
    ],
    outcomeFocus: "Consistent local brand presence & direct table/event enquiries",
  },
  {
    id: "education",
    name: "Education",
    href: "/industries/education",
    accent: "#E9B8D0",
    headline: "Structured admission journeys parents and students trust.",
    challenge:
      "Scattered information and unclear admission forms cause prospective students to drop off during peak cycles.",
    solutions: [
      "Institution & programme websites",
      "Focused admission landing pages",
      "Search visibility & local SEO",
      "Organised enquiry follow-ups",
    ],
    outcomeFocus: "Higher clarity across programmes & organised admission tracking",
  },
  {
    id: "ecommerce",
    name: "E-commerce",
    href: "/industries/ecommerce",
    accent: "#FF7357",
    headline: "Storefronts and creative built to move products.",
    challenge:
      "Great products stall when store UX feels sluggish or ad creative fails to demonstrate value quickly.",
    solutions: [
      "Conversion-focused online stores",
      "Product videos & demonstrations",
      "Creator-style UGC assets",
      "Paid social landing funnels",
    ],
    outcomeFocus: "Friction-free product discovery & cohesive creative testing",
  },
  {
    id: "automotive",
    name: "Automotive",
    href: "/industries/automotive",
    accent: "#5265F5",
    headline: "High-impact motion and sleek digital showrooms.",
    challenge:
      "Showrooms and mobility brands need visual energy online that matches the craftsmanship on the floor.",
    solutions: [
      "Vehicle promotional edits",
      "Automotive showcase websites",
      "Product visualisation concepts",
      "Test-drive enquiry systems",
    ],
    outcomeFocus: "Memorable digital presentation & streamlined buyer enquiries",
  },
];

export interface ProcessStage {
  number: string;
  title: string;
  description: string;
  accent: string;
}

export const PROCESS_STAGES: ProcessStage[] = [
  {
    number: "01",
    title: "Discover",
    description:
      "Understand the business, audience, positioning gaps, and the real commercial challenge worth solving.",
    accent: "#FF7357",
  },
  {
    number: "02",
    title: "Strategise",
    description:
      "Align brand messaging, creative direction, technical architecture, and acquisition channels into one clear plan.",
    accent: "#5265F5",
  },
  {
    number: "03",
    title: "Create",
    description:
      "Design the interface, engineer the platform, produce visual assets, and wire enquiry workflows purposefully.",
    accent: "#C7F36B",
  },
  {
    number: "04",
    title: "Launch",
    description:
      "Deploy across devices with speed checks, technical SEO foundations, analytics readiness, and QA testing.",
    accent: "#E9B8D0",
  },
  {
    number: "05",
    title: "Optimise",
    description:
      "Review real user behaviour, refine messaging and creative performance, and evolve the system over time.",
    accent: "#FF7357",
  },
];
