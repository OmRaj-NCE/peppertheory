import { NextResponse } from "next/server";
import { z } from "zod";
import { getCatalogIndustryBySlug } from "@/data/industries-catalog";
import { NEW_YEAR_OFFER } from "@/data/jewellery-campaign";
import {
  calculateEstimateTotals,
  formatINR,
  type PackageTierId,
} from "@/data/pricing";

const rateMap = new Map<string, number[]>();
const WINDOW_MS = 10 * 60 * 1000;
const MAX_REQ = 6;

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const hits = (rateMap.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  if (hits.length >= MAX_REQ) {
    rateMap.set(ip, hits);
    return true;
  }
  hits.push(now);
  rateMap.set(ip, hits);
  return false;
}

const quotationSchema = z.object({
  referenceId: z.string().trim().min(4).max(40),
  industrySlug: z.string().trim().min(1).max(80),
  packageId: z.enum(["beginner", "recommended", "professional"]),
  addonIds: z.array(z.string().trim()).max(12).optional().default([]),
  bonusSlug: z.string().trim().max(60).optional().default(""),
  businessName: z.string().trim().max(150).optional().default(""),
  location: z.string().trim().max(120).optional().default(""),
  website: z.string().trim().max(250).optional().default(""),
  social: z.string().trim().max(250).optional().default(""),
  stage: z.string().trim().max(80).optional().default(""),
  objective: z.string().trim().max(250).optional().default(""),
  selectedServices: z.array(z.string().trim()).max(16).optional().default([]),
  contactName: z.string().trim().min(2).max(120),
  phone: z.string().trim().min(8).max(24),
  email: z.string().trim().max(150).optional().default(""),
  preferredContact: z.string().trim().max(40).optional().default("WhatsApp"),
  notes: z.string().trim().max(2000).optional().default(""),
  consent: z.literal(true),
  honeypot: z.string().max(0).optional().default(""),
});

function esc(v: string): string {
  return v
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

export async function POST(request: Request) {
  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "local";
  if (isRateLimited(ip)) {
    return NextResponse.json(
      { ok: false, message: "Too many quote requests. Please try WhatsApp directly." },
      { status: 429 }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, message: "Invalid JSON." }, { status: 400 });
  }

  if (
    body &&
    typeof body === "object" &&
    "honeypot" in body &&
    typeof (body as { honeypot?: unknown }).honeypot === "string" &&
    (body as { honeypot: string }).honeypot.length > 0
  ) {
    return NextResponse.json({ ok: false, message: "Rejected." }, { status: 400 });
  }

  const parsed = quotationSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, message: "Please complete required contact details and consent." },
      { status: 400 }
    );
  }

  const d = parsed.data;
  const industry = getCatalogIndustryBySlug(d.industrySlug);
  if (!industry) {
    return NextResponse.json({ ok: false, message: "Unknown industry." }, { status: 400 });
  }

  // Always recalculate prices server-side — never trust client totals.
  const totals = calculateEstimateTotals(d.packageId as PackageTierId, d.addonIds);
  const hasNewYearBonus =
    NEW_YEAR_OFFER.active &&
    d.industrySlug === "jewellery" &&
    d.bonusSlug === NEW_YEAR_OFFER.slug;

  const waLines = [
    `Hi Pepper Theory, I'd like to discuss Preliminary Estimate ${d.referenceId}.`,
    `Business: ${d.businessName || "—"}`,
    `Industry: ${industry.name}`,
    `Package: ${totals.pkg.name} (${formatINR(totals.pkg.monthlyPriceINR)}/mo)`,
    totals.pkg.minMonths > 1
      ? `Min Commitment: ${totals.pkg.minMonths} months (${formatINR(totals.pkg.minCommitmentINR)})`
      : `Commitment: Month-to-month`,
    totals.selectedAddons.length > 0
      ? `Add-Ons: ${totals.selectedAddons.map((a) => `${a.name} (${formatINR(a.priceINR)} ${a.billingType})`).join(", ")}`
      : null,
    hasNewYearBonus
      ? `New Year Bonus (Added Value, Non-Monetary): Complimentary Jewellery Brand & Instagram Audit + Campaign Creative Concept`
      : null,
    `Estimated Min Agency Total: ${formatINR(totals.minimumAgencyCommitment)}`,
    `Contact: ${d.contactName} (${d.phone})`,
    d.notes ? `Notes: ${d.notes}` : null,
  ].filter(Boolean);

  const whatsappUrl = `https://wa.me/918789777497?text=${encodeURIComponent(waLines.join("\n"))}`;

  const hasSupabase = Boolean(
    process.env.SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY
  );
  const hasResend = Boolean(
    process.env.RESEND_API_KEY &&
      process.env.CONTACT_TO_EMAIL &&
      process.env.CONTACT_FROM_EMAIL
  );

  if (!hasSupabase && !hasResend) {
    return NextResponse.json(
      {
        ok: false,
        configured: false,
        bonusApplied: hasNewYearBonus ? NEW_YEAR_OFFER.slug : null,
        whatsappUrl,
        serverTotals: {
          monthlyTotal: totals.monthlyTotal,
          minimumAgencyCommitment: totals.minimumAgencyCommitment,
          minMonths: totals.minimumMonths,
        },
        message:
          "Online quotation storage is not connected yet. Send this exact verified estimate on WhatsApp with one click.",
      },
      { status: 503 }
    );
  }

  try {
    if (hasSupabase) {
      const url = process.env.SUPABASE_URL!;
      const key = process.env.SUPABASE_SERVICE_ROLE_KEY!;
      const res = await fetch(`${url.replace(/\/$/, "")}/rest/v1/enquiries`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          apikey: key,
          Authorization: `Bearer ${key}`,
          Prefer: "return=minimal",
        },
        body: JSON.stringify({
          name: d.contactName,
          business_name: d.businessName || null,
          email: d.email || "not-provided@placeholder.local",
          whatsapp: d.phone,
          industry: industry.name,
          services: d.selectedServices,
          budget: `${totals.pkg.name} ${formatINR(totals.monthlyTotal)}/mo (min ${formatINR(totals.minimumAgencyCommitment)})`,
          timeline: `${totals.minimumMonths} mo min`,
          description: `[${d.referenceId}] Stage: ${d.stage || "—"} | Objective: ${d.objective || "—"} | Add-ons: ${totals.selectedAddons.map((a) => a.name).join(", ") || "None"}${hasNewYearBonus ? " | Bonus: New Year Audit & Campaign Concept (added value)" : ""} | Notes: ${d.notes || "—"}`,
          existing_presence: d.website || d.social || null,
          consent: d.consent,
        }),
      });
      if (!res.ok) throw new Error(`Supabase HTTP ${res.status}`);
    }

    if (hasResend) {
      const apiKey = process.env.RESEND_API_KEY!;
      const to = process.env.CONTACT_TO_EMAIL!;
      const from = process.env.CONTACT_FROM_EMAIL!;
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
          from,
          to: [to],
          subject: `Preliminary Estimate ${d.referenceId} — ${industry.name} (${totals.pkg.name})`,
          html: `<div style="font-family:Inter,Arial,sans-serif;color:#17151D">
            <h2>Preliminary Estimate ${esc(d.referenceId)}</h2>
            <p><strong>Business:</strong> ${esc(d.businessName || "—")}</p>
            <p><strong>Industry:</strong> ${esc(industry.name)}</p>
            <p><strong>Package:</strong> ${esc(totals.pkg.name)} (${formatINR(totals.pkg.monthlyPriceINR)}/mo)</p>
            ${hasNewYearBonus ? `<p><strong>New Year Bonus (Added Value):</strong> Complimentary Jewellery Brand &amp; Instagram Audit + Campaign Creative Concept</p>` : ""}
            <p><strong>Min Agency Total:</strong> ${formatINR(totals.minimumAgencyCommitment)}</p>
            <p><strong>Contact:</strong> ${esc(d.contactName)} · ${esc(d.phone)} · ${esc(d.email || "—")}</p>
            <p><strong>Notes:</strong> ${esc(d.notes || "—")}</p>
          </div>`,
        }),
      });
      if (!res.ok) throw new Error(`Resend HTTP ${res.status}`);
    }
  } catch (err) {
    console.error("Quotation API error:", err);
    return NextResponse.json(
      { ok: false, configured: true, whatsappUrl, message: "Server issue saving quote. Use WhatsApp below." },
      { status: 502 }
    );
  }

  return NextResponse.json({
    ok: true,
    referenceId: d.referenceId,
    bonusApplied: hasNewYearBonus ? NEW_YEAR_OFFER.slug : null,
    whatsappUrl,
    serverTotals: {
      monthlyTotal: totals.monthlyTotal,
      minimumAgencyCommitment: totals.minimumAgencyCommitment,
      minMonths: totals.minimumMonths,
    },
    message: `Quotation request ${d.referenceId} received. You can also continue directly on WhatsApp.`,
  });
}
