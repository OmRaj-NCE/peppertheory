export type JewelleryContentFormat = "Reel" | "Carousel" | "Static" | "Story";
export type JewelleryAudienceIntent =
  | "Awareness"
  | "Engagement"
  | "Consideration"
  | "Trust"
  | "Conversion";

export type JewelleryProductionType =
  | "Existing footage"
  | "Graphic design"
  | "New product shoot"
  | "Client-supplied info"
  | "Creator collaboration (add-on)";

export interface JewelleryCalendarEntry {
  day: number;
  week: 1 | 2 | 3 | 4;
  format: JewelleryContentFormat;
  badge?: string;
  theme: string;
  objective: string;
  concept: string;
  structure: string[];
  hook: string;
  sampleCaption: string;
  cta: string;
  visualDirection: string;
  audioDirection: string;
  hashtagsAndSeo: string[];
  audienceIntent: JewelleryAudienceIntent;
  productionRequirement: JewelleryProductionType;
  scalingNote: string;
}

export interface JewelleryVideoItem {
  id: string;
  filename: string;
  src: string;
  title: string;
  marketingPurpose: string;
  meta: string;
  description: string;
  ownershipNote: string;
  accent: string;
}

export const JEWELLERY_VIDEO_SHOWCASE: JewelleryVideoItem[] = [
  {
    id: "jwellery-2",
    filename: "Jwellery 2.mp4",
    src: "/assets/videos/Jwellery%202.mp4",
    title: "Monochrome-to-Colour Editorial Grid Reveal",
    marketingPurpose: "Catalogue Reel & Trending Visual Hook",
    meta: "720×1280 · 9:16 · 12.7s · 25 fps · 1.21 MB",
    description:
      "Fast-loading editorial collage transitioning from luxury monochrome into warm jewel tones and a close-up drop-earring portrait — ideal for opening a collection launch or discovery week.",
    ownershipNote:
      "Visual showcase sample only. No brand claim, material purity, price, or campaign metric is implied.",
    accent: "#E9B8D0",
  },
  {
    id: "jwellery-3",
    filename: "Jwellery 3.mp4",
    src: "/assets/videos/Jwellery%203.mp4",
    title: "Showroom Walkthrough & Bridal Styling Sample",
    marketingPurpose: "Showroom Trust & Occasion Styling Reel",
    meta: "720×1280 · 9:16 · 46.1s · 30 fps · 17.72 MB",
    description:
      "Walks from storefront exterior through interior counter display and traditional bridal/festive styling — useful for demonstrating local credibility and store-visit storytelling.",
    ownershipNote:
      "Supplied footage sample displaying showroom signage (Adityam Jewellers / 1 Gram Gold Jewellery) — listed neutrally with no claimed paid engagement or results.",
    accent: "#FF7357",
  },
  {
    id: "jwellery-1",
    filename: "Jwellery 1.mp4",
    src: "/assets/videos/Jwellery%201.mp4",
    title: "Instagram Profile Makeover & Optimisation Concept",
    marketingPurpose: "Profile Audit & Bio SEO Demonstration",
    meta: "1080×1920 · 9:16 · 34.7s · 30 fps · 14.51 MB",
    description:
      "Motion-graphics walkthrough showing how bio copy, highlights, WhatsApp CTA, and profile structure elevate a fashion/retail page — directly illustrating our New Year Instagram Audit bonus.",
    ownershipNote:
      "Uses a fictional demo profile ('bombayfashion') to illustrate profile-optimisation strategy — not a jewellery client case study.",
    accent: "#C7F36B",
  },
  {
    id: "jwellery-5",
    filename: "jwellery 5.mp4",
    src: "/assets/videos/jwellery%205.mp4",
    title: "Editorial Stop-Scroll Product Reveal",
    marketingPurpose: "Luxury Hook & Product Showcase Reel",
    meta: "720×1280 · 9:16 · 8.9s · 0.64 MB",
    description:
      "High-fashion kinetic typography sequence ('STOP → THIS → THIS → ANDD') pairing burgundy leather gloves with rings, cuffs, and drop earrings against a warm neutral backdrop — ultra-lightweight and built for fast retention.",
    ownershipNote:
      "Visual showcase sample only. No brand claim, material purity, price, or campaign metric is implied.",
    accent: "#E9B8D0",
  },
  {
    id: "jwellery-4",
    filename: "Jwellery 4.mp4",
    src: "/assets/videos/Jwellery%204.mp4",
    title: "Humour Hook-to-Showroom Tray Reveal",
    marketingPurpose: "Pattern-Interrupt & Catalogue Reel",
    meta: "720×1280 · 9:16 · 12.0s · 3.09 MB",
    description:
      "Scroll-stopping opener ('Money Can't Buy Happiness' over currency notes) transitioning with 'Really ??' into display trays of rings, earrings, and pendant sets.",
    ownershipNote:
      "Supplied showroom sample displaying a circular 'YJ' wall logo — listed neutrally with no claimed client relationship, purity claim, or performance metric.",
    accent: "#5265F5",
  },
];

export const NEW_YEAR_OFFER = {
  active: true,
  slug: "new-year-audit",
  eyebrow: "New Year Special · Eligible New Jewellery Clients",
  headline: "NEW YEAR. NEW SPARKLE. NEW GROWTH.",
  supportingCopy:
    "Start the year with a stronger jewellery brand, more compelling content and a digital presence designed to make your collection stand out.",
  ctaLabel: "CLAIM YOUR NEW YEAR BONUS",
  validityNote:
    "Configurable seasonal offer for eligible new jewellery clients signing any monthly retainer package. Standard package fees (₹20,000 / ₹30,000 / ₹45,000 per month) remain completely unchanged — this is an added strategic deliverable, not a discount.",
  eligibilityRules: [
    "Available to new jewellery retail, bridal, or designer enquiries confirming onboarding during the active seasonal window.",
    "Not a monetary discount and carries no invented cash valuation.",
    "Includes one complimentary brand audit and one complimentary campaign concept — execution shoots, paid ads, and creator fees remain separate.",
  ],
  bonusDeliverables: [
    {
      title: "Complimentary Jewellery Brand & Instagram Audit",
      items: [
        "Instagram profile optimisation recommendations",
        "Bio & profile-name SEO suggestions",
        "Highlights & visual grid structure review",
        "Content quality & consistency audit",
        "Competitor positioning observations",
        "Three actionable content improvement recommendations",
        "Short personalised brand-growth action plan",
      ],
    },
    {
      title: "Complimentary Jewellery Campaign Creative Concept",
      items: [
        "One original festive, bridal, or New Year campaign concept",
        "One sample creative direction & colour/lighting moodboard",
        "Suggested campaign headline",
        "Recommended primary content angle & hook",
      ],
    },
  ],
} as const;

export const JEWELLERY_WEEK_STRATEGY = [
  {
    week: 1 as const,
    days: "Days 1–7",
    title: "Brand Discovery & Attention",
    focus:
      "Establish refined visual positioning, optimise Instagram profile discovery, introduce core collections, and spark curiosity.",
    accent: "#E9B8D0",
  },
  {
    week: 2 as const,
    days: "Days 8–14",
    title: "Product Desire & Styling",
    focus:
      "Spotlight textures, proportions, styling versatility, and catalogue clarity so viewers imagine wearing or gifting pieces.",
    accent: "#FF7357",
  },
  {
    week: 3 as const,
    days: "Days 15–21",
    title: "Trust & Brand Authority",
    focus:
      "Humanise the brand through honest process peeks, care guidance, FAQ clarity, and optional creator storytelling.",
    accent: "#C7F36B",
  },
  {
    week: 4 as const,
    days: "Days 22–30",
    title: "Enquiries & Conversions",
    focus:
      "Drive saves, showroom directions, WhatsApp shortlists, and gifting enquiries through crisp collection highlights and direct CTAs.",
    accent: "#5265F5",
  },
];

/** Complete 30-day unique, commercially grounded jewellery content calendar. */
export const JEWELLERY_30_DAY_CALENDAR: JewelleryCalendarEntry[] = [
  // ── WEEK 1: Brand Discovery & Attention ───────────────────────────────────────
  {
    day: 1,
    week: 1,
    format: "Reel",
    badge: "Trending Showcase #1",
    theme: "Brand Introduction & Grid Reveal",
    objective: "Stop scrolls with luxury contrast and introduce the brand mood.",
    concept:
      "B&W-to-Jewel-Tone Beat-Drop Grid Reveal (inspired by the supplied Jwellery 2.mp4 visual language and current editorial reveal trends).",
    structure: [
      "0–2s: Desaturated black-and-white 6-tile collage of signature silhouettes",
      "2–4s: Crisp beat-drop flash shifts collage into warm jewel-tone lighting",
      "4–8s: Full-screen macro hero piece close-up catching soft light reflection",
      "8–11s: Minimal serif brand tagline + subtle save/follow cue",
    ],
    hook: "One detail can change the entire room.",
    sampleCaption:
      "Quiet craft speaks louder than noise. Meet our curated range of everyday staples and occasion statements — designed to feel effortless from morning meetings to wedding evenings.",
    cta: "Save this edit & tap Follow to explore new drops every week.",
    visualDirection: "High-contrast matte black & cream lighting, clean serif type inside safe margins.",
    audioDirection: "Soft licensed minimalist beat with clean transition chime (no un-licensed trending audio).",
    hashtagsAndSeo: ["#JewelleryDesign", "#IndianJewellery", "#FineJewellery", "#EditorialJewellery", "jewellery showroom"],
    audienceIntent: "Awareness",
    productionRequirement: "Existing footage",
    scalingNote: "Core reel edit — fits Beginner, Recommended & Professional retainers.",
  },
  {
    day: 2,
    week: 1,
    format: "Carousel",
    theme: "Signature Brand Manifesto",
    objective: "Clarify positioning and make first-time visitors remember the brand tone.",
    concept: "5-slide editorial introduction covering who you design for and how collections are curated.",
    structure: [
      "Slide 1: Oversized headline — 'Jewellery made to be lived in, not locked away.'",
      "Slide 2: Everyday minimalism vs. milestone statement balance",
      "Slide 3: Why lighting, comfort & proportion matter more than hype",
      "Slide 4: Occasion categories available (adapt to real store inventory)",
      "Slide 5: Showroom/WhatsApp discovery guide + Save cue",
    ],
    hook: "Three rules behind every piece we display.",
    sampleCaption:
      "Trends shift every season — thoughtful design stays. Swipe through the principles guiding our curated displays and ask us for pieces matched to your next occasion.",
    cta: "Swipe & DM 'MENU' for quick category highlights.",
    visualDirection: "Studio cream/charcoal slides with generous negative space.",
    audioDirection: "Silent static carousel (optional ambient sticker in repost story).",
    hashtagsAndSeo: ["#JewelleryBrand", "#ModernJewellery", "#JewelleryStyling", "jewellery boutique India"],
    audienceIntent: "Awareness",
    productionRequirement: "Graphic design",
    scalingNote: "Included inside the 20 monthly carousel posts across all packages.",
  },
  {
    day: 3,
    week: 1,
    format: "Story",
    theme: "Interactive Style Poll",
    objective: "Warm up engagement and gather genuine preference insight from followers.",
    concept: "3-frame interactive poll comparing everyday subtle vs. bold festive silhouettes.",
    structure: [
      "Frame 1: 'Quick check — what are you shopping for this season?' (Everyday / Wedding / Gifting)",
      "Frame 2: Side-by-side silhouette poll (Minimal Studs vs. Statement Drops)",
      "Frame 3: Question box — 'Tell us the outfit colour you're styling next!'",
    ],
    hook: "Help us pick next week's styling reel.",
    sampleCaption: "Tap your pick — we're shaping next week's styling guide around your answers.",
    cta: "Vote in the poll or reply directly with your outfit colour.",
    visualDirection: "Clean split frames with legible poll stickers placed away from UI edges.",
    audioDirection: "Optional subtle licensed instrumental loop.",
    hashtagsAndSeo: ["Instagram Stories", "jewellery poll", "community engagement"],
    audienceIntent: "Engagement",
    productionRequirement: "Graphic design",
    scalingNote: "Story prompts included in Recommended & Professional; optional add-on for Beginner.",
  },
  {
    day: 4,
    week: 1,
    format: "Reel",
    badge: "Catalogue Reel",
    theme: "Signature Silhouettes Catalogue",
    objective: "Enable rapid product discovery across 4–5 distinct pieces in one reel.",
    concept: "Clean numbered Jewellery Catalogue Reel presenting pieces with crisp visual labels.",
    structure: [
      "0–2s: Opening title — '4 Signatures You Keep Reaching For'",
      "2–4s: Design 01 with clear category label & clean backdrop",
      "4–6s: Design 02 — match-cut transition on neutral stone/velvet",
      "6–8s: Design 03 — gentle angle turn catching sheen",
      "8–11s: Design 04 + summary frame 'Reply with the number to enquire'",
    ],
    hook: "Which one would you keep — 01, 02, 03, or 04?",
    sampleCaption:
      "Four silhouettes, four moods. Comment the number that caught your eye and we'll share closer photos and availability details on WhatsApp.",
    cta: "Comment '01–04' for details or visit our showroom.",
    visualDirection: "Consistent warm spotlight backdrop, clean monospace numbering (01–04).",
    audioDirection: "Rhythmic subtle percussive tick aligned to each cut.",
    hashtagsAndSeo: ["#JewelleryCatalogue", "#StatementEarrings", "#IndianFashion", "buy jewellery near me"],
    audienceIntent: "Consideration",
    productionRequirement: "Existing footage",
    scalingNote: "Core catalogue format across all monthly tiers.",
  },
  {
    day: 5,
    week: 1,
    format: "Static",
    theme: "Hero Close-Up Photography",
    objective: "Anchor the Instagram grid visually with a calm luxury hero post.",
    concept: "Uncluttered single-piece editorial portrait highlighting metallic texture and stone symmetry.",
    structure: [
      "Single high-resolution close-up image with 40%+ clean dark or cream breathing room",
      "No cluttered promotional badges or oversized discount stickers",
    ],
    hook: "Built to catch quiet light.",
    sampleCaption:
      "Some pieces don't need loud styling. Clean lines, balanced weight, and soft reflection speak for themselves. Send us a message to view closer showroom angles.",
    cta: "Save for inspiration or enquire via WhatsApp link in bio.",
    visualDirection: "Editorial dark velvet or raw cream stone framing.",
    audioDirection: "N/A (static feed post).",
    hashtagsAndSeo: ["#JewelleryPhotography", "#MinimalLuxury", "#FestiveJewellery", "bridal jewellery"],
    audienceIntent: "Awareness",
    productionRequirement: "Existing footage",
    scalingNote: "Uses client-supplied studio photo or fresh shoot add-on.",
  },
  {
    day: 6,
    week: 1,
    format: "Carousel",
    theme: "Instagram Bio & Profile Guide",
    objective: "Help buyers navigate collections, hours, and WhatsApp effortlessly.",
    concept: "4-slide 'How to Explore & Enquire With Us' pin-worthy pinned post.",
    structure: [
      "Slide 1: 'New here? Here's how to shortlist in 60 seconds.'",
      "Slide 2: Highlight map — Bridal · Everyday · Festive · Care · Directions",
      "Slide 3: How to request close-up videos via WhatsApp",
      "Slide 4: Showroom timings & visit preparation checklist",
    ],
    hook: "Planning a visit? Save this quick guide first.",
    sampleCaption:
      "We keep browsing simple: check Highlights for categories, send a screenshot of any piece you love on WhatsApp, and confirm availability before visiting.",
    cta: "Bookmark this post & tap the WhatsApp link in bio.",
    visualDirection: "Clear step numbers with phone-mockup framing (mirroring Jwellery 1.mp4 polish).",
    audioDirection: "N/A (carousel post).",
    hashtagsAndSeo: ["#JewelleryShopping", "#BridalChecklist", "#JewelleryStoreIndia", "jewellery near me"],
    audienceIntent: "Trust",
    productionRequirement: "Graphic design",
    scalingNote: "Part of the 20 monthly carousel posts.",
  },
  {
    day: 7,
    week: 1,
    format: "Story",
    theme: "Weekly Recap & Visit Reminder",
    objective: "Convert Week 1 attention into soft weekend profile/location taps.",
    concept: "3-frame Sunday story recapping best pieces + map sticker.",
    structure: [
      "Frame 1: Reshare Day 1 reveal reel with minimal caption",
      "Frame 2: Highlight favourite pick from Day 3 poll results",
      "Frame 3: Showroom timings + Google Maps / WhatsApp link sticker",
    ],
    hook: "Weekend shortlist ready.",
    sampleCaption: "Open hours & directions updated — tap below to plan a calm visit.",
    cta: "Tap WhatsApp link to reserve a viewing slot.",
    visualDirection: "Warm dark-cream story framing with clean CTA pill.",
    audioDirection: "Soft licensed background melody.",
    hashtagsAndSeo: ["weekend shopping", "showroom hours", "WhatsApp enquiry"],
    audienceIntent: "Conversion",
    productionRequirement: "Graphic design",
    scalingNote: "Story bundle included in Recommended & Professional.",
  },

  // ── WEEK 2: Product Desire & Styling ──────────────────────────────────────────
  {
    day: 8,
    week: 2,
    format: "Reel",
    badge: "Jewellery ASMR",
    theme: "Tactile Jewellery ASMR",
    objective: "Drive high completion & rewatch rates using sensory macro craft.",
    concept:
      "Macro close-ups capturing genuine velvet-box clicks, silk swishes, and soft metallic placement sounds — zero talking.",
    structure: [
      "0–2s: Extreme macro of hands lifting velvet clasp (amplified soft click)",
      "2–5s: Silk pouch sliding open to reveal textured piece",
      "5–8s: Gentle finger rotation under warm localized light showing sparkle/sheen",
      "8–11s: Piece resting calmly onto matte stone with soft subtle chime",
    ],
    hook: "Turn sound up. The quiet sound of fine detail.",
    sampleCaption:
      "No voiceover. Just lighting, texture, and crisp finish. Watch slowly and tell us which texture you want to hear next.",
    cta: "Save this ASMR edit & tap Follow for closer looks.",
    visualDirection: "Macro lens focus, steady tripod or gimbal, uncluttered matte charcoal surface.",
    audioDirection: "Natural amplified ASMR mic sounds layered lightly over silence or soft room tone.",
    hashtagsAndSeo: ["#JewelleryASMR", "#MacroJewellery", "#LuxuryDetails", "#JewelleryReels"],
    audienceIntent: "Awareness",
    productionRequirement: "New product shoot",
    scalingNote: "Best captured in a batched Half-Day Shoot add-on (₹12,000 Patna).",
  },
  {
    day: 9,
    week: 2,
    format: "Carousel",
    theme: "Everyday vs. Occasion Styling Guide",
    objective: "Drive saves by teaching practical outfit-matching decisions.",
    concept: "6-slide styling guide contrasting office/brunch wear with evening/wedding pairing.",
    structure: [
      "Slide 1: 'Same Piece. Two Completely Different Moods.'",
      "Slide 2: Crisp kurta / shirt pairing for daylight elegance",
      "Slide 3: Adding layered chains or cuffs for evening depth",
      "Slide 4: Earring proportion cheat-sheet by neckline",
      "Slide 5: Common over-layering balance tip",
      "Slide 6: Save for your next outfit check + DM prompt",
    ],
    hook: "Stop buying pieces that only work once a year.",
    sampleCaption:
      "Versatility turns a good purchase into a favourite. Swipe through five quick styling shifts that take classic silhouettes from daytime lunches to festive evenings.",
    cta: "Save this guide before your next event.",
    visualDirection: "Clean editorial grid pairings, crisp serif headers.",
    audioDirection: "N/A.",
    hashtagsAndSeo: ["#JewelleryStylingGuide", "#OutfitStyling", "#EthnicStyling", "#MinimalJewellery"],
    audienceIntent: "Engagement",
    productionRequirement: "Graphic design",
    scalingNote: "Included inside 20 monthly carousels.",
  },
  {
    day: 10,
    week: 2,
    format: "Reel",
    badge: "Trending Showcase #2",
    theme: "Lens-Brush Wipe Macro Transition",
    objective: "Capture mobile attention with a crisp, current seamless transition reel.",
    concept:
      "Current 2025/26 tactile Instagram transition: soft brush/gloved hand sweeps across the lens to reveal sparkling hero piece under warm spotlight rotation.",
    structure: [
      "0–2s: Clean raw desk / empty box framing with hook text",
      "2–3s: Soft brush or gloved hand sweeps smoothly across the lens",
      "3–7s: Beat-synced wipe reveals sparkling hero piece rotating under warm key light",
      "7–10s: Freeze close-up + subtle DM keyword cue for quick shortlist",
    ],
    hook: "POV: You found the finishing touch for the whole outfit.",
    sampleCaption:
      "Wait for the light shift. Seamless detail, crisp proportions, and timeless warmth — message us to see close-up angles and availability.",
    cta: "Comment 'SHINE' or message us on WhatsApp for details.",
    visualDirection: "Controlled single key-light creating crisp reflections, clean black background.",
    audioDirection: "Licensed soft rhythmic swoosh synced to wipe frame (no un-licensed tracks).",
    hashtagsAndSeo: ["#JewelleryTransition", "#ProductShowcase", "#ReelsIndia", "#FineDetails"],
    audienceIntent: "Consideration",
    productionRequirement: "New product shoot",
    scalingNote: "Core showcase concept — requires clean 15-min clip capture or shoot add-on.",
  },
  {
    day: 11,
    week: 2,
    format: "Carousel",
    theme: "Jewellery Layering Mistakes to Avoid",
    objective: "Build authority & saves through genuinely useful styling advice.",
    concept: "5-slide breakdown of spacing, neckline clash, and metal mixing mistakes.",
    structure: [
      "Slide 1: '4 Layering Mistakes Making Great Outfits Feel Cluttered'",
      "Slide 2: Matching necklace length directly onto neckline seam",
      "Slide 3: Combining heavy statement earrings with busy heavy chokers",
      "Slide 4: Mixing finishes without repeating one balancing tone",
      "Slide 5: Simple 'Rule of One Focal Point' takeaway",
    ],
    hook: "Why great jewellery sometimes feels 'too busy'.",
    sampleCaption:
      "Good styling is knowing what to leave off. Keep these four spacing rules handy when layering for weddings or celebrations.",
    cta: "Tag a friend planning her festive looks.",
    visualDirection: "Clear Do / Don't side-by-side visual diagrams.",
    audioDirection: "N/A.",
    hashtagsAndSeo: ["#StylingMistakes", "#JewelleryTips", "#LayeringJewellery", "#WeddingStyling"],
    audienceIntent: "Trust",
    productionRequirement: "Graphic design",
    scalingNote: "Included in 20 monthly carousels.",
  },
  {
    day: 12,
    week: 2,
    format: "Static",
    theme: "Neckline Pairing Reference Chart",
    objective: "Create a high-save utility chart referencing Indian & western necklines.",
    concept: "Clean visual reference mapping V-neck, round neck, boat neck, and sweetheart silhouettes.",
    structure: [
      "Single clean grid graphic pairing 4–6 necklines with suggested jewellery silhouettes",
    ],
    hook: "Screenshot this before getting ready.",
    sampleCaption:
      "Deep V, round, boat, or high neck — the right proportion frames your collarbone naturally. Save this reference chart for quick event prep.",
    cta: "Save & share with someone shopping for wedding outfits.",
    visualDirection: "Ultra-clean cream editorial diagram with thin charcoal hairlines.",
    audioDirection: "N/A.",
    hashtagsAndSeo: ["#NecklineGuide", "#BridalStyling", "#IndianWeddingStyle", "#FashionTips"],
    audienceIntent: "Engagement",
    productionRequirement: "Graphic design",
    scalingNote: "Static graphic template.",
  },
  {
    day: 13,
    week: 2,
    format: "Reel",
    badge: "Catalogue Reel",
    theme: "Occasion Edit — Under-5-Second Picks",
    objective: "Showcase versatility across wedding guest, cocktail, and festive occasions.",
    concept: "Rapid-clarity reel matching 3 distinct outfits/occasions with 3 jewellery moods.",
    structure: [
      "0–2s: '3 Invitations. 3 Different Finishing Touches.'",
      "2–5s: Daytime Brunch / Haldi pairing",
      "5–8s: Cocktail / Reception pairing",
      "8–11s: Classic Family Festive pairing + Save cue",
    ],
    hook: "Three invites on the calendar? Start here.",
    sampleCaption:
      "Different rooms call for different weight and glow. Tell us which celebration is next on your calendar and we'll shortlist ideas.",
    cta: "Message 'OCCASION' on WhatsApp for tailored picks.",
    visualDirection: "Clean colour-graded mood shifts between warm cream, deep wine, and obsidian.",
    audioDirection: "Licensed light upbeat instrumental.",
    hashtagsAndSeo: ["#FestiveEdit", "#WeddingGuestStyle", "#JewelleryCollection", "#OccasionWear"],
    audienceIntent: "Consideration",
    productionRequirement: "Existing footage",
    scalingNote: "Adaptable to gold, diamond, silver, or fashion jewellery.",
  },
  {
    day: 14,
    week: 2,
    format: "Story",
    theme: "Product-vs-Product Quick Vote",
    objective: "Trigger light replies revealing buyer preferences for Week 4 offers.",
    concept: "A vs. B side-by-side silhouette comparison across 2 story frames.",
    structure: [
      "Frame 1: Classic Minimal Drop vs. Sculpted Statement Hoop",
      "Frame 2: 'Want a closer video of the winner?' + Yes/Send DM sticker",
    ],
    hook: "Team Classic or Team Statement?",
    sampleCaption: "Tap your pick — we'll drop a closer reel of the winner soon.",
    cta: "Vote or reply to see closer details.",
    visualDirection: "Symmetric split frames on matte charcoal.",
    audioDirection: "Optional subtle beat.",
    hashtagsAndSeo: ["product comparison", "story poll"],
    audienceIntent: "Engagement",
    productionRequirement: "Existing footage",
    scalingNote: "Story bundle (Recommended/Professional).",
  },

  // ── WEEK 3: Trust & Brand Authority ───────────────────────────────────────────
  {
    day: 15,
    week: 3,
    format: "Reel",
    badge: "Behind The Scenes",
    theme: "Honest Behind-the-Scenes & Detail Check",
    objective: "Humanise the team and reinforce care/quality standards without fake claims.",
    concept:
      "Real showroom preparation, wiping, inspection under light, and velvet tray arrangement (no fabricated handmade manufacturing claims).",
    structure: [
      "0–2s: 'Before a piece ever reaches your hands…'",
      "2–5s: Cleaning & inspection under bright softbox",
      "5–9s: Placing neatly inside box/display tray",
      "9–12s: Calm close-up showing care & finish readiness",
    ],
    hook: "The quiet checks you don't always see.",
    sampleCaption:
      "Great presentation starts long before unboxing. From careful lighting inspection to gentle packaging, every display piece is handled with attention before you see it.",
    cta: "Follow for honest peeks behind our counters.",
    visualDirection: "Handheld-stable warm authentic framing, natural shop light.",
    audioDirection: "Subtle natural tray/cloth sounds + gentle instrumental bed.",
    hashtagsAndSeo: ["#BehindTheScenes", "#JewelleryCare", "#ShowroomLife", "#BrandTrust"],
    audienceIntent: "Trust",
    productionRequirement: "Existing footage",
    scalingNote: "Strictly reflects real store processes — never fabricate handmade claims.",
  },
  {
    day: 16,
    week: 3,
    format: "Carousel",
    theme: "Jewellery Care & Storage Guide",
    objective: "Position the brand as a helpful long-term advisor.",
    concept: "5-slide practical storage, perfume timing, and cleaning guide adaptable to client's metals.",
    structure: [
      "Slide 1: 'Keep That First-Day Shine Longer'",
      "Slide 2: Last-on, first-off rule (perfumes, sprays, creams)",
      "Slide 3: Separate soft-pouch storage to prevent scratches",
      "Slide 4: Gentle wipe routine after humid evenings",
      "Slide 5: Safe professional cleaning reminder (adapted to actual metal type)",
    ],
    hook: "Five tiny habits that protect your favourites.",
    sampleCaption:
      "Humidity, perfume, and tangled pouches dull shine faster than wear itself. Save these simple storage habits to keep your collection looking crisp.",
    cta: "Save this care checklist for later.",
    visualDirection: "Calm pastel-cream & charcoal icons with crisp typography.",
    audioDirection: "N/A.",
    hashtagsAndSeo: ["#JewelleryCareTips", "#HowToStoreJewellery", "#FineCare", "#JewelleryGuide"],
    audienceIntent: "Trust",
    productionRequirement: "Graphic design",
    scalingNote: "Included in 20 monthly carousels.",
  },
  {
    day: 17,
    week: 3,
    format: "Reel",
    badge: "Creator Collab",
    theme: "Creator Styling & First-Impression Concept",
    objective: "Build relatable human proof showing how pieces move on a real person.",
    concept:
      "Briefed creator styling 1–2 pieces with an everyday outfit or festive drape — honest unboxing, natural light mirror check, clear disclaimer that creator collaboration is separate/additional.",
    structure: [
      "0–2s: Creator opens box in natural window light",
      "2–6s: Wearing piece + honest reaction to weight, clasp, and finish",
      "6–10s: Full outfit turn showing real scale against neckline/drape",
      "10–13s: Simple WhatsApp/link-in-bio cue",
    ],
    hook: "How this actually sits once you put it on.",
    sampleCaption:
      "Photos show detail — real movement shows proportion. Filmed in natural light so you can see scale and comfort clearly before shortlisting.",
    cta: "Send a DM for styling matches or showroom details.",
    visualDirection: "Natural daylight portrait framing, honest skin & metal tones.",
    audioDirection: "Clean creator lapel mic voiceover or ambient natural audio.",
    hashtagsAndSeo: ["#JewelleryStyling", "#CreatorEdit", "#JewelleryUnboxing", "#IndianFashion"],
    audienceIntent: "Trust",
    productionRequirement: "Creator collaboration (add-on)",
    scalingNote: "OPTIONAL ADD-ON: Creator fees, barter, and product shipping are separate from retainers.",
  },
  {
    day: 18,
    week: 3,
    format: "Carousel",
    theme: "Top Customer Questions Answered (FAQ)",
    objective: "Remove common hesitation before a showroom visit or WhatsApp enquiry.",
    concept: "5-slide FAQ carousel tailored to the client's verified real policies.",
    structure: [
      "Slide 1: 'Before You Enquire — Quick Answers'",
      "Slide 2: Can we request closer videos on WhatsApp?",
      "Slide 3: Do you assist with gifting packaging?",
      "Slide 4: How do we check live showroom availability?",
      "Slide 5: Visit directions & WhatsApp desk details",
    ],
    hook: "Everything buyers ask us before visiting.",
    sampleCaption:
      "Clarity makes shopping relaxed. Swipe through our quick answers and message us directly if there's a specific detail you want to confirm.",
    cta: "Ask your question in comments or tap WhatsApp in bio.",
    visualDirection: "Structured Q&A editorial cards.",
    audioDirection: "N/A.",
    hashtagsAndSeo: ["#JewelleryFAQ", "#JewelleryBuyingGuide", "#CustomerFirst"],
    audienceIntent: "Trust",
    productionRequirement: "Client-supplied info",
    scalingNote: "Uses client-verified policies only — zero invented purity/warranty claims.",
  },
  {
    day: 19,
    week: 3,
    format: "Reel",
    theme: "Showroom Walkthrough & Experience",
    objective: "Make new visitors feel comfortable and excited to walk into the store.",
    concept:
      "Warm calm walkthrough from entrance through key display sections and consultation seating (inspired by Jwellery 3.mp4).",
    structure: [
      "0–3s: Crisp storefront exterior for instant local recognition",
      "3–8s: Smooth walk through counters showing clean lighting & layout",
      "8–13s: Quick pause at curated bridal/everyday tray",
      "13–16s: Warm greeting frame + location pin & timings",
    ],
    hook: "Step inside before you plan your visit.",
    sampleCaption:
      "Choosing special pieces should never feel rushed. Here's a quick look inside our showroom space — drop by with family anytime during open hours.",
    cta: "Save location pin & tap Directions or WhatsApp.",
    visualDirection: "Steady slow gimbal/walk framing, authentic warm lighting.",
    audioDirection: "Licensed calm welcoming acoustic bed.",
    hashtagsAndSeo: ["#JewelleryShowroom", "#PatnaJewellery", "#VisitUs", "jewellery store near me"],
    audienceIntent: "Trust",
    productionRequirement: "Existing footage",
    scalingNote: "Supplied showroom clip or optional half-day shoot add-on.",
  },
  {
    day: 20,
    week: 3,
    format: "Carousel",
    theme: "Product-vs-Product Comparison",
    objective: "Help undecided buyers self-select the right silhouette for their face/outfit.",
    concept: "4-slide comparison (e.g., Delicate Studs vs. Sculpted Drops / Minimal Chain vs. Collar Set).",
    structure: [
      "Slide 1: 'Studs vs. Drops — Which Frames Your Day Best?'",
      "Slide 2: Choose Minimal Studs when… (movement, hair-up, long workdays)",
      "Slide 3: Choose Statement Drops when… (open neckline, evening focus)",
      "Slide 4: Vote which pair belongs in your box",
    ],
    hook: "Undecided between subtle and bold?",
    sampleCaption:
      "Both earn a place — it depends on the neckline, hairstyle, and how long you're wearing them. Which style matches your week best?",
    cta: "Comment 'A' or 'B' below.",
    visualDirection: "Crisp split editorial comparison.",
    audioDirection: "N/A.",
    hashtagsAndSeo: ["#JewelleryComparison", "#EarringGuide", "#StyleTips"],
    audienceIntent: "Consideration",
    productionRequirement: "Graphic design",
    scalingNote: "Part of 20 monthly carousels.",
  },
  {
    day: 21,
    week: 3,
    format: "Story",
    theme: "Behind-the-Scenes Q&A Box",
    objective: "Collect direct buyer questions fueling Week 4 conversion posts.",
    concept: "2-frame Q&A sticker inviting honest questions about collections, gifting, or visits.",
    structure: [
      "Frame 1: 'Ask us anything about styling, gifting, or visiting our showroom.'",
      "Frame 2: Answer 2–3 real replies transparently with category links",
    ],
    hook: "Curious about something? Ask below.",
    sampleCaption: "We answer real questions every Sunday.",
    cta: "Drop your question in the box.",
    visualDirection: "Clean studio cream backdrop.",
    audioDirection: "Silent readable frames.",
    hashtagsAndSeo: ["Q&A story", "audience trust"],
    audienceIntent: "Engagement",
    productionRequirement: "Client-supplied info",
    scalingNote: "Recommended & Professional tiers.",
  },

  // ── WEEK 4: Enquiries & Conversions ───────────────────────────────────────────
  {
    day: 22,
    week: 4,
    format: "Reel",
    badge: "Catalogue Reel",
    theme: "Gifting Edit Showcase Reel",
    objective: "Capture milestone gifting buyers (birthdays, anniversaries, family occasions).",
    concept: "Clean curated gifting reel spotlighting presentation box + 3 versatile gift-friendly silhouettes.",
    structure: [
      "0–2s: 'Need a gift they'll genuinely wear?'",
      "2–6s: Box presentation & neat ribbon close-up",
      "6–10s: 3 safe versatile styles shown clearly",
      "10–13s: Direct WhatsApp gifting shortlist CTA",
    ],
    hook: "Skip guesswork on meaningful gifts.",
    sampleCaption:
      "The best gifts feel thoughtful, wearable, and easy to love. Message us the occasion and we'll share closer clips to help you pick calmly.",
    cta: "DM 'GIFT' or tap WhatsApp in bio.",
    visualDirection: "Warm gift-box unboxing tones, crisp macro text labels.",
    audioDirection: "Soft elegant licensed piano/chime loop.",
    hashtagsAndSeo: ["#JewelleryGifting", "#GiftIdeasIndia", "#AnniversaryGift", "#MeaningfulGifts"],
    audienceIntent: "Conversion",
    productionRequirement: "Existing footage",
    scalingNote: "Core reel slot across all tiers.",
  },
  {
    day: 23,
    week: 4,
    format: "Carousel",
    theme: "Complete Jewellery Gifting Guide",
    objective: "Turn occasion planners into high-intent WhatsApp shortlisters.",
    concept: "5-slide guide organised by recipient vibe (minimalist, classic, statement lover, bridal).",
    structure: [
      "Slide 1: 'The Effortless Jewellery Gifting Guide'",
      "Slide 2: For the Minimalist — clean everyday picks",
      "Slide 3: For the Classic Lover — timeless silhouettes",
      "Slide 4: For Festive & Wedding Moments — standout sets",
      "Slide 5: How to request personalised WhatsApp help",
    ],
    hook: "Save this before the next birthday or anniversary.",
    sampleCaption:
      "Match the piece to her everyday mood — not just the occasion. Swipe through and ask us for curated suggestions.",
    cta: "Message us the recipient's style for quick options.",
    visualDirection: "Refined numbered editorial layout.",
    audioDirection: "N/A.",
    hashtagsAndSeo: ["#GiftingGuide", "#JewelleryGiftIdeas", "#FestiveGifting"],
    audienceIntent: "Consideration",
    productionRequirement: "Graphic design",
    scalingNote: "Included in 20 monthly carousels.",
  },
  {
    day: 24,
    week: 4,
    format: "Reel",
    theme: "New Arrival / Seasonal Teaser",
    objective: "Build anticipation and invite early DM/WhatsApp previews.",
    concept: "Moody partial-shadow teaser showing glimpses of edges, shimmer, and silhouettes before reveal.",
    structure: [
      "0–2s: Shadow silhouette with soft moving key light",
      "2–5s: Quick macro glimpses (textures, curves, finish)",
      "5–8s: 'Preview opening on WhatsApp — enquire early.'",
    ],
    hook: "Something quiet and striking lands next.",
    sampleCaption:
      "First peeks go straight to our WhatsApp enquiries before the full grid reveal. Reply 'FIRST' if you want a closer look when it arrives.",
    cta: "Comment 'FIRST' for early preview details.",
    visualDirection: "Low-key moody obsidian & champagne rim light.",
    audioDirection: "Minimal rising ambient swell.",
    hashtagsAndSeo: ["#NewDrop", "#CollectionTeaser", "#JewelleryLaunch"],
    audienceIntent: "Consideration",
    productionRequirement: "Existing footage",
    scalingNote: "Core teaser reel.",
  },
  {
    day: 25,
    week: 4,
    format: "Static",
    theme: "Direct Showroom Visit Invitation",
    objective: "Convert warm local followers into planned showroom visits.",
    concept: "Calm, high-taste typographic invitation pairing a hero close-up with clear address/hours guidance.",
    structure: ["Refined photo + clean serif headline + directions/WhatsApp note"],
    hook: "See the light shift in person.",
    sampleCaption:
      "Screens show design — stepping inside lets you feel weight, fit, and lighting firsthand. Tap directions in our bio or message us before visiting.",
    cta: "Tap WhatsApp to plan a quick visit.",
    visualDirection: "Dark velvet + Studio Cream typography.",
    audioDirection: "N/A.",
    hashtagsAndSeo: ["#VisitShowroom", "#LocalJewellery", "#FineJewelleryIndia"],
    audienceIntent: "Conversion",
    productionRequirement: "Graphic design",
    scalingNote: "Static conversion anchor.",
  },
  {
    day: 26,
    week: 4,
    format: "Carousel",
    theme: "Wedding & Festive Shortlist Checklist",
    objective: "Provide tangible value to bridal/family buyers comparing sets.",
    concept: "6-slide wedding & festive planning checklist covering outfit harmony, comfort, and timing.",
    structure: [
      "Slide 1: '6-Point Wedding Jewellery Shortlist Checklist'",
      "Slide 2: Match jewellery lighting to daytime vs. evening functions",
      "Slide 3: Check weight & clasp comfort for 6+ hour wear",
      "Slide 4: Coordinate blouse neckline & dupatta drape early",
      "Slide 5: Confirm trial fit alongside outfit before event week",
      "Slide 6: Book a relaxed family viewing via WhatsApp",
    ],
    hook: "Shopping for a wedding? Check these 6 points first.",
    sampleCaption:
      "Rushed wedding shopping leads to regrets. Save this checklist to make your next family showroom visit calm and well-planned.",
    cta: "Save & message us to arrange a viewing.",
    visualDirection: "Bridal editorial serif palette (Obsidian, Cream, Soft Punch).",
    audioDirection: "N/A.",
    hashtagsAndSeo: ["#BridalChecklist", "#WeddingJewellery", "#IndianBride"],
    audienceIntent: "Conversion",
    productionRequirement: "Graphic design",
    scalingNote: "Included in 20 monthly carousels.",
  },
  {
    day: 27,
    week: 4,
    format: "Reel",
    badge: "Catalogue Reel",
    theme: "Most-Asked Styles Recap Reel",
    objective: "Turn social proof from Week 1–3 polls into fresh enquiries.",
    concept: "Fast-paced roundup of the silhouettes followers voted on most during the month.",
    structure: [
      "0–2s: 'Your Top Picks From This Month'",
      "2–8s: 3 crisp shots of the highest-voted styles",
      "8–11s: Direct 'Send screenshot on WhatsApp' conversion frame",
    ],
    hook: "You voted — here are the top favourites.",
    sampleCaption:
      "From polls to saves, these silhouettes led the month. Screenshot your favourite and message us for closer photos and showroom availability.",
    cta: "Screenshot & message on WhatsApp.",
    visualDirection: "Clean cohesive warm highlights matching Day 1.",
    audioDirection: "Licensed upbeat luxury groove.",
    hashtagsAndSeo: ["#CommunityPicks", "#JewelleryEdit", "#ShopLocal"],
    audienceIntent: "Conversion",
    productionRequirement: "Existing footage",
    scalingNote: "Built from the month's existing clips.",
  },
  {
    day: 28,
    week: 4,
    format: "Carousel",
    theme: "WhatsApp Shortlisting Walkthrough",
    objective: "Make remote enquiry effortless for shy or out-of-area shoppers.",
    concept: "4-slide step-by-step showing how smoothly WhatsApp enquiries work.",
    structure: [
      "Slide 1: 'Prefer Browsing From Home?'",
      "Slide 2: Step 01 — Send a screenshot or category name",
      "Slide 3: Step 02 — Receive closer daylight clips & real availability",
      "Slide 4: Step 03 — Reserve for pickup or visit calmly",
    ],
    hook: "How to shortlist before stepping outside.",
    sampleCaption:
      "Busy week? Send us any post screenshot on WhatsApp and we'll share closer videos and details right inside the chat.",
    cta: "Tap the WhatsApp link in bio now.",
    visualDirection: "Clean step indicators echoing Jwellery 1.mp4 mobile UI elegance.",
    audioDirection: "N/A.",
    hashtagsAndSeo: ["#WhatsAppShopping", "#EasyEnquiry", "#JewellerySupport"],
    audienceIntent: "Conversion",
    productionRequirement: "Graphic design",
    scalingNote: "Included in 20 monthly carousels.",
  },
  {
    day: 29,
    week: 4,
    format: "Static",
    theme: "Brand Gratitude & Story Note",
    objective: "Close the month warmly with authentic personality.",
    concept: "Editorial black/cream note thanking the community and teasing next month's curation.",
    structure: ["Minimal serif quote card with subtle gold/coral accent rule"],
    hook: "Thank you for noticing the details.",
    sampleCaption:
      "Every save, share, and showroom smile helps small thoughtful brands stay distinctive. More quiet craft and styling guides arrive next month.",
    cta: "Stay tuned — or tell us what you want featured next.",
    visualDirection: "Ultra-minimal luxury print-style typography.",
    audioDirection: "N/A.",
    hashtagsAndSeo: ["#BrandStory", "#ThankYou", "#IndianRetail"],
    audienceIntent: "Trust",
    productionRequirement: "Graphic design",
    scalingNote: "Static editorial closer.",
  },
  {
    day: 30,
    week: 4,
    format: "Story",
    theme: "Month-End Poll + Next-Month Planning",
    objective: "Collect direct feedback powering Month 2's strategy and enquiries.",
    concept: "3-frame closing story sequence with direct WhatsApp conversion link.",
    structure: [
      "Frame 1: 'Which content helped most this month?' (Styling / ASMR / Showroom / Gifting)",
      "Frame 2: 'Planning a wedding or gift soon?' (Yes / Just browsing)",
      "Frame 3: Direct WhatsApp link sticker for personalised shortlisting",
    ],
    hook: "Help us shape next month's edit.",
    sampleCaption: "Tap once to vote — or message directly for your shortlist.",
    cta: "Tap WhatsApp sticker to start your chat.",
    visualDirection: "Cohesive dark/cream story theme.",
    audioDirection: "Optional subtle chime.",
    hashtagsAndSeo: ["month recap", "conversion story"],
    audienceIntent: "Conversion",
    productionRequirement: "Graphic design",
    scalingNote: "Story bundle (Recommended/Professional).",
  },
];

export const JEWELLERY_WORKFLOW_STEPS = [
  { num: "01", title: "Brand & Competitor Research", tag: "Agency Strategy" },
  { num: "02", title: "Instagram Profile & Positioning Audit", tag: "Included in NY Bonus" },
  { num: "03", title: "Content Pillars & Monthly Strategy", tag: "Agency Strategy" },
  { num: "04", title: "Creative Planning & Hook Scripts", tag: "Client-supplied info" },
  { num: "05", title: "Product Shoot / Footage Collection", tag: "Supplied or Shoot Add-on" },
  { num: "06", title: "Video Editing & Carousel Design", tag: "Core Production" },
  { num: "07", title: "Captions, Hashtags & SEO Prep", tag: "Core Execution" },
  { num: "08", title: "Client Accuracy & Tone Approval", tag: "48h Feedback SLA" },
  { num: "09", title: "Scheduling & Publishing", tag: "Core Management" },
  { num: "10", title: "Monthly Performance Reporting", tag: "KPI Review" },
] as const;

export const JEWELLERY_KPI_FRAMEWORK = {
  weekly: [
    "Reel reach & 3-second hold rate",
    "Average watch time & completion rate",
    "Saves & shares per post (high-intent signals)",
    "Instagram profile visits & bio-link taps",
  ],
  monthly: [
    "WhatsApp enquiries & DM shortlist requests",
    "Qualified enquiries vs. casual questions",
    "Google Business calls & showroom direction taps",
    "Enquiry-to-showroom / sale tracking (when client shares sales logs)",
  ],
  disclaimer:
    "We track honest, verifiable indicators — Pepper Theory never guarantees a fixed number of followers, views, leads, showroom visits, or revenue.",
} as const;

/** Honest scaling table matching the updated ₹20k / ₹30k (3-mo min) / ₹45k packages. */
export const JEWELLERY_PACKAGE_SCALING = [
  {
    item: "Monthly Agency Fee",
    beginner: "₹20,000 / mo",
    recommended: "₹30,000 / mo (3-mo min = ₹90,000)",
    professional: "₹45,000 / mo",
  },
  {
    item: "Edited Reels / Month",
    beginner: "9 reels (supplied footage)",
    recommended: "13 reels (supplied / batched)",
    professional: "17 reels (supplied + batched)",
  },
  {
    item: "Carousel Posts / Month",
    beginner: "20 carousels",
    recommended: "20 carousels",
    professional: "20 carousels",
  },
  {
    item: "Product Creatives / Month",
    beginner: "8 posts",
    recommended: "12 posts",
    professional: "16 posts",
  },
  {
    item: "Story Strategy & Prompts",
    beginner: "Optional add-on",
    recommended: "Weekly story plan",
    professional: "Active story prompts",
  },
  {
    item: "On-Site Product Shoot",
    beginner: "Separate add-on (₹12k Patna half-day)",
    recommended: "Separate add-on / batch quote",
    professional: "Separate shoot / studio quote",
  },
  {
    item: "Creator / Influencer Collab",
    beginner: "Not included (add-on)",
    recommended: "Briefing only (fees separate)",
    professional: "Briefing + direction (fees separate)",
  },
  {
    item: "Revision Allowance",
    beginner: "2 rounds / deliverable",
    recommended: "2 rounds / deliverable",
    professional: "3 rounds / deliverable",
  },
  {
    item: "Ad Spend & External Costs",
    beginner: "Always separate",
    recommended: "Always separate",
    professional: "Always separate",
  },
] as const;
