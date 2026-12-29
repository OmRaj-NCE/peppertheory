import { SCROLL_STORY_POSTER, VIDEO_ASSETS } from "@/lib/assets";

export type ServiceVisualTheme =
  | "web-editorial"
  | "seo-dark"
  | "social-reels"
  | "video-cinema"
  | "ugc-punch"
  | "spatial-3d"
  | "perf-contrast"
  | "crm-systems";

export interface ServiceDeliverable {
  title: string;
  detail: string;
}

export interface ServiceData {
  slug: string;
  number: string;
  name: string;
  division: string;
  theme: ServiceVisualTheme;
  accentHex: string;
  metaTitle: string;
  metaDescription: string;
  heroHeadline: string;
  heroAccent: string;
  heroSubcopy: string;
  problemTitle: string;
  problemBody: string;
  problemPoints: string[];
  deliverables: ServiceDeliverable[];
  benefits: string[];
  processSteps: Array<{ step: string; detail: string }>;
  noteBanner?: { title: string; body: string };
  media?: {
    type: "image" | "video" | "sculpture";
    src?: string;
    poster?: string;
    aspect?: "16/9" | "9/16";
    caption: string;
  };
  secondaryVideo?: {
    src: string;
    title: string;
    caption: string;
    aspect: "9/16" | "16/9";
  };
  relatedIndustries: Array<{ label: string; href: string }>;
  relatedServices: Array<{ label: string; href: string }>;
}

export const SERVICES: ServiceData[] = [
  {
    slug: "web-development",
    number: "01",
    name: "Web Development",
    division: "Digital Experiences",
    theme: "web-editorial",
    accentHex: "#5265F5",
    metaTitle: "Website Development Company in Patna",
    metaDescription:
      "Custom business websites, landing pages, e-commerce stores, and high-speed web applications designed for clarity, mobile UX, and conversion.",
    heroHeadline: "Websites built to earn attention and",
    heroAccent: "convert it.",
    heroSubcopy:
      "Your website is often the first real conversation a customer has with your business. We engineer fast, responsive, search-ready web experiences that look unmistakable and guide visitors straight to action.",
    problemTitle: "Why pretty templates still lose enquiries",
    problemBody:
      "A website can look passable on a designer's laptop and still fail real buyers on mobile. Slow load times, vague headlines, cluttered navigation, and buried contact buttons quietly turn potential customers back to Google.",
    problemPoints: [
      "Slow mobile pages that frustrate visitors before your value appears",
      "Generic layouts that make credible businesses look interchangeable",
      "Confusing page hierarchy with no clear next step or enquiry path",
      "Missing technical SEO structure, schema, and clean semantic HTML",
    ],
    deliverables: [
      {
        title: "Business Websites",
        detail:
          "Structured multi-page websites tailored around your brand positioning, services, and buyer questions.",
      },
      {
        title: "Focused Landing Pages",
        detail:
          "Dedicated campaign and product pages engineered around a single clear message and enquiry flow.",
      },
      {
        title: "E-commerce Storefronts",
        detail:
          "Mobile-first online stores with intuitive category browsing, product clarity, and smooth checkout UX.",
      },
      {
        title: "Custom Web Applications",
        detail:
          "Interactive portals, booking flows, and tailored front-end interfaces built with modern Next.js & TypeScript.",
      },
      {
        title: "Responsive Design & Performance",
        detail:
          "Separately tuned desktop, tablet, and mobile layouts with lean assets, image optimisation, and layout stability.",
      },
      {
        title: "Technical SEO Foundations",
        detail:
          "Clean URLs, heading hierarchy, metadata, Open Graph tags, sitemap, robots.txt, and fast Core Web Vitals habits.",
      },
    ],
    benefits: [
      "Credible first impression across desktop, tablet, and phone",
      "Clearer user journeys that reduce enquiry friction",
      "Search-friendly structure ready for ongoing SEO growth",
      "Maintainable codebase you can expand without starting over",
    ],
    processSteps: [
      {
        step: "01 Architecture",
        detail: "Map pages, audience goals, messaging hierarchy, and enquiry pathways.",
      },
      {
        step: "02 Design Direction",
        detail: "Craft typography, colour cadence, layout rhythm, and responsive screens.",
      },
      {
        step: "03 Engineering",
        detail: "Build cleanly with Next.js, TypeScript, accessibility checks, and purposeful motion.",
      },
      {
        step: "04 Launch & QA",
        detail: "Test speed, mobile behaviour, forms, metadata, and indexing readiness.",
      },
    ],
    media: {
      type: "image",
      src: SCROLL_STORY_POSTER,
      aspect: "16/9",
      caption: "Connected web engineering, interface craft, and search-ready structure.",
    },
    relatedIndustries: [
      { label: "Real Estate", href: "/industries/real-estate" },
      { label: "Hospitality", href: "/industries/hospitality" },
      { label: "E-commerce", href: "/industries/ecommerce" },
      { label: "Healthcare", href: "/industries/healthcare" },
    ],
    relatedServices: [
      { label: "SEO & Google Growth", href: "/services/seo-growth" },
      { label: "3D Visualisation", href: "/services/3d-visualization" },
      { label: "CRM & Automation", href: "/services/crm-automation" },
    ],
  },
  {
    slug: "seo-growth",
    number: "02",
    name: "SEO & Google Growth",
    division: "Growth & Marketing",
    theme: "seo-dark",
    accentHex: "#C7F36B",
    metaTitle: "SEO Agency in Patna & Local Search Growth",
    metaDescription:
      "Technical SEO, on-page optimisation, keyword research, local SEO, and Google Business Profile improvements designed for sustainable search visibility.",
    heroHeadline: "Show up when buyers are actively",
    heroAccent: "searching.",
    heroSubcopy:
      "Social feeds interrupt people while they scroll. Search captures people who already want what you offer. We build practical technical, on-page, and local SEO foundations that make your business easier to discover on Google.",
    problemTitle: "Why invisible websites rely purely on word of mouth",
    problemBody:
      "When customers search for a service in their city, search engines favour fast, well-structured, relevant sites with consistent local signals. Without solid SEO foundations, even great businesses miss high-intent local demand.",
    problemPoints: [
      "Pages targeting no clear search intent or missing descriptive titles",
      "Thin local presence and incomplete Google Business Profiles",
      "Technical friction like slow loading, broken links, or poor mobile UX",
      "Confusing site architecture that hides important service pages",
    ],
    deliverables: [
      {
        title: "Technical SEO Audits & Fixes",
        detail:
          "Crawlability, indexing hygiene, canonical tags, sitemap structure, mobile usability, and page-speed fundamentals.",
      },
      {
        title: "Keyword & Intent Research",
        detail:
          "Mapping how real customers phrase problems, services, and local queries across India and regional markets.",
      },
      {
        title: "On-Page Optimisation",
        detail:
          "Thoughtful page titles, meta descriptions, semantic headings, internal linking, and helpful service copy.",
      },
      {
        title: "Local SEO & Google Business Profile",
        detail:
          "Accurate categories, service listings, local landing structure, and consistency across key business details.",
      },
      {
        title: "Content Structure & Planning",
        detail:
          "Editorial topics and FAQ-oriented pages built to answer real buyer questions rather than stuffing keywords.",
      },
      {
        title: "Performance Monitoring",
        detail:
          "Ongoing tracking of impressions, search queries, technical health, and landing-page engagement.",
      },
    ],
    benefits: [
      "Stronger discovery among people actively researching your service",
      "Better alignment between website structure and customer language",
      "Clearer local search presence across Patna and wider Indian markets",
      "Compounding digital asset value compared to ads alone",
    ],
    processSteps: [
      {
        step: "01 Baseline Audit",
        detail: "Review technical health, indexing, current queries, and local visibility.",
      },
      {
        step: "02 Search Map",
        detail: "Group priority service and location topics without keyword stuffing.",
      },
      {
        step: "03 Optimisation",
        detail: "Strengthen page copy, internal links, metadata, and Google Business signals.",
      },
      {
        step: "04 Review & Iterate",
        detail: "Track search visibility patterns and refine pages based on real query data.",
      },
    ],
    noteBanner: {
      title: "Honest Search Expectations",
      body: "No ethical agency controls Google's algorithm. Pepper Theory never guarantees first-page rankings, exact positions, or fixed timelines — we focus on disciplined technical foundations, useful content, and transparent reporting.",
    },
    relatedIndustries: [
      { label: "Healthcare", href: "/industries/healthcare" },
      { label: "Education", href: "/industries/education" },
      { label: "Real Estate", href: "/industries/real-estate" },
      { label: "Hospitality", href: "/industries/hospitality" },
    ],
    relatedServices: [
      { label: "Web Development", href: "/services/web-development" },
      { label: "Performance Marketing", href: "/services/performance-marketing" },
      { label: "CRM & Automation", href: "/services/crm-automation" },
    ],
  },
  {
    slug: "social-media-management",
    number: "03",
    name: "Social Media Management",
    division: "Content & Production",
    theme: "social-reels",
    accentHex: "#FF7357",
    metaTitle: "Social Media Management & Instagram Strategy",
    metaDescription:
      "Strategic Instagram management, content calendars, reels, carousels, captions, and consistent brand storytelling built for lasting presence.",
    heroHeadline: "Consistency is easy. Making people",
    heroAccent: "remember you",
    heroSubcopy:
      "Posting every day without a point of view only adds to the noise. We treat social media as an ongoing brand channel — combining clear strategy, distinctive design, reels, captions, and disciplined calendars.",
    problemTitle: "Posting regularly vs. building a recognisable brand",
    problemBody:
      "Random festival graphics and disconnected trending audios create activity without identity. A strong social presence helps audiences understand who you are, why you are different, and how to reach you within seconds.",
    problemPoints: [
      "Inconsistent visual identity that makes your grid feel disjointed",
      "Content made just to fill a calendar rather than answer buyer curiosity",
      "Weak hooks, unfocused captions, and missing enquiry pathways",
      "No repeatable planning workflow separating strategy from last-minute uploads",
    ],
    deliverables: [
      {
        title: "Instagram & Channel Strategy",
        detail:
          "Clear content pillars, tone of voice, profile bio optimisation, highlights layout, and audience positioning.",
      },
      {
        title: "Monthly Content Calendars",
        detail:
          "Planned mix of educational, brand-building, behind-the-scenes, and offer-led posts.",
      },
      {
        title: "Reels & Short-Form Concepts",
        detail:
          "Scroll-stopping hooks, pacing notes, and vertical-first edits tailored to mobile viewing habits.",
      },
      {
        title: "Carousels & Brand Graphics",
        detail:
          "Cohesive typography, colour discipline, and editorial slides people actually save and share.",
      },
      {
        title: "Captions & Community Engagement",
        detail:
          "Clear, human copywriting, thoughtful comment/DM handling prompts, and consistent publishing.",
      },
      {
        title: "Performance Review",
        detail:
          "Practical reporting on reach, retention patterns, saves, shares, and content themes worth repeating.",
      },
    ],
    benefits: [
      "A cohesive profile that validates your brand when new visitors discover you",
      "Less guesswork through organised calendars and approval workflows",
      "Stronger visual storytelling aligned with your website and sales message",
      "Consistent creative direction instead of reactive trend-chasing",
    ],
    processSteps: [
      {
        step: "01 Channel Audit",
        detail: "Evaluate visual clarity, bio, highlights, content gaps, and audience voice.",
      },
      {
        step: "02 Pillar Planning",
        detail: "Define repeatable formats and a structured monthly calendar.",
      },
      {
        step: "03 Produce & Publish",
        detail: "Design carousels, edit reels, write captions, and schedule consistently.",
      },
      {
        step: "04 Learn & Refine",
        detail: "Double down on formats that hold attention and spark genuine enquiries.",
      },
    ],
    media: {
      type: "video",
      src: VIDEO_ASSETS.cafeGlowupReel.src,
      aspect: "9/16",
      caption: "Sample vertical social-strategy reel (included as-is per Phase 02).",
    },
    relatedIndustries: [
      { label: "Hospitality", href: "/industries/hospitality" },
      { label: "Real Estate", href: "/industries/real-estate" },
      { label: "E-commerce", href: "/industries/ecommerce" },
      { label: "Automotive", href: "/industries/automotive" },
    ],
    relatedServices: [
      { label: "Video Production", href: "/services/video-production" },
      { label: "UGC Content", href: "/services/ugc-content" },
      { label: "Performance Marketing", href: "/services/performance-marketing" },
    ],
  },
  {
    slug: "video-production",
    number: "04",
    name: "Video Production",
    division: "Content & Production",
    theme: "video-cinema",
    accentHex: "#FF7357",
    metaTitle: "Video Production Agency & Reels Editing",
    metaDescription:
      "Promotional videos, brand films, hospitality and property reels, photography, shooting, and crisp short-form editing.",
    heroHeadline: "Visual stories shot, cut, and paced to",
    heroAccent: "hold the screen.",
    heroSubcopy:
      "Video is how audiences feel your space, product, and personality in seconds. From planning and shooting to rhythm-tight editing and vertical delivery, we produce visual assets engineered for real digital attention.",
    problemTitle: "Why flat footage wastes good offers",
    problemBody:
      "Even great properties, restaurants, and products lose perceived value when filmed poorly or edited without momentum. Strong pacing, clean sound, intentional framing, and sharp grading turn everyday moments into memorable brand proof.",
    problemPoints: [
      "Unfocused clips with slow openings that lose viewers in two seconds",
      "Generic edits missing storytelling rhythm, sound design, or brand styling",
      "Wrong aspect ratios and low-contrast text that fail on mobile screens",
      "No reusable footage library across website, ads, and social feeds",
    ],
    deliverables: [
      {
        title: "Promotional Videos & Brand Films",
        detail: "Focused story-driven edits introducing what you do and why people should care.",
      },
      {
        title: "Real Estate & Property Videos",
        detail: "Smooth architectural framing, walkthrough pacing, and vertical/landscape cutdowns.",
      },
      {
        title: "Restaurant & Hospitality Reels",
        detail: "Texture-rich food, ambience, and vibe-led edits made for social discovery.",
      },
      {
        title: "Product Videos & Photography",
        detail: "Clean showcase angles built for e-commerce pages, ads, and launch posts.",
      },
      {
        title: "Short-Form Editing & Post-Production",
        detail: "Crisp cuts, motion titles, pacing, sound balancing, and platform-ready exports.",
      },
    ],
    benefits: [
      "Stronger perceived brand quality across every digital touchpoint",
      "Multi-purpose video assets usable on reels, websites, and ad campaigns",
      "Mobile-first pacing tailored to modern viewer attention spans",
      "Cohesive creative direction tied to your overall marketing strategy",
    ],
    processSteps: [
      { step: "01 Concept", detail: "Align on story beat, shot list, visual references, and delivery formats." },
      { step: "02 Capture", detail: "Shoot intentionally for lighting, framing, movement, and clean audio." },
      { step: "03 Edit & Grade", detail: "Shape pacing, typography, colour, and sound into final cuts." },
      { step: "04 Deliver", detail: "Export optimised ratios ready for web, Instagram, YouTube, and ads." },
    ],
    media: {
      type: "video",
      src: VIDEO_ASSETS.restaurantEdit.src,
      aspect: "9/16",
      caption: "Hospitality edit sample (9:16 master · click to load).",
    },
    secondaryVideo: {
      src: VIDEO_ASSETS.cafeEdit.src,
      title: "Café Promotional Edit",
      caption: "Vertical café edit sample (click-to-load master).",
      aspect: "9/16",
    },
    relatedIndustries: [
      { label: "Hospitality", href: "/industries/hospitality" },
      { label: "Real Estate", href: "/industries/real-estate" },
      { label: "Automotive", href: "/industries/automotive" },
      { label: "E-commerce", href: "/industries/ecommerce" },
    ],
    relatedServices: [
      { label: "Social Media Management", href: "/services/social-media-management" },
      { label: "UGC Content", href: "/services/ugc-content" },
      { label: "3D Visualisation", href: "/services/3d-visualization" },
    ],
  },
  {
    slug: "ugc-content",
    number: "05",
    name: "UGC Content",
    division: "Content & Production",
    theme: "ugc-punch",
    accentHex: "#E9B8D0",
    metaTitle: "UGC Content Creation & Creator-Style Ad Assets",
    metaDescription:
      "Creator-style short-form videos, product demonstrations, unboxing concepts, lifestyle storytelling, and paid-social creative testing assets.",
    heroHeadline: "Content that feels human, not like a",
    heroAccent: "loud billboard.",
    heroSubcopy:
      "People often scroll straight past polished corporate ads and pause for relatable, direct-to-camera storytelling. We plan and produce creator-style UGC assets built to demonstrate products clearly across organic feeds and paid social.",
    problemTitle: "Why audiences tune out overly scripted ads",
    problemBody:
      "When every ad sounds like a generic commercial, viewers skip automatically. Clear demonstrations, natural hooks, everyday context, and crisp editing let prospective buyers picture using your product or service in real life.",
    problemPoints: [
      "Ad fatigue from running one rigid graphic across every campaign",
      "Products explained with slogans instead of clear visual demonstrations",
      "No structured variation of opening hooks for creative testing",
      "Lack of native vertical storytelling tailored to Instagram and Reels",
    ],
    deliverables: [
      {
        title: "Creator-Style Short Videos",
        detail: "Direct, conversational scripts structured around crisp openings and clear value.",
      },
      {
        title: "Product Demonstrations & Unboxing",
        detail: "Close-up walk-throughs showing texture, features, setup, and real-world use.",
      },
      {
        title: "Lifestyle Context Content",
        detail: "Natural scenarios connecting your product to everyday routines.",
      },
      {
        title: "Genuine Testimonial Frameworks",
        detail: "Guiding real customer stories clearly when authentic customer feedback is provided.",
      },
      {
        title: "Paid-Social Hook Variations",
        detail: "Multiple opening angles and edit rhythms so campaigns can test what resonates.",
      },
    ],
    benefits: [
      "Relatable presentation that blends naturally into mobile social feeds",
      "Clearer product understanding before a customer ever clicks through",
      "Flexible creative variations supporting Meta and social testing",
      "Consistent ethical distinction between genuine customer voices and creative demos",
    ],
    processSteps: [
      { step: "01 Angle Research", detail: "Identify buyer questions, objections, and standout product features." },
      { step: "02 Scripting", detail: "Write natural hooks, visual cues, and honest benefit callouts." },
      { step: "03 Production", detail: "Shoot or coordinate creator collaborations with clear framing briefs." },
      { step: "04 Variation Cuts", detail: "Deliver clean vertical edits with alternate hooks and captions." },
    ],
    noteBanner: {
      title: "Authenticity & AI Transparency",
      body: "Pepper Theory never labels AI-generated or scripted demonstration videos as genuine customer testimonials. Authentic customer stories are only presented as testimonials when verified and genuinely recorded.",
    },
    media: {
      type: "video",
      src: VIDEO_ASSETS.shortEdit.src,
      aspect: "9/16",
      caption: "Short-form vertical edit sample (720×1280 · click to load).",
    },
    relatedIndustries: [
      { label: "E-commerce", href: "/industries/ecommerce" },
      { label: "Hospitality", href: "/industries/hospitality" },
      { label: "Education", href: "/industries/education" },
    ],
    relatedServices: [
      { label: "Video Production", href: "/services/video-production" },
      { label: "Performance Marketing", href: "/services/performance-marketing" },
      { label: "Social Media Management", href: "/services/social-media-management" },
    ],
  },
  {
    slug: "3d-visualization",
    number: "06",
    name: "3D Visualisation",
    division: "Digital Experiences",
    theme: "spatial-3d",
    accentHex: "#5265F5",
    metaTitle: "3D Visualisation, Property Walkthroughs & Interactive Web",
    metaDescription:
      "Architectural walkthroughs, real estate presentation, product visualisation, digital showrooms, and lightweight interactive 3D web elements.",
    heroHeadline: "Help buyers step inside the idea before it's",
    heroAccent: "even built.",
    heroSubcopy:
      "Blueprints and spec sheets rarely spark imagination. Through motion graphics, property visualisation, and selective interactive 3D on the web, we help real estate, product, and brand teams present concepts with clarity and impact.",
    problemTitle: "Why static brochures struggle to convey space and craft",
    problemBody:
      "Whether marketing an upcoming villa or showcasing a flagship product, flat photos leave too much to guesswork. Spatial presentation lets buyers appreciate scale, mood, and detail from anywhere.",
    problemPoints: [
      "Under-construction projects hard to explain with flat floor plans alone",
      "Standard product shots that miss form, lighting, and tactile detail",
      "Heavy 3D web files that crash mobile browsers when engineered carelessly",
      "Disconnected presentation decks that don't flow into enquiry systems",
    ],
    deliverables: [
      {
        title: "Real Estate & Architectural Presentation",
        detail: "Motion-led visual storytelling communicating layout, flow, and ambience.",
      },
      {
        title: "Property Walkthrough Reels",
        detail: "Vertical and widescreen edits structured for WhatsApp sharing, sites, and ads.",
      },
      {
        title: "Product Visualisation Concepts",
        detail: "Clean studio lighting and sculptural framing highlighting design details.",
      },
      {
        title: "Selective Interactive 3D Web",
        detail: "Lightweight WebGL brand objects with automatic mobile and reduced-motion fallbacks.",
      },
      {
        title: "Digital Showrooms",
        detail: "Browser-based showcase experiences paired cleanly with clear enquiry calls to action.",
      },
    ],
    benefits: [
      "Stronger visual clarity for pre-launch and high-consideration offerings",
      "Differentiated digital presentation compared to ordinary brochures",
      "Engineered fallbacks keep mobile loading fast and accessible",
      "Seamless pairing with landing pages, reels, and WhatsApp lead flows",
    ],
    processSteps: [
      { step: "01 Brief & Assets", detail: "Review existing plans, references, dimensions, or supplied footage." },
      { step: "02 Lookdev", detail: "Establish lighting, material tone, camera motion, and brand palette." },
      { step: "03 Build / Render", detail: "Produce polished sequences or lightweight interactive web scenes." },
      { step: "04 Optimise", detail: "Compress delivery and add static/reduced-motion fallbacks across devices." },
    ],
    media: {
      type: "sculpture",
      caption: "Live procedural Three.js brand sculpture running directly in WebGL with SVG fallback.",
    },
    secondaryVideo: {
      src: VIDEO_ASSETS.villaReel.src,
      title: "Villa Property Reel (Master)",
      caption: "233 MB master file — strictly click-to-load (`preload='none'`).",
      aspect: "9/16",
    },
    relatedIndustries: [
      { label: "Real Estate", href: "/industries/real-estate" },
      { label: "Automotive", href: "/industries/automotive" },
      { label: "E-commerce", href: "/industries/ecommerce" },
    ],
    relatedServices: [
      { label: "Web Development", href: "/services/web-development" },
      { label: "Video Production", href: "/services/video-production" },
      { label: "CRM & Automation", href: "/services/crm-automation" },
    ],
  },
  {
    slug: "performance-marketing",
    number: "07",
    name: "Performance Marketing",
    division: "Growth & Marketing",
    theme: "perf-contrast",
    accentHex: "#C7F36B",
    metaTitle: "Performance Marketing — Meta & Google Ads Strategy",
    metaDescription:
      "Structured Meta and Google advertising campaigns combining clear audience targeting, creative development, landing page alignment, and transparent tracking.",
    heroHeadline: "Paid media works best when creative meets",
    heroAccent: "discipline.",
    heroSubcopy:
      "Boosting random posts burns budget fast. We structure Meta and Google advertising around clear campaign objectives, thoughtful creative, focused landing pages, and honest tracking so every rupee is accountable to a real goal.",
    problemTitle: "Why ad spend leaks before a single enquiry arrives",
    problemBody:
      "Weak targeting gets blamed far more often than weak messaging or slow landing pages. Effective paid growth connects three things tightly: who sees the ad, what the creative makes them feel, and how effortless the next step feels.",
    problemPoints: [
      "Sending paid clicks to generic homepages with no clear message match",
      "Running one recycled image until audiences scroll past automatically",
      "Missing conversion tracking, making it impossible to know what worked",
      "Chasing vanity impressions instead of qualified enquiries or store intent",
    ],
    deliverables: [
      {
        title: "Campaign Strategy & Structure",
        detail: "Objective-led Meta and Google setups mapped cleanly to your sales process.",
      },
      {
        title: "Creative Development & Angles",
        detail: "Pairing static graphics, reels, and UGC concepts tailored to distinct buyer motives.",
      },
      {
        title: "Audience & Search Targeting",
        detail: "Thoughtful geographic, interest, and intent targeting aligned to your service area.",
      },
      {
        title: "Landing Page Alignment",
        detail: "Connecting ad promises directly to focused, fast-loading destination pages.",
      },
      {
        title: "Conversion Tracking Setup",
        detail: "Accurate event tracking for enquiries, WhatsApp clicks, calls, and key actions.",
      },
      {
        title: "Transparent Reporting",
        detail: "Plain-English reviews of spend, reach, enquiry quality, and next-step experiments.",
      },
    ],
    benefits: [
      "Tighter alignment between ad creative, landing page, and enquiry capture",
      "Faster structured learning on which messages resonate with your market",
      "Clear visibility into spend versus real enquiry activity",
      "Direct handoff into WhatsApp and CRM follow-up workflows",
    ],
    processSteps: [
      { step: "01 Offer & Funnel", detail: "Clarify goal, geography, budget range, and destination page." },
      { step: "02 Creative & Setup", detail: "Build ad variations, tracking events, and clean campaign architecture." },
      { step: "03 Launch & Monitor", detail: "Observe early delivery, click behaviour, and enquiry relevance." },
      { step: "04 Optimise", detail: "Pause underperformers, refresh creative, and refine landing pathways." },
    ],
    noteBanner: {
      title: "Clear Budget & Results Transparency",
      body: "Advertising spend paid directly to Meta or Google is always separate from Pepper Theory's agency management fees. We never guarantee a specific ROAS, revenue figure, or fixed number of leads.",
    },
    relatedIndustries: [
      { label: "E-commerce", href: "/industries/ecommerce" },
      { label: "Real Estate", href: "/industries/real-estate" },
      { label: "Education", href: "/industries/education" },
      { label: "Hospitality", href: "/industries/hospitality" },
    ],
    relatedServices: [
      { label: "UGC Content", href: "/services/ugc-content" },
      { label: "Web Development", href: "/services/web-development" },
      { label: "CRM & Automation", href: "/services/crm-automation" },
    ],
  },
  {
    slug: "crm-automation",
    number: "08",
    name: "CRM & Automation",
    division: "Automation & Systems",
    theme: "crm-systems",
    accentHex: "#5265F5",
    metaTitle: "CRM & WhatsApp Workflow Automation",
    metaDescription:
      "Lead capture, WhatsApp integrations, organised CRM pipelines, follow-up automation, appointment flows, and instant enquiry notifications.",
    heroHeadline: "Great marketing fails when enquiries sit",
    heroAccent: "unanswered.",
    heroSubcopy:
      "Generating interest is only half the job. We connect website forms, WhatsApp, CRM pipelines, notifications, and practical follow-up workflows so opportunities stay organised and your team responds while intent is fresh.",
    problemTitle: "Where growing businesses quietly lose warm leads",
    problemBody:
      "Enquiries buried across DMs, scattered spreadsheets, and missed callbacks waste hard-earned marketing spend. Simple, reliable automation creates clarity without forcing teams to wrestle bloated software.",
    problemPoints: [
      "Website enquiries arriving with no instant alert to the right person",
      "Zero central record of who enquired, when they asked, or what happens next",
      "Slow manual follow-ups causing interested buyers to contact competitors",
      "Repeated copy-paste admin work slowing small teams down",
    ],
    deliverables: [
      {
        title: "Lead Capture & Form Routing",
        detail: "Structured website and campaign forms that validate cleanly and log every enquiry reliably.",
      },
      {
        title: "WhatsApp Enquiry Integrations",
        detail: "Context-rich WhatsApp handoffs and pre-filled enquiry pathways matching how Indian buyers communicate.",
      },
      {
        title: "CRM Pipeline Setup",
        detail: "Clear stage tracking from new enquiry to conversation, proposal, booked visit, and outcome.",
      },
      {
        title: "Follow-Up & Notification Flows",
        detail: "Instant internal alerts and practical reminders so no promising lead goes cold.",
      },
      {
        title: "Appointment Booking Flows",
        detail: "Frictionless consultation or site-visit enquiry scheduling connected to your team workflow.",
      },
      {
        title: "Practical Reporting",
        detail: "Simple views of enquiry volume, source channels, and response habits.",
      },
    ],
    benefits: [
      "Faster response times while prospective buyers are still actively deciding",
      "One organised home for enquiries from website, ads, and WhatsApp",
      "Less manual busywork for lean sales and founder-led teams",
      "Better feedback loop showing which marketing channels drive real conversations",
    ],
    processSteps: [
      { step: "01 Workflow Audit", detail: "Trace how enquiries currently arrive, get assigned, and get followed up." },
      { step: "02 System Map", detail: "Design lean stages, notifications, and tools suited to your team size." },
      { step: "03 Integration", detail: "Connect forms, WhatsApp handoffs, CRM fields, and email alerts cleanly." },
      { step: "04 Test & Handoff", detail: "Verify end-to-end submissions and document simple daily team usage." },
    ],
    media: {
      type: "image",
      src: SCROLL_STORY_POSTER,
      aspect: "16/9",
      caption: "Connected websites, enquiry routing, and workflow automation built around real operations.",
    },
    relatedIndustries: [
      { label: "Real Estate", href: "/industries/real-estate" },
      { label: "Education", href: "/industries/education" },
      { label: "Healthcare", href: "/industries/healthcare" },
      { label: "Automotive", href: "/industries/automotive" },
    ],
    relatedServices: [
      { label: "Web Development", href: "/services/web-development" },
      { label: "Performance Marketing", href: "/services/performance-marketing" },
      { label: "SEO & Google Growth", href: "/services/seo-growth" },
    ],
  },
];

export function getServiceBySlug(slug: string): ServiceData | undefined {
  return SERVICES.find((s) => s.slug === slug);
}
