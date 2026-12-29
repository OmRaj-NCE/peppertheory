import { NextResponse } from "next/server";
import { buildWhatsAppEnquirySummary, enquirySchema } from "@/lib/validation";

/** Lightweight in-memory sliding window rate limit (5 submissions / 10 min per IP). */
const rateMap = new Map<string, number[]>();
const WINDOW_MS = 10 * 60 * 1000;
const MAX_REQ = 5;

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

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

async function storeInSupabase(data: Record<string, unknown>): Promise<boolean> {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) return false;

  const res = await fetch(`${url.replace(/\/$/, "")}/rest/v1/enquiries`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      apikey: key,
      Authorization: `Bearer ${key}`,
      Prefer: "return=minimal",
    },
    body: JSON.stringify(data),
  });

  if (!res.ok) {
    throw new Error(`Supabase insert failed with HTTP ${res.status}`);
  }
  return true;
}

async function sendResendEmail(
  name: string,
  email: string,
  summaryHtml: string
): Promise<boolean> {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL;
  if (!apiKey || !to || !from) return false;

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      from,
      to: [to],
      reply_to: email,
      subject: `New Pepper Theory Enquiry — ${name}`,
      html: summaryHtml,
    }),
  });

  if (!res.ok) {
    throw new Error(`Resend notification failed with HTTP ${res.status}`);
  }
  return true;
}

export async function POST(request: Request) {
  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "local";

  if (isRateLimited(ip)) {
    return NextResponse.json(
      {
        ok: false,
        message: "Too many submissions in a short time. Please try again later or message us on WhatsApp.",
      },
      { status: 429 }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, message: "Invalid JSON request body." },
      { status: 400 }
    );
  }

  // Honeypot silent reject before returning field errors
  if (
    body &&
    typeof body === "object" &&
    "honeypot" in body &&
    typeof (body as { honeypot?: unknown }).honeypot === "string" &&
    (body as { honeypot: string }).honeypot.length > 0
  ) {
    return NextResponse.json(
      { ok: false, message: "Submission rejected by spam protection." },
      { status: 400 }
    );
  }

  const parsed = enquirySchema.safeParse(body);
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0] ?? "form");
      if (!fieldErrors[key]) fieldErrors[key] = issue.message;
    }
    return NextResponse.json(
      {
        ok: false,
        message: "Please review the highlighted fields.",
        fieldErrors,
      },
      { status: 400 }
    );
  }

  const d = parsed.data;
  const whatsappUrl = buildWhatsAppEnquirySummary(d);

  const hasSupabase = Boolean(
    process.env.SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY
  );
  const hasResend = Boolean(
    process.env.RESEND_API_KEY &&
      process.env.CONTACT_TO_EMAIL &&
      process.env.CONTACT_FROM_EMAIL
  );

  // Strict honesty rule: never fake a successful submission when no backend is configured.
  if (!hasSupabase && !hasResend) {
    return NextResponse.json(
      {
        ok: false,
        configured: false,
        whatsappUrl,
        message:
          "Online form delivery is not connected to Supabase or Resend yet. Send this exact validated brief directly on WhatsApp with one click.",
      },
      { status: 503 }
    );
  }

  let stored = false;
  let emailed = false;

  try {
    if (hasSupabase) {
      stored = await storeInSupabase({
        name: d.name,
        business_name: d.businessName || null,
        email: d.email,
        whatsapp: d.whatsapp,
        industry: d.industry,
        services: d.services,
        budget: d.budget || null,
        timeline: d.timeline || null,
        description: d.description,
        existing_presence: d.existingPresence || null,
        consent: d.consent,
      });
    }

    if (hasResend) {
      const html = `
        <div style="font-family:Inter,Arial,sans-serif;color:#17151D;line-height:1.6;">
          <h2 style="margin-bottom:12px;">New Project Enquiry — Pepper Theory</h2>
          <p><strong>Name:</strong> ${escapeHtml(d.name)}</p>
          <p><strong>Business:</strong> ${escapeHtml(d.businessName || "—")}</p>
          <p><strong>Email:</strong> ${escapeHtml(d.email)}</p>
          <p><strong>WhatsApp:</strong> ${escapeHtml(d.whatsapp)}</p>
          <p><strong>Industry:</strong> ${escapeHtml(d.industry)}</p>
          <p><strong>Services:</strong> ${escapeHtml(d.services.join(", "))}</p>
          <p><strong>Budget:</strong> ${escapeHtml(d.budget || "—")}</p>
          <p><strong>Timeline:</strong> ${escapeHtml(d.timeline || "—")}</p>
          <p><strong>Existing presence:</strong> ${escapeHtml(d.existingPresence || "—")}</p>
          <p><strong>Project description:</strong></p>
          <p>${escapeHtml(d.description).replaceAll("\n", "<br/>")}</p>
        </div>
      `;
      emailed = await sendResendEmail(d.name, d.email, html);
    }
  } catch (err) {
    console.error("Enquiry delivery error:", err);
    return NextResponse.json(
      {
        ok: false,
        configured: true,
        whatsappUrl,
        message:
          "We hit a server issue while saving your enquiry. Please use the WhatsApp button below so nothing is lost.",
      },
      { status: 502 }
    );
  }

  return NextResponse.json({
    ok: true,
    stored,
    emailed,
    whatsappUrl,
    message:
      "Thank you — your enquiry has been received. You can also continue directly on WhatsApp if you prefer.",
  });
}
