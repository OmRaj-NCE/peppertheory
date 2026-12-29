import { z } from "zod";

export const INDUSTRY_OPTIONS = [
  "Real Estate",
  "Healthcare",
  "Hospitality",
  "Education",
  "E-commerce",
  "Automotive",
  "Other / Multi-sector",
] as const;

export const SERVICE_OPTIONS = [
  "Web Development",
  "SEO & Google Growth",
  "Social Media Management",
  "Video Production",
  "UGC Content",
  "3D Visualisation",
  "Performance Marketing",
  "CRM & Automation",
] as const;

export const BUDGET_OPTIONS = [
  "Exploring / Need guidance",
  "Under ₹25,000",
  "₹25,000 – ₹75,000",
  "₹75,000 – ₹2,00,000",
  "₹2,00,000+",
] as const;

export const TIMELINE_OPTIONS = [
  "As soon as possible",
  "Within 2–4 weeks",
  "1–3 months",
  "Flexible / Planning ahead",
] as const;

export const enquirySchema = z.object({
  name: z.string().trim().min(2, "Please enter your name.").max(100),
  businessName: z.string().trim().max(120).optional().default(""),
  email: z.string().trim().email("Please enter a valid email address.").max(150),
  whatsapp: z
    .string()
    .trim()
    .min(8, "Please enter a valid WhatsApp or phone number.")
    .max(20)
    .regex(/^[+\d\s()-]+$/, "Use digits and optional +, -, or spaces."),
  industry: z.string().trim().min(1, "Please select an industry.").max(80),
  services: z
    .array(z.string().trim().min(1))
    .min(1, "Select at least one service you're interested in.")
    .max(8),
  budget: z.string().trim().max(80).optional().default(""),
  timeline: z.string().trim().max(80).optional().default(""),
  description: z
    .string()
    .trim()
    .min(20, "Tell us a little more about your goals (at least 20 characters).")
    .max(2500),
  existingPresence: z.string().trim().max(300).optional().default(""),
  consent: z.literal(true, {
    error: "Please confirm permission for Pepper Theory to respond to your enquiry.",
  }),
  /** Hidden spam honeypot — must remain empty */
  honeypot: z.string().max(0).optional().default(""),
});

export type EnquiryInput = z.infer<typeof enquirySchema>;

export function buildWhatsAppEnquirySummary(data: {
  name: string;
  businessName?: string;
  email: string;
  whatsapp: string;
  industry: string;
  services: string[];
  budget?: string;
  timeline?: string;
  description: string;
  existingPresence?: string;
}): string {
  const lines = [
    `Hi Pepper Theory, I'd like to discuss a project.`,
    ``,
    `Name: ${data.name}`,
    data.businessName ? `Business: ${data.businessName}` : null,
    `Email: ${data.email}`,
    `WhatsApp: ${data.whatsapp}`,
    `Industry: ${data.industry}`,
    `Services: ${data.services.join(", ")}`,
    data.budget ? `Budget: ${data.budget}` : null,
    data.timeline ? `Timeline: ${data.timeline}` : null,
    data.existingPresence ? `Existing link: ${data.existingPresence}` : null,
    ``,
    `Brief: ${data.description}`,
  ].filter(Boolean);

  return `https://wa.me/918789777497?text=${encodeURIComponent(lines.join("\n"))}`;
}
