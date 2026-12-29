import type { ContactChannel, FounderProfile } from "@/types";

export const SITE_CONFIG = {
  name: "Pepper Theory",
  legalName: "Pepper Theory",
  shortName: "PT",
  positioning: "Full-Service Brand & Technology Agency",
  tagline: "We make brands impossible to ignore.",
  description:
    "Pepper Theory is a full-service brand and technology agency in Patna, Bihar, combining creative production, web development, SEO, digital marketing, and automation for businesses across India.",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "https://peppertheory.vercel.app",
  location: {
    city: "Patna",
    state: "Bihar",
    country: "India",
    display: "Patna, Bihar, India",
    primaryMarket: "India",
    futureMarket: "International",
  },
  philosophy: {
    pepper:
      "Pepper represents personality, boldness, originality, and creative energy.",
    theory:
      "Theory represents intelligence, strategic thinking, structure, and technology.",
    summary:
      "Together, Pepper Theory combines creative thinking and technical execution to help businesses build stronger brands, digital experiences, and growth systems.",
  },
  supportingStatements: [
    "Creativity with a commercial purpose.",
    "Different thinking. Measurable execution.",
    "Built on ideas. Driven by outcomes.",
    "Your business deserves more than ordinary marketing.",
    "Strategy meets creativity. Technology makes it happen.",
  ],
  palette: {
    black: "#17151D",
    cream: "#F5F0E8",
    coral: "#FF7357",
    lime: "#C7F36B",
    blue: "#5265F5",
    pink: "#E9B8D0",
  },
  contact: {
    whatsappNumberRaw: "918789777497",
    whatsappDisplay: "+91 87897 77497",
    whatsappHref:
      "https://wa.me/918789777497?text=Hi%20Pepper%20Theory%2C%20I%27d%20like%20to%20discuss%20a%20project.",
    /** Keep unverified planned channels hidden from public UI until confirmed & tested. */
    channels: {
      whatsapp: {
        label: "WhatsApp",
        value: "+91 87897 77497",
        href: "https://wa.me/918789777497?text=Hi%20Pepper%20Theory%2C%20I%27d%20like%20to%20discuss%20a%20project.",
        verified: true,
        publicVisible: true,
      },
      email: {
        label: "Email",
        value: "peppertheoryagency@gmail.com",
        href: "mailto:peppertheoryagency@gmail.com",
        verified: false,
        publicVisible: false,
      },
      instagram: {
        label: "Instagram",
        value: "@peppertheoryagency",
        href: "https://instagram.com/peppertheoryagency",
        verified: false,
        publicVisible: false,
      },
    } satisfies Record<"whatsapp" | "email" | "instagram", ContactChannel>,
  },
  founders: [
    {
      id: "om",
      name: "Om",
      role: "Co-Founder | Technology & Growth",
      shortTitle: "Technology & Growth",
      accent: "blue",
      videoPath: "/assets/videos/Founder-Intro/Founder-Intro.mp4",
      videoAspect: "9/16",
      focus: [
        "Website design & development",
        "Technical SEO",
        "Google & local search growth",
        "Digital experiences",
        "CRM & automation",
        "Digital systems & technology",
      ],
      bio: "Leads engineering, search architecture, and connected digital systems that turn brand attention into organised business workflows.",
    },
    {
      id: "vivek",
      name: "Vivek",
      role: "Co-Founder | Creative & Production",
      shortTitle: "Creative & Production",
      accent: "coral",
      focus: [
        "Video production",
        "Photography & shooting",
        "Video editing",
        "UGC content",
        "Social media management",
        "Creative direction & production",
      ],
      bio: "Leads visual storytelling, production craft, and content direction so brands show up with clarity, originality, and energy.",
    },
  ] satisfies FounderProfile[],
} as const;

export function getPublicContactChannels(): ContactChannel[] {
  return Object.values(SITE_CONFIG.contact.channels).filter(
    (ch) => ch.verified && ch.publicVisible
  );
}
