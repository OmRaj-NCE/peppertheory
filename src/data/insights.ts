export interface InsightArticle {
  slug: string;
  category: string;
  accentHex: string;
  title: string;
  excerpt: string;
  readTime: string;
  intro: string;
  sections: Array<{ heading: string; body: string[] }>;
  keyTakeaways: string[];
  relatedServiceHref: string;
  relatedServiceLabel: string;
}

/**
 * 10 original, practical, zero-fake-statistic editorial articles
 * aligned with Pepper Theory's core disciplines.
 */
export const INSIGHTS: InsightArticle[] = [
  {
    slug: "why-businesses-need-a-strong-website",
    category: "Web Strategy",
    accentHex: "#5265F5",
    title: "Why a Social Profile Is Not Enough: The Case for a Strong Website",
    excerpt:
      "Social media rents attention on someone else's rules. A well-structured website gives your business a credible home built to explain, differentiate, and convert.",
    readTime: "4 min read",
    intro:
      "Many growing businesses assume an active Instagram page replaces a website. In practice, buyers still search Google, share links on WhatsApp, and judge credibility within seconds of opening a brand's own domain.",
    sections: [
      {
        heading: "You Own the Structure and the Story",
        body: [
          "Social feeds bury your best explanations beneath newer posts and algorithm changes. A website lets visitors immediately understand what you offer, who you help, and what separates you from generic options.",
          "Instead of answering the same basic questions over DMs every week, clear service pages do that educating around the clock.",
        ],
      },
      {
        heading: "Trust Happens in the Details",
        body: [
          "Mobile readability, clear typography, fast loading, and straightforward contact paths quietly signal professionalism. Even strong referrals hesitate when a link looks broken or outdated on their phone.",
        ],
      },
    ],
    keyTakeaways: [
      "Treat social media as discovery and your website as clarity.",
      "Design mobile-first — most local visitors arrive from a phone.",
      "Pair every key page with one unmistakable enquiry action.",
    ],
    relatedServiceHref: "/services/web-development",
    relatedServiceLabel: "Web Development",
  },
  {
    slug: "local-seo-for-indian-businesses",
    category: "SEO & Search",
    accentHex: "#C7F36B",
    title: "Local SEO Fundamentals for Growing Businesses in India",
    excerpt:
      "A plain-English guide to Google Business Profiles, city-relevant pages, technical hygiene, and helping nearby customers discover you naturally.",
    readTime: "5 min read",
    intro:
      "When customers search for a service near them — whether in Patna or any major Indian city — they rarely scroll far. Local SEO helps search engines clearly understand what you do, where you operate, and why your business is relevant.",
    sections: [
      {
        heading: "Start with Google Business Profile Hygiene",
        body: [
          "Accurate categories, complete service descriptions, honest photos, updated hours, and consistent phone numbers give local buyers immediate confidence.",
        ],
      },
      {
        heading: "Build Helpful, Honest Service Pages",
        body: [
          "Avoid cramming city names awkwardly into every sentence. Write clean pages explaining each service genuinely, structure headings logically, and link related pages together.",
          "Remember that search rankings fluctuate and cannot be guaranteed — sustainable visibility comes from patience, accuracy, and usefulness.",
        ],
      },
    ],
    keyTakeaways: [
      "Keep business name, location, and WhatsApp/phone details consistent.",
      "Focus each page on one clear customer intent.",
      "Skip keyword stuffing and focus on clear, helpful answers.",
    ],
    relatedServiceHref: "/services/seo-growth",
    relatedServiceLabel: "SEO & Google Growth",
  },
  {
    slug: "instagram-content-strategy",
    category: "Social Media",
    accentHex: "#FF7357",
    title: "Posting Daily vs. Building a Recognisable Instagram Brand",
    excerpt:
      "Frequency without direction creates noise. Here is how content pillars, cohesive design, and clear hooks make social media feel intentional.",
    readTime: "4 min read",
    intro:
      "Many brands feel pressured to upload something every day, resulting in rushed graphics and forgettable captions. Consistency matters — but recognisable direction matters far more.",
    sections: [
      {
        heading: "Work from Three to Four Clear Pillars",
        body: [
          "Organise your calendar around repeatable themes: proof of work or craft, helpful buyer education, behind-the-scenes personality, and clear invitations to enquire.",
        ],
      },
      {
        heading: "Make Your Profile Immediately Readable",
        body: [
          "When someone taps your handle from a Reel, your bio, highlights, and top posts should instantly explain who you are, where you work, and how to reach you.",
        ],
      },
    ],
    keyTakeaways: [
      "Plan monthly calendars instead of posting reactively at the last minute.",
      "Keep typography and colour disciplined so your grid feels cohesive.",
      "Measure saves, shares, and genuine enquiries — not just likes.",
    ],
    relatedServiceHref: "/services/social-media-management",
    relatedServiceLabel: "Social Media Management",
  },
  {
    slug: "real-estate-digital-marketing",
    category: "Real Estate",
    accentHex: "#FF7357",
    title: "How Real Estate Brands Can Move Beyond Static Brochures",
    excerpt:
      "Combining project websites, atmospheric reels, spatial walkthroughs, and rapid WhatsApp follow-ups creates a smoother buyer journey.",
    readTime: "5 min read",
    intro:
      "Property buyers are cautious, visual, and busy. Sending a 20 MB PDF brochure rarely inspires excitement or helps families picture how a space actually feels.",
    sections: [
      {
        heading: "Show Scale and Mood Early",
        body: [
          "Short vertical walkthrough reels and crisp 3D presentation concepts let prospects qualify themselves before ever booking a site visit.",
        ],
      },
      {
        heading: "Respond While Interest Is Warm",
        body: [
          "Every campaign should feed directly into an organised WhatsApp and CRM handoff so no serious enquiry sits unanswered overnight.",
        ],
      },
    ],
    keyTakeaways: [
      "Replace heavy PDFs with fast, mobile-friendly project web pages.",
      "Use video and walkthroughs to convey flow and ambience.",
      "Connect ads directly to organised WhatsApp follow-up tracking.",
    ],
    relatedServiceHref: "/industries/real-estate",
    relatedServiceLabel: "Real Estate Solutions",
  },
  {
    slug: "restaurant-and-cafe-marketing",
    category: "Hospitality",
    accentHex: "#C7F36B",
    title: "Restaurant & Café Marketing: Turning Scrolls Into Table Visits",
    excerpt:
      "Visual appetite, mobile-readable menus, consistent reels, and frictionless location details form the modern hospitality playbook.",
    readTime: "4 min read",
    intro:
      "Guests decide where to eat with their eyes first. Long before someone enters your café or restaurant, they've glanced at your reels, Google profile, and menu on their phone.",
    sections: [
      {
        heading: "Respect the Hungry Mobile Visitor",
        body: [
          "Make your menu easy to scan without pinch-zooming, keep opening hours accurate, and put directions and booking enquiries one tap away.",
        ],
      },
      {
        heading: "Capture Atmosphere, Not Just Plates",
        body: [
          "Sound, steam, warm lighting, and the energy of the room make people remember a place and tag their friends to plan a visit.",
        ],
      },
    ],
    keyTakeaways: [
      "Invest in vertical lighting, pacing, and crisp ambience clips.",
      "Organise Instagram highlights around Menu, Location, Hours, and Offers.",
      "Keep Google Business details and photos current.",
    ],
    relatedServiceHref: "/industries/hospitality",
    relatedServiceLabel: "Hospitality Solutions",
  },
  {
    slug: "ugc-content-explained",
    category: "UGC & Creative",
    accentHex: "#E9B8D0",
    title: "Why Creator-Style UGC Earns Attention in Crowded Feeds",
    excerpt:
      "Understanding how honest demonstrations, natural hooks, and transparent storytelling outperform stiff corporate graphics.",
    readTime: "4 min read",
    intro:
      "Viewers spot traditional banner ads instantaneously. Creator-style User-Generated Content (UGC) works because it speaks naturally, shows the product in real context, and gets straight to the point.",
    sections: [
      {
        heading: "Clarity Over Over-Production",
        body: [
          "Good UGC doesn't need cinema cranes — it needs a sharp opening hook, clear natural lighting, honest demonstrations, and tight editing.",
        ],
      },
      {
        heading: "Keep Transparency Non-Negotiable",
        body: [
          "Never present scripted demonstrations or AI-generated videos as genuine customer testimonials. Reserve testimonial labels strictly for verified, authentic customer voices.",
        ],
      },
    ],
    keyTakeaways: [
      "Test multiple opening hooks against the same core product story.",
      "Show features in action rather than listing buzzwords.",
      "Always separate authentic reviews from scripted brand demos.",
    ],
    relatedServiceHref: "/services/ugc-content",
    relatedServiceLabel: "UGC Content",
  },
  {
    slug: "website-performance-matters",
    category: "Engineering",
    accentHex: "#5265F5",
    title: "Website Speed & Motion: Making High-End Sites Still Feel Instant",
    excerpt:
      "Heavy videos and careless animations ruin great design. Practical principles for keeping expressive creative websites fast on mobile.",
    readTime: "5 min read",
    intro:
      "A creative studio site should feel memorable and alive — without forcing visitors on Indian mobile networks to stare at a loading spinner.",
    sections: [
      {
        heading: "Respect Bandwidth on Media-Heavy Pages",
        body: [
          "Large video masters should never autoplay in the background below the fold. Use `preload='none'`, click-to-load players, crisp poster frames, and compressed web encodes.",
        ],
      },
      {
        heading: "Animate GPU Properties and Offer Fallbacks",
        body: [
          "Stick to transforms and opacity, cap WebGL DPR, pause off-screen 3D scenes, simplify complex effects on mobile, and always honour `prefers-reduced-motion`.",
        ],
      },
    ],
    keyTakeaways: [
      "Never force giant master videos to load on initial page paint.",
      "Load heavy canvas frames progressively in batches.",
      "Always provide accessible reduced-motion fallbacks.",
    ],
    relatedServiceHref: "/services/web-development",
    relatedServiceLabel: "Web Development",
  },
  {
    slug: "whatsapp-crm-basics",
    category: "Automation",
    accentHex: "#5265F5",
    title: "Organising Enquiries with WhatsApp & Practical CRM Workflows",
    excerpt:
      "Marketing spend is wasted when warm leads sit buried in missed messages. Simple steps to track enquiries cleanly without bloated tools.",
    readTime: "4 min read",
    intro:
      "Across India, WhatsApp is where real business conversations happen. Pairing your website and ads with a simple, organised follow-up pipeline turns scattered pings into clear opportunities.",
    sections: [
      {
        heading: "Start with Pre-Filled Context",
        body: [
          "Instead of a generic 'Hi', pre-fill WhatsApp enquiry links with the service or project page the visitor just viewed so your team replies meaningfully on message one.",
        ],
      },
      {
        heading: "Track Every Stage Simply",
        body: [
          "Even a four-stage pipeline (New Enquiry → Contacted → Proposal/Visit → Closed) eliminates dropped callbacks and reveals which marketing channel brings real conversations.",
        ],
      },
    ],
    keyTakeaways: [
      "Pre-fill service context inside website WhatsApp CTAs.",
      "Route form enquiries with instant team notifications.",
      "Review response times regularly before increasing ad spend.",
    ],
    relatedServiceHref: "/services/crm-automation",
    relatedServiceLabel: "CRM & Automation",
  },
  {
    slug: "digital-brand-identity-guide",
    category: "Brand Identity",
    accentHex: "#FF7357",
    title: "More Than a Logo: Building a Recognisable Digital Brand Identity",
    excerpt:
      "How typography, colour discipline, voice, and motion turn a business into a cohesive presence across web, social, and video.",
    readTime: "4 min read",
    intro:
      "A logo alone cannot carry a brand. Customers experience your identity through headline tone, spacing, colour contrast, photography mood, and how smoothly your website behaves.",
    sections: [
      {
        heading: "Curated Palette Over Rainbow Chaos",
        body: [
          "Anchor designs in two reliable foundation tones and reserve vibrant accents for intentional emphasis. Restraint makes bold colours hit harder.",
        ],
      },
      {
        heading: "Consistency Builds Instant Recall",
        body: [
          "When your website, Instagram carousels, and pitch decks speak in the same typographic voice, people recognise you before even reading the brand name.",
        ],
      },
    ],
    keyTakeaways: [
      "Pair expressive display type with calm, readable body text.",
      "Give bold accent colours specific jobs rather than using them everywhere.",
      "Carry the same personality across web, reels, and direct messaging.",
    ],
    relatedServiceHref: "/about",
    relatedServiceLabel: "About Pepper Theory",
  },
  {
    slug: "video-marketing-short-form",
    category: "Video Production",
    accentHex: "#E9B8D0",
    title: "Short-Form Video Marketing: Earning the First Three Seconds",
    excerpt:
      "Pacing, framing, sound clarity, and story rhythm matter far more than expensive gear when capturing attention on mobile.",
    readTime: "4 min read",
    intro:
      "Short-form video moves fast. Viewers decide almost instantly whether a clip looks purposeful and worth their time or generic enough to flick away.",
    sections: [
      {
        heading: "Open with Motion and Clarity",
        body: [
          "Skip slow logo intros on social reels. Open directly on the strongest visual moment, a sharp question, or a vivid detail of the space or product.",
        ],
      },
      {
        heading: "Edit One Shoot for Multiple Channels",
        body: [
          "Capture vertical and horizontal coverage intentionally so one production day yields reels, website hero snippets, and paid-social hook variations.",
        ],
      },
    ],
    keyTakeaways: [
      "Hook visually inside the very first two seconds.",
      "Design captions cleanly inside safe mobile margins.",
      "Repurpose strong shoots across Instagram, web, and ad tests.",
    ],
    relatedServiceHref: "/services/video-production",
    relatedServiceLabel: "Video Production",
  },
  {
    slug: "how-hospitals-improve-digital-visibility",
    category: "Healthcare",
    accentHex: "#5265F5",
    title: "How Hospitals Can Improve Digital Visibility Ethically",
    excerpt:
      "Clear department architecture, accurate doctor profiles, local SEO hygiene, and calm educational content help families evaluate care with confidence.",
    readTime: "5 min read",
    intro:
      "When families search for a hospital during a stressful moment, they look for accuracy, calm communication, and easy contact details — never loud promotional slogans.",
    sections: [
      {
        heading: "Organise Departments and Timings Clearly",
        body: [
          "Every major department deserves its own clean mobile page listing services offered, verified consultant schedules, and direct reception contact details.",
          "Accurate Google Business Profile listings help local residents confirm location, parking, and OPD timings without calling multiple numbers.",
        ],
      },
      {
        heading: "Lead With Factual Patient Education",
        body: [
          "Short doctor-approved explainers answering everyday questions earn genuine trust over time. Keep marketing enquiry forms strictly limited to general scheduling contact — never collect sensitive medical records.",
        ],
      },
    ],
    keyTakeaways: [
      "Audit hospital timings, department pages, and phone numbers quarterly.",
      "Route all health education content through doctor approval before posting.",
      "Never promise medical outcomes or collect patient health data in marketing forms.",
    ],
    relatedServiceHref: "/industries/hospitals",
    relatedServiceLabel: "Hospital Marketing",
  },
  {
    slug: "how-doctors-build-digital-presence",
    category: "Doctors",
    accentHex: "#E9B8D0",
    title: "How Doctors Can Build a Dignified Professional Digital Presence",
    excerpt:
      "A practical guide to personal profile websites, ethical educational reels, accurate local listings, and calm patient discovery without hype.",
    readTime: "4 min read",
    intro:
      "Patients routinely search a doctor's name before booking a consultation. Having a calm, accurate online presence reassures families before they ever step into the clinic.",
    sections: [
      {
        heading: "Unite Credentials, Specialities, and Clinic Hours",
        body: [
          "A concise personal website clarifies qualifications, areas of focus, clinic addresses, and how reception handles appointment requests — far cleaner than relying on outdated third-party directories alone.",
        ],
      },
      {
        heading: "Batch Short Educational Clips",
        body: [
          "Recording 45–60 minutes once a month from factual question prompts lets specialists stay consistently helpful online without disrupting consultation hours.",
        ],
      },
    ],
    keyTakeaways: [
      "Keep tone reassuring, accurate, and free of exaggerated claims.",
      "Ensure Google Business details match your primary clinic desk.",
      "Always approve every caption for medical accuracy before publishing.",
    ],
    relatedServiceHref: "/industries/doctors",
    relatedServiceLabel: "Doctor Branding",
  },
  {
    slug: "jewellery-brand-content-strategy",
    category: "Jewellery",
    accentHex: "#E9B8D0",
    title: "Jewellery Brand Content Strategy: Restraint Over Discount Noise",
    excerpt:
      "How showrooms and fine jewellery labels use lighting discipline, seasonal launch planning, and refined digital catalogues to protect brand prestige.",
    readTime: "4 min read",
    intro:
      "Fine jewellery is purchased for milestones, heritage, and craft. Loud discount flyers flatten perceived value instantly, while calm editorial storytelling elevates every collection.",
    sections: [
      {
        heading: "Plan Around Real Buying Calendars",
        body: [
          "Bridal seasons, Dhanteras, Diwali, and Akshaya Tritiya reward showrooms that tease collections weeks in advance rather than rushing graphics the night before.",
        ],
      },
      {
        heading: "Pair Macro Detail With Effortless Enquiry",
        body: [
          "Short vertical detail reels paired with clean highlights and direct WhatsApp collection links let families shortlist pieces comfortably before visiting the showroom.",
        ],
      },
    ],
    keyTakeaways: [
      "Protect negative space, lighting consistency, and typography restraint.",
      "Organise seasonal bridal and festive shoots ahead of peak dates.",
      "Make WhatsApp collection enquiries one tap from every highlight.",
    ],
    relatedServiceHref: "/industries/jewellery",
    relatedServiceLabel: "Jewellery Marketing",
  },
  {
    slug: "google-business-profile-optimization-guide",
    category: "Local SEO",
    accentHex: "#C7F36B",
    title: "How to Build a Stronger Google Business Profile for Local Discovery",
    excerpt:
      "Step-by-step fundamentals on categories, NAP accuracy, genuine photography, service descriptions, and thoughtful review replies.",
    readTime: "5 min read",
    intro:
      "For clinics, cafés, showrooms, coaching centres, and local agencies, Google Business Profile is often seen before your website. Accuracy and steady upkeep matter far more than shortcuts.",
    sections: [
      {
        heading: "Get Core Facts Right First",
        body: [
          "Choose the most accurate primary category, write a plain-English description explaining your real offerings, verify opening hours (including holidays), and keep phone numbers identical to your website.",
        ],
      },
      {
        heading: "Add Honest Visuals and Respond Calmly",
        body: [
          "Real exterior, interior, and team photos help visitors recognise your location instantly. Reply professionally to genuine customer feedback — never buy fake reviews or create fake branch listings.",
        ],
      },
    ],
    keyTakeaways: [
      "Match your exact business name, address, and phone across web and Google.",
      "Keep real photos, services, and holiday hours updated regularly.",
      "Avoid spam keywords inside your profile title — focus on clarity and trust.",
    ],
    relatedServiceHref: "/services/local-seo",
    relatedServiceLabel: "Local SEO Services",
  },
];

export function getInsightBySlug(slug: string): InsightArticle | undefined {
  return INSIGHTS.find((a) => a.slug === slug);
}
