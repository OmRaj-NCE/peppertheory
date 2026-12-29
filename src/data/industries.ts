import { VIDEO_ASSETS } from "@/lib/assets";

export interface IndustryData {
  slug: string;
  number: string;
  name: string;
  accentHex: string;
  metaTitle: string;
  metaDescription: string;
  heroHeadline: string;
  heroAccent: string;
  heroSubcopy: string;
  challengeTitle: string;
  challengeBody: string;
  challenges: string[];
  connectedSolutions: Array<{
    title: string;
    detail: string;
    serviceHref: string;
    serviceLabel: string;
  }>;
  journeyFlow: Array<{ stage: string; action: string }>;
  noteBanner?: { title: string; body: string };
  videoSample?: {
    src: string;
    title: string;
    caption: string;
    aspect: "9/16" | "16/9";
  };
  secondaryVideoSample?: {
    src: string;
    title: string;
    caption: string;
    aspect: "9/16" | "16/9";
  };
}

export const INDUSTRIES: IndustryData[] = [
  {
    slug: "real-estate",
    number: "01",
    name: "Real Estate",
    accentHex: "#FF7357",
    metaTitle: "Real Estate Digital Marketing & Property Websites",
    metaDescription:
      "Property showcase websites, villa reels, 3D walkthroughs, lead campaigns, social media, and WhatsApp enquiry systems for real estate brands.",
    heroHeadline: "Help buyers picture living there before they",
    heroAccent: "book a visit.",
    heroSubcopy:
      "Property decisions are high-trust and deeply visual. We connect project websites, cinematic reels, 3D walkthrough concepts, focused campaigns, and instant WhatsApp enquiry workflows into one cohesive growth system.",
    challengeTitle: "Why static brochures stall high-consideration sales",
    challengeBody:
      "Modern property buyers research silently on their phones long before calling an office. If a project looks flat online or enquiries wait hours for a reply, interest evaporates quickly.",
    challenges: [
      "Floor plans and PDFs that fail to communicate light, scale, and ambience on mobile",
      "Generic listing pages that blend every residential or commercial project together",
      "Delayed callbacks after paid social or website enquiries arrive",
      "Scattered follow-ups across personal phones and spreadsheets",
    ],
    connectedSolutions: [
      {
        title: "Property Showcase Websites",
        detail: "Fast project microsites highlighting location clarity, amenities, galleries, and instant enquiry prompts.",
        serviceHref: "/services/web-development",
        serviceLabel: "Web Development",
      },
      {
        title: "Villa & Property Video Reels",
        detail: "Atmospheric vertical edits designed for Instagram discovery, WhatsApp forwarding, and ad hooks.",
        serviceHref: "/services/video-production",
        serviceLabel: "Video Production",
      },
      {
        title: "3D Walkthroughs & Visualisation",
        detail: "Spatial presentation helping buyers experience spaces before construction completes.",
        serviceHref: "/services/3d-visualization",
        serviceLabel: "3D Visualisation",
      },
      {
        title: "Lead Campaigns & WhatsApp CRM",
        detail: "Targeted enquiry campaigns wired straight into organised WhatsApp and CRM follow-up stages.",
        serviceHref: "/services/crm-automation",
        serviceLabel: "CRM & Automation",
      },
    ],
    journeyFlow: [
      { stage: "01 Discover", action: "Buyer sees a sharp property reel or finds the project on Google." },
      { stage: "02 Explore", action: "Clicks into a mobile-first site or walkthrough experience." },
      { stage: "03 Enquire", action: "Sends a context-filled WhatsApp or callback request." },
      { stage: "04 Coordinate", action: "Team receives instant notification and tracks site-visit follow-up." },
    ],
    videoSample: {
      src: VIDEO_ASSETS.villaReel.src,
      title: "Villa Property Reel (Master)",
      caption: "Supplied 9:16 property master (233 MB — click-to-load only).",
      aspect: "9/16",
    },
  },
  {
    slug: "healthcare",
    number: "02",
    name: "Healthcare",
    accentHex: "#5265F5",
    metaTitle: "Healthcare Websites & Ethical Digital Communication",
    metaDescription:
      "Clear hospital and clinic websites, service information pages, ethical awareness content, and appointment enquiry workflows.",
    heroHeadline: "Digital clarity patients and families can",
    heroAccent: "trust.",
    heroSubcopy:
      "When someone searches for care, they want calm accuracy — not loud hype. We build accessible healthcare websites, clear service pages, ethical social communication, and organised appointment enquiry flows.",
    challengeTitle: "Why clarity and ethics matter more than clever gimmicks",
    challengeBody:
      "Families searching for specialists or diagnostics often feel anxious and rushed. Outdated websites, missing department information, or overly promotional messaging quickly erode confidence.",
    challenges: [
      "Cluttered pages making departments, timings, and doctors hard to locate on mobile",
      "Thin local search presence for accurate service and location queries",
      "Promotional language that undermines professional medical credibility",
      "Unstructured appointment enquiry handling across busy front desks",
    ],
    connectedSolutions: [
      {
        title: "Hospital & Clinic Websites",
        detail: "Calm, fast-loading websites structured around departments, specialists, timings, and accessibility.",
        serviceHref: "/services/web-development",
        serviceLabel: "Web Development",
      },
      {
        title: "Service Information & Local SEO",
        detail: "Clear, factual service pages and Google Business Profile accuracy for local discovery.",
        serviceHref: "/services/seo-growth",
        serviceLabel: "SEO & Google Growth",
      },
      {
        title: "Ethical Healthcare Content",
        detail: "Educational, reassuring social content communicating expertise without exaggerated claims.",
        serviceHref: "/services/social-media-management",
        serviceLabel: "Social Media Management",
      },
      {
        title: "Appointment Enquiry Workflows",
        detail: "Organised front-desk routing for general scheduling enquiries and reminders.",
        serviceHref: "/services/crm-automation",
        serviceLabel: "CRM & Automation",
      },
    ],
    journeyFlow: [
      { stage: "01 Search", action: "Patient searches Google for a department, clinic, or local care info." },
      { stage: "02 Understand", action: "Reads clean, mobile-friendly service details and location info." },
      { stage: "03 Reach Out", action: "Requests general appointment coordination without unnecessary friction." },
      { stage: "04 Confirm", action: "Reception team follows up smoothly via organised notification flow." },
    ],
    noteBanner: {
      title: "Patient Privacy Guardrail",
      body: "Pepper Theory designs healthcare marketing forms strictly for general appointment or contact requests — never collect sensitive patient medical histories, diagnostic reports, or personal health data through ordinary marketing enquiry forms.",
    },
  },
  {
    slug: "hospitality",
    number: "03",
    name: "Hospitality",
    accentHex: "#C7F36B",
    metaTitle: "Restaurant & Café Digital Marketing, Menus & Reels",
    metaDescription:
      "Restaurant and café websites, menu presentation, food & ambience reels, Instagram management, and booking/enquiry experiences.",
    heroHeadline: "Atmosphere guests can almost taste before they",
    heroAccent: "walk in.",
    heroSubcopy:
      "Restaurants, cafés, and event venues win hearts on screens long before a table is booked. We unite menu-first web design, mouth-watering reels, cohesive Instagram grids, and local search visibility.",
    challengeTitle: "Why great food still gets overshadowed online",
    challengeBody:
      "Hospitality is relentlessly visual and fiercely local. Poorly lit reels, hard-to-read PDF menus on phones, and inconsistent posting make memorable venues blend right into the feed.",
    challenges: [
      "Slow PDF menus forcing guests to pinch-and-zoom on small mobile screens",
      "Irregular social posts that don't capture the true mood or energy of the space",
      "Missed local searches for cafés, restaurants, and venues nearby",
      "Slow responses to table, catering, or private-event enquiries",
    ],
    connectedSolutions: [
      {
        title: "Restaurant & Café Websites",
        detail: "Visual, mobile-friendly websites spotlighting menu structure, hours, vibe, and directions.",
        serviceHref: "/services/web-development",
        serviceLabel: "Web Development",
      },
      {
        title: "Food Photography & Video Reels",
        detail: "Warm, rhythmic vertical reels capturing plating, pouring, atmosphere, and energy.",
        serviceHref: "/services/video-production",
        serviceLabel: "Video Production",
      },
      {
        title: "Social Media Content Systems",
        detail: "Planned grids, highlights, stories, and captions keeping the brand recognisable all month.",
        serviceHref: "/services/social-media-management",
        serviceLabel: "Social Media Management",
      },
      {
        title: "Booking & Local Discovery",
        detail: "Google Business accuracy paired with clear WhatsApp booking and event-enquiry pathways.",
        serviceHref: "/services/seo-growth",
        serviceLabel: "SEO & Google Growth",
      },
    ],
    journeyFlow: [
      { stage: "01 Crave", action: "Guest spots a crisp food or café ambience reel in their local feed." },
      { stage: "02 Check", action: "Opens profile highlights or mobile website to scan menu and location." },
      { stage: "03 Visit / Book", action: "Taps directions or sends a quick table/event enquiry on WhatsApp." },
      { stage: "04 Return", action: "Consistent brand storytelling keeps your spot top-of-mind for weekends." },
    ],
    videoSample: {
      src: VIDEO_ASSETS.restaurantEdit.src,
      title: "Restaurant Edit Sample",
      caption: "Supplied 9:16 hospitality master (click-to-load).",
      aspect: "9/16",
    },
    secondaryVideoSample: {
      src: VIDEO_ASSETS.cafeGlowupReel.src,
      title: "Café Glow-Up Reel",
      caption: "Included as-is per Phase 02 (flags EDITOR RAJ watermark for review).",
      aspect: "9/16",
    },
  },
  {
    slug: "education",
    number: "04",
    name: "Education",
    accentHex: "#E9B8D0",
    metaTitle: "Education Websites & Admission Enquiry Systems",
    metaDescription:
      "Institution websites, admission landing pages, search visibility, digital content, and organised enquiry workflows for schools and academies.",
    heroHeadline: "Help students and parents choose with",
    heroAccent: "confidence.",
    heroSubcopy:
      "Admissions involve trust, clarity, and timing. We connect informative institution websites, focused admission landing pages, helpful social storytelling, local SEO, and structured enquiry follow-ups.",
    challengeTitle: "Why cluttered admissions cost institutions good students",
    challengeBody:
      "When parents and students cannot quickly find programme details, schedules, or how to enquire, they move on to the next institution that communicates clearly.",
    challenges: [
      "Hard-to-navigate sites hiding course details, fees context, and admission dates",
      "Generic ads pointing straight to slow, unfocused pages",
      "High-volume admission enquiries getting lost without a central tracker",
      "Low visibility across local search queries during peak admission seasons",
    ],
    connectedSolutions: [
      {
        title: "Institution Websites",
        detail: "Clear architecture organising courses, faculty strengths, campus life, and admissions cleanly.",
        serviceHref: "/services/web-development",
        serviceLabel: "Web Development",
      },
      {
        title: "Admission Landing Pages & Campaigns",
        detail: "Focused enquiry pages paired with structured Meta and Google admission campaigns.",
        serviceHref: "/services/performance-marketing",
        serviceLabel: "Performance Marketing",
      },
      {
        title: "Digital Content & Social Presence",
        detail: "Informative reels and carousels showcasing culture, learning environments, and FAQs.",
        serviceHref: "/services/social-media-management",
        serviceLabel: "Social Media Management",
      },
      {
        title: "Admission Enquiry CRM",
        detail: "Organised pipeline helping counselling teams follow up consistently during peak cycles.",
        serviceHref: "/services/crm-automation",
        serviceLabel: "CRM & Automation",
      },
    ],
    journeyFlow: [
      { stage: "01 Notice", action: "Parent or student discovers programme via search or admission campaign." },
      { stage: "02 Evaluate", action: "Reviews structured curriculum, campus culture, and key FAQs." },
      { stage: "03 Enquire", action: "Submits a simple admission enquiry or reaches out on WhatsApp." },
      { stage: "04 Follow Up", action: "Counselling team tracks every enquiry clearly inside the pipeline." },
    ],
  },
  {
    slug: "ecommerce",
    number: "05",
    name: "E-commerce",
    accentHex: "#FF7357",
    metaTitle: "E-commerce Websites, Product Video & UGC Creative",
    metaDescription:
      "Online storefronts, product videos, creator-style UGC, landing pages, paid social, and conversion-focused e-commerce UX.",
    heroHeadline: "Make products impossible to scroll past — and easy to",
    heroAccent: "buy.",
    heroSubcopy:
      "In online retail, attention and friction decide everything. We bring together high-speed storefronts, product videos, creator-style UGC, focused landing pages, and disciplined paid social creative testing.",
    challengeTitle: "Why traffic alone never fixes a weak storefront",
    challengeBody:
      "Paying to bring visitors to slow product pages, thin imagery, or clunky checkout flows simply speeds up ad spend waste. Great e-commerce connects thumb-stopping creative to effortless buying.",
    challenges: [
      "Sluggish mobile product pages with unclear sizing, benefits, or delivery info",
      "Static white-background product photos that don't show real-world use",
      "Ad creative fatigue with no ongoing UGC or demonstration concepts",
      "Friction between social ad promise and landing-page layout",
    ],
    connectedSolutions: [
      {
        title: "Conversion-Focused Online Stores",
        detail: "Responsive e-commerce experiences built for crisp product storytelling and smooth checkout.",
        serviceHref: "/services/web-development",
        serviceLabel: "Web Development",
      },
      {
        title: "Product Videos & Demonstrations",
        detail: "Short visual assets showing scale, finish, unboxing, and everyday value clearly.",
        serviceHref: "/services/video-production",
        serviceLabel: "Video Production",
      },
      {
        title: "Creator-Style UGC Assets",
        detail: "Relatable vertical storytelling and hook variations supporting paid social testing.",
        serviceHref: "/services/ugc-content",
        serviceLabel: "UGC Content",
      },
      {
        title: "Paid Social & Landing Funnels",
        detail: "Structured Meta campaigns paired with fast product-specific landing pages.",
        serviceHref: "/services/performance-marketing",
        serviceLabel: "Performance Marketing",
      },
    ],
    journeyFlow: [
      { stage: "01 Stop Scroll", action: "Shopper sees a relatable UGC or crisp product demonstration clip." },
      { stage: "02 Understand", action: "Lands on a fast, focused product page answering key questions." },
      { stage: "03 Act", action: "Checks out smoothly on mobile without clutter or confusion." },
      { stage: "04 Refine", action: "Creative learnings guide the next batch of product hooks and cuts." },
    ],
    videoSample: {
      src: VIDEO_ASSETS.shortEdit.src,
      title: "Short-Form Edit Sample",
      caption: "Vertical product/edit sample (click-to-load).",
      aspect: "9/16",
    },
  },
  {
    slug: "automotive",
    number: "06",
    name: "Automotive",
    accentHex: "#5265F5",
    metaTitle: "Automotive Websites, Motion Content & Enquiry Systems",
    metaDescription:
      "Vehicle promotional videos, automotive showcase websites, product visualisation concepts, social content, campaigns, and enquiry flows.",
    heroHeadline: "Digital presence with the energy of the",
    heroAccent: "showroom floor.",
    heroSubcopy:
      "Cars, bikes, and mobility brands sell emotion and engineering detail. We combine high-impact motion edits, sleek showcase websites, visualisation concepts, targeted campaigns, and streamlined test-drive enquiry systems.",
    challengeTitle: "Why generic catalogue sites flatten desirable machines",
    challengeBody:
      "Enthusiasts expect craft, speed, and visual drama. Flat spec tables and slow enquiry callbacks fail to capture the excitement that drives showroom visits and bookings.",
    challenges: [
      "Dated websites making modern showrooms or launches feel ordinary on mobile",
      "Lack of dynamic short-form video highlighting design lines and sound",
      "Disconnected ad leads with delayed test-drive or callback coordination",
      "Low consistency across social content between major launch dates",
    ],
    connectedSolutions: [
      {
        title: "Vehicle Promotional Videos",
        detail: "Crisp cuts, motion energy, and vertical delivery showcasing presence and detail.",
        serviceHref: "/services/video-production",
        serviceLabel: "Video Production",
      },
      {
        title: "Automotive Showcase Websites",
        detail: "High-contrast digital showrooms presenting models, highlights, and enquiry triggers.",
        serviceHref: "/services/web-development",
        serviceLabel: "Web Development",
      },
      {
        title: "Visualisation & 3D Concepts",
        detail: "Interactive and motion-led presentation elevating launch storytelling.",
        serviceHref: "/services/3d-visualization",
        serviceLabel: "3D Visualisation",
      },
      {
        title: "Campaigns & Enquiry Pipelines",
        detail: "Local awareness ads wired into quick test-drive and WhatsApp enquiry tracking.",
        serviceHref: "/services/crm-automation",
        serviceLabel: "CRM & Automation",
      },
    ],
    journeyFlow: [
      { stage: "01 Spark", action: "Buyer spots dynamic launch or showroom reel on Instagram." },
      { stage: "02 Inspect", action: "Explores highlights, specs, and gallery on mobile website." },
      { stage: "03 Enquire", action: "Requests test drive, pricing info, or WhatsApp consultation." },
      { stage: "04 Connect", action: "Sales team receives alert immediately and logs follow-up." },
    ],
  },
];

export function getIndustryBySlug(slug: string): IndustryData | undefined {
  return INDUSTRIES.find((i) => i.slug === slug);
}
