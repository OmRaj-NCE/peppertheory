"use client";

import { useState } from "react";
import Link from "next/link";
import { AlertTriangle, CheckCircle2, Loader2, MessageCircle, Send } from "lucide-react";
import {
  BUDGET_OPTIONS,
  buildWhatsAppEnquirySummary,
  enquirySchema,
  INDUSTRY_OPTIONS,
  SERVICE_OPTIONS,
  TIMELINE_OPTIONS,
} from "@/lib/validation";
import { cn } from "@/lib/utils";

interface FormState {
  name: string;
  businessName: string;
  email: string;
  whatsapp: string;
  industry: string;
  services: string[];
  budget: string;
  timeline: string;
  description: string;
  existingPresence: string;
  consent: boolean;
  honeypot: string;
}

const INITIAL_STATE: FormState = {
  name: "",
  businessName: "",
  email: "",
  whatsapp: "",
  industry: "",
  services: [],
  budget: "",
  timeline: "",
  description: "",
  existingPresence: "",
  consent: false,
  honeypot: "",
};

type SubmitOutcome =
  | { kind: "idle" }
  | { kind: "success"; message: string; whatsappUrl: string }
  | { kind: "unconfigured"; message: string; whatsappUrl: string }
  | { kind: "error"; message: string; whatsappUrl?: string };

export function ContactForm() {
  const [form, setForm] = useState<FormState>(INITIAL_STATE);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [outcome, setOutcome] = useState<SubmitOutcome>({ kind: "idle" });

  const toggleService = (service: string) => {
    setForm((prev) => ({
      ...prev,
      services: prev.services.includes(service)
        ? prev.services.filter((s) => s !== service)
        : [...prev.services, service],
    }));
    setFieldErrors((prev) => {
      const next = { ...prev };
      delete next.services;
      return next;
    });
  };

  const setField = <K extends keyof FormState>(key: K, value: FormState[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (fieldErrors[key]) {
      setFieldErrors((prev) => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setOutcome({ kind: "idle" });

    // Client-side validation first
    const parsed = enquirySchema.safeParse(form);
    if (!parsed.success) {
      const errs: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const k = String(issue.path[0] ?? "form");
        if (!errs[k]) errs[k] = issue.message;
      }
      setFieldErrors(errs);
      setOutcome({
        kind: "error",
        message: "Please check the highlighted fields before sending.",
      });
      return;
    }

    setFieldErrors({});
    setSubmitting(true);

    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });
      const json = (await res.json()) as {
        ok?: boolean;
        configured?: boolean;
        message?: string;
        fieldErrors?: Record<string, string>;
        whatsappUrl?: string;
      };

      const fallbackWa = json.whatsappUrl ?? buildWhatsAppEnquirySummary(parsed.data);

      if (res.ok && json.ok) {
        setOutcome({
          kind: "success",
          message:
            json.message ?? "Thank you — your enquiry has been received.",
          whatsappUrl: fallbackWa,
        });
        setForm(INITIAL_STATE);
        return;
      }

      if (json.fieldErrors) {
        setFieldErrors(json.fieldErrors);
      }

      if (res.status === 503 && json.configured === false) {
        setOutcome({
          kind: "unconfigured",
          message:
            json.message ??
            "Online form backend is not connected yet. Send this validated brief directly on WhatsApp.",
          whatsappUrl: fallbackWa,
        });
        return;
      }

      setOutcome({
        kind: "error",
        message:
          json.message ??
          "Could not submit your enquiry right now. Please try WhatsApp below.",
        whatsappUrl: fallbackWa,
      });
    } catch {
      setOutcome({
        kind: "error",
        message:
          "Network error while sending your brief. You can send it directly on WhatsApp below.",
        whatsappUrl: buildWhatsAppEnquirySummary(parsed.data),
      });
    } finally {
      setSubmitting(false);
    }
  };

  const inputClass = (hasErr?: boolean) =>
    cn(
      "w-full rounded-2xl border bg-[#F5F0E8] px-4 py-3 text-sm text-[#17151D] placeholder:text-[#524E5D]/60 transition-colors focus:border-[#5265F5] focus:outline-none",
      hasErr ? "border-[#FF7357] ring-1 ring-[#FF7357]/40" : "border-[#17151D]/16"
    );

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="space-y-6 rounded-[2.25rem] border border-[#17151D]/12 bg-[#EDE6DA] p-6 sm:p-9 lg:p-10"
    >
      {/* Hidden Honeypot Anti-Spam Field */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="pt-honeypot">Leave this empty</label>
        <input
          id="pt-honeypot"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={form.honeypot}
          onChange={(e) => setField("honeypot", e.target.value)}
        />
      </div>

      {/* Name & Business */}
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="pt-name"
            className="mb-1.5 block font-display text-xs font-semibold uppercase tracking-[0.12em] text-[#17151D]"
          >
            Your Name *
          </label>
          <input
            id="pt-name"
            type="text"
            autoComplete="name"
            placeholder="e.g. Aarav Verma"
            value={form.name}
            onChange={(e) => setField("name", e.target.value)}
            className={inputClass(Boolean(fieldErrors.name))}
          />
          {fieldErrors.name && (
            <p className="mt-1 text-xs font-medium text-[#c0361b]">{fieldErrors.name}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="pt-business"
            className="mb-1.5 block font-display text-xs font-semibold uppercase tracking-[0.12em] text-[#17151D]"
          >
            Business Name
          </label>
          <input
            id="pt-business"
            type="text"
            autoComplete="organization"
            placeholder="Brand or company name"
            value={form.businessName}
            onChange={(e) => setField("businessName", e.target.value)}
            className={inputClass()}
          />
        </div>
      </div>

      {/* Email & WhatsApp */}
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="pt-email"
            className="mb-1.5 block font-display text-xs font-semibold uppercase tracking-[0.12em] text-[#17151D]"
          >
            Email Address *
          </label>
          <input
            id="pt-email"
            type="email"
            autoComplete="email"
            placeholder="you@company.com"
            value={form.email}
            onChange={(e) => setField("email", e.target.value)}
            className={inputClass(Boolean(fieldErrors.email))}
          />
          {fieldErrors.email && (
            <p className="mt-1 text-xs font-medium text-[#c0361b]">{fieldErrors.email}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="pt-whatsapp"
            className="mb-1.5 block font-display text-xs font-semibold uppercase tracking-[0.12em] text-[#17151D]"
          >
            WhatsApp Number *
          </label>
          <input
            id="pt-whatsapp"
            type="tel"
            autoComplete="tel"
            placeholder="+91 98XXXXXXXX"
            value={form.whatsapp}
            onChange={(e) => setField("whatsapp", e.target.value)}
            className={inputClass(Boolean(fieldErrors.whatsapp))}
          />
          {fieldErrors.whatsapp && (
            <p className="mt-1 text-xs font-medium text-[#c0361b]">{fieldErrors.whatsapp}</p>
          )}
        </div>
      </div>

      {/* Industry, Budget, Timeline */}
      <div className="grid gap-5 sm:grid-cols-3">
        <div>
          <label
            htmlFor="pt-industry"
            className="mb-1.5 block font-display text-xs font-semibold uppercase tracking-[0.12em] text-[#17151D]"
          >
            Industry *
          </label>
          <select
            id="pt-industry"
            value={form.industry}
            onChange={(e) => setField("industry", e.target.value)}
            className={inputClass(Boolean(fieldErrors.industry))}
          >
            <option value="">Select industry</option>
            {INDUSTRY_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
          {fieldErrors.industry && (
            <p className="mt-1 text-xs font-medium text-[#c0361b]">{fieldErrors.industry}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="pt-budget"
            className="mb-1.5 block font-display text-xs font-semibold uppercase tracking-[0.12em] text-[#17151D]"
          >
            Approximate Budget
          </label>
          <select
            id="pt-budget"
            value={form.budget}
            onChange={(e) => setField("budget", e.target.value)}
            className={inputClass()}
          >
            <option value="">Select range</option>
            {BUDGET_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="pt-timeline"
            className="mb-1.5 block font-display text-xs font-semibold uppercase tracking-[0.12em] text-[#17151D]"
          >
            Timeline
          </label>
          <select
            id="pt-timeline"
            value={form.timeline}
            onChange={(e) => setField("timeline", e.target.value)}
            className={inputClass()}
          >
            <option value="">Select timeline</option>
            {TIMELINE_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Required Services Multi-Select */}
      <div>
        <span className="mb-2 block font-display text-xs font-semibold uppercase tracking-[0.12em] text-[#17151D]">
          Services Needed *
        </span>
        <div className="flex flex-wrap gap-2">
          {SERVICE_OPTIONS.map((service) => {
            const active = form.services.includes(service);
            return (
              <button
                key={service}
                type="button"
                aria-pressed={active}
                onClick={() => toggleService(service)}
                className={cn(
                  "rounded-full border px-3.5 py-2 font-display text-xs font-semibold transition-all duration-200",
                  active
                    ? "border-[#17151D] bg-[#17151D] text-[#C7F36B]"
                    : "border-[#17151D]/16 bg-[#F5F0E8] text-[#17151D] hover:border-[#17151D]/45"
                )}
              >
                {service}
              </button>
            );
          })}
        </div>
        {fieldErrors.services && (
          <p className="mt-1.5 text-xs font-medium text-[#c0361b]">{fieldErrors.services}</p>
        )}
      </div>

      {/* Existing Website or Social */}
      <div>
        <label
          htmlFor="pt-existing"
          className="mb-1.5 block font-display text-xs font-semibold uppercase tracking-[0.12em] text-[#17151D]"
        >
          Existing Website or Social Handle
        </label>
        <input
          id="pt-existing"
          type="text"
          placeholder="https://... or @handle"
          value={form.existingPresence}
          onChange={(e) => setField("existingPresence", e.target.value)}
          className={inputClass()}
        />
      </div>

      {/* Project Description */}
      <div>
        <label
          htmlFor="pt-desc"
          className="mb-1.5 block font-display text-xs font-semibold uppercase tracking-[0.12em] text-[#17151D]"
        >
          Project Description *
        </label>
        <textarea
          id="pt-desc"
          rows={5}
          placeholder="Share what you're building, the challenge you want to solve, and any helpful context. Please do not include passwords or sensitive medical records."
          value={form.description}
          onChange={(e) => setField("description", e.target.value)}
          className={inputClass(Boolean(fieldErrors.description))}
        />
        {fieldErrors.description && (
          <p className="mt-1 text-xs font-medium text-[#c0361b]">{fieldErrors.description}</p>
        )}
      </div>

      {/* Consent */}
      <div>
        <label className="flex cursor-pointer items-start gap-3 text-xs sm:text-sm leading-relaxed text-[#524E5D]">
          <input
            type="checkbox"
            checked={form.consent}
            onChange={(e) => setField("consent", e.target.checked)}
            className="mt-1 h-4 w-4 shrink-0 rounded border-[#17151D]/30 accent-[#17151D]"
          />
          <span>
            I agree that Pepper Theory may use these details to respond to my
            enquiry in line with the{" "}
            <Link
              href="/privacy-policy"
              className="font-medium text-[#17151D] underline decoration-[#FF7357] underline-offset-2"
            >
              Privacy Policy
            </Link>
            .
          </span>
        </label>
        {fieldErrors.consent && (
          <p className="mt-1.5 text-xs font-medium text-[#c0361b]">{fieldErrors.consent}</p>
        )}
      </div>

      {/* Outcome Banner */}
      {outcome.kind === "success" && (
        <div
          role="status"
          className="rounded-2xl border border-[#17151D]/15 bg-[#C7F36B]/45 p-5 text-[#17151D]"
        >
          <div className="flex items-start gap-3">
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
            <div className="space-y-3">
              <p className="text-sm font-semibold">{outcome.message}</p>
              <a
                href={outcome.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#17151D] px-4 py-2 font-display text-xs font-semibold uppercase tracking-[0.1em] text-[#C7F36B]"
              >
                <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                Also open on WhatsApp
              </a>
            </div>
          </div>
        </div>
      )}

      {outcome.kind === "unconfigured" && (
        <div
          role="alert"
          className="rounded-2xl border border-[#FF7357] bg-[#17151D] p-5 text-[#F5F0E8]"
        >
          <div className="flex items-start gap-3">
            <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-[#FF7357]" aria-hidden="true" />
            <div className="space-y-3">
              <p className="font-display text-sm font-bold text-[#C7F36B]">
                Direct WhatsApp handoff ready
              </p>
              <p className="text-sm leading-relaxed text-[#F5F0E8]/80">
                {outcome.message}
              </p>
              <a
                href={outcome.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#FF7357] px-5 py-2.5 font-display text-xs font-semibold uppercase tracking-[0.1em] text-[#17151D] transition-colors hover:bg-[#ff866f]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Send This Brief on WhatsApp
              </a>
            </div>
          </div>
        </div>
      )}

      {outcome.kind === "error" && (
        <div
          role="alert"
          className="rounded-2xl border border-[#FF7357]/60 bg-[#FF7357]/12 p-4 text-[#17151D]"
        >
          <p className="text-sm font-medium">{outcome.message}</p>
          {outcome.whatsappUrl && (
            <a
              href={outcome.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex items-center gap-1.5 font-display text-xs font-semibold uppercase tracking-[0.1em] text-[#17151D] underline decoration-[#FF7357] underline-offset-4"
            >
              <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
              Send via WhatsApp instead
            </a>
          )}
        </div>
      )}

      {/* Submit */}
      <div className="flex flex-wrap items-center gap-4 pt-2">
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex items-center justify-center gap-2 rounded-full bg-[#17151D] px-7 py-4 font-display text-xs font-semibold uppercase tracking-[0.12em] text-[#F5F0E8] transition-all hover:bg-[#FF7357] hover:text-[#17151D] disabled:opacity-60"
        >
          {submitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              Sending Brief…
            </>
          ) : (
            <>
              <Send className="h-4 w-4" aria-hidden="true" />
              Send Project Brief
            </>
          )}
        </button>
        <span className="text-xs text-[#524E5D]">
          * Required fields · Zero spam
        </span>
      </div>
    </form>
  );
}
