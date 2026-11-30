"use client";

import React, { useState } from "react";
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Loader2,
  MessageCircle,
} from "lucide-react";
import { getWhatsAppHref } from "@/lib/config";

export interface EnquiryFormProps {
  defaultSolution?: string;
  defaultIndustry?: string;
  packageTier?: string;
  source?: string;
  compact?: boolean;
  onSuccess?: () => void;
}

const COUNTRY_CODES = [
  { code: "+91", label: "India (+91)" },
  { code: "+971", label: "UAE (+971)" },
  { code: "+1", label: "USA / Canada (+1)" },
  { code: "+44", label: "UK (+44)" },
  { code: "+65", label: "Singapore (+65)" },
  { code: "+61", label: "Australia (+61)" },
  { code: "+49", label: "Germany (+49)" },
  { code: "other", label: "Other" },
];

const INDUSTRIES = [
  "Real Estate",
  "Healthcare",
  "Education",
  "E-commerce",
  "Hospitality",
  "Financial Services",
  "Other Business",
];

const SOLUTIONS = [
  "AI Inbound Calling Agents",
  "AI Outbound Calling Agents",
  "AI Lead Qualification",
  "AI Appointment Booking",
  "AI Customer Support",
  "AI Follow-Up Agents",
  "Custom Multi-Agent Workflow",
];

const CALL_VOLUMES = [
  "Under 500 calls / month",
  "500 – 2,000 calls / month",
  "2,000 – 10,000 calls / month",
  "10,000+ calls / month",
  "Not sure yet",
];

export function EnquiryForm({
  defaultSolution = "",
  defaultIndustry = "",
  packageTier = "",
  source = "website",
  compact = false,
  onSuccess,
}: EnquiryFormProps) {
  const [name, setName] = useState("");
  const [businessName, setBusinessName] = useState("");
  const [email, setEmail] = useState("");
  const [countryCode, setCountryCode] = useState("+91");
  const [customCountryCode, setCustomCountryCode] = useState("");
  const [phone, setPhone] = useState("");
  const [industry, setIndustry] = useState(defaultIndustry);
  const [solution, setSolution] = useState(defaultSolution);
  const [monthlyCallVolume, setMonthlyCallVolume] = useState("");
  const [requirements, setRequirements] = useState(
    packageTier ? `Interested in the ${packageTier} service scope. ` : ""
  );

  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [submittedRecord, setSubmittedRecord] = useState<{
    id: string;
    referenceName: string;
    channels: string[];
  } | null>(null);

  const whatsappHref = getWhatsAppHref(
    `Hi Qlenta team, I just submitted an enquiry${
      businessName ? ` for ${businessName}` : ""
    } regarding AI voice agents.`
  );

  const resolvedCountryCode =
    countryCode === "other" ? customCountryCode.trim() : countryCode;

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErrorMessage(null);

    if (!name.trim() || !businessName.trim() || !email.trim() || !phone.trim()) {
      setErrorMessage("Please fill in all required contact fields.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setErrorMessage("Please enter a valid business email address.");
      return;
    }

    if (!resolvedCountryCode || !/^\+?\d{1,5}$/.test(resolvedCountryCode)) {
      setErrorMessage("Please select or enter a valid country code.");
      return;
    }

    const digitsOnlyPhone = phone.replace(/[\s\-()]/g, "");
    if (!/^\d{6,15}$/.test(digitsOnlyPhone)) {
      setErrorMessage("Please enter a valid phone number (6–15 digits).");
      return;
    }

    if (!industry) {
      setErrorMessage("Please select your industry.");
      return;
    }

    if (!solution) {
      setErrorMessage("Please select the AI voice agent solution you need.");
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch("/api/enquiries", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: name.trim(),
          businessName: businessName.trim(),
          email: email.trim(),
          countryCode: resolvedCountryCode.startsWith("+")
            ? resolvedCountryCode
            : `+${resolvedCountryCode}`,
          phone: digitsOnlyPhone,
          industry,
          solution,
          monthlyCallVolume: monthlyCallVolume || undefined,
          requirements: requirements.trim() || undefined,
          packageTier: packageTier || undefined,
          source,
        }),
      });

      const payload = await response.json().catch(() => null);

      if (!response.ok || !payload?.ok) {
        throw new Error(
          payload?.error ||
            "We could not submit your enquiry right now. Please check your details and try again."
        );
      }

      setSubmittedRecord({
        id: payload.enquiryId,
        referenceName: name.trim(),
        channels: Array.isArray(payload.deliveredVia) ? payload.deliveredVia : [],
      });
      if (onSuccess) onSuccess();
    } catch (err) {
      setErrorMessage(
        err instanceof Error
          ? err.message
          : "Network error while sending your enquiry. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  }

  if (submittedRecord) {
    return (
      <div className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-6 sm:p-8 text-center">
        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-[#EFF6FF] text-[#2563EB]">
          <CheckCircle2 className="h-8 w-8" />
        </div>
        <h3 className="text-xl font-bold text-[#0B1B6F]">
          Enquiry Received, {submittedRecord.referenceName}
        </h3>
        <p className="mt-2 text-sm text-[#475569] leading-relaxed max-w-md mx-auto">
          Thank you for reaching out to Qlenta. Your enquiry reference is{" "}
          <span className="font-mono font-semibold text-[#0B1B6F]">
            {submittedRecord.id}
          </span>
          . Our team will review your workflow requirements and connect with you
          shortly.
        </p>

        {whatsappHref && (
          <div className="mt-6">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#2563EB]/25 bg-white px-5 py-2.5 text-sm font-semibold text-[#0B1B6F] shadow-sm transition hover:border-[#2563EB] hover:bg-[#EFF6FF]"
            >
              <MessageCircle className="h-4 w-4 text-[#2563EB]" />
              Continue on WhatsApp
            </a>
          </div>
        )}

        <button
          type="button"
          onClick={() => {
            setSubmittedRecord(null);
            setName("");
            setBusinessName("");
            setEmail("");
            setPhone("");
            setRequirements("");
          }}
          className="mt-5 block mx-auto text-xs font-medium text-[#475569] underline underline-offset-4 hover:text-[#0B1B6F]"
        >
          Submit another enquiry
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      {errorMessage && (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
        >
          <AlertCircle className="h-4 w-4 mt-0.5 shrink-0" />
          <span>{errorMessage}</span>
        </div>
      )}

      <div className={`grid gap-4 ${compact ? "sm:grid-cols-2" : "md:grid-cols-2"}`}>
        <div>
          <label
            htmlFor={`name-${source}`}
            className="block text-xs font-semibold uppercase tracking-wide text-[#0B1B6F] mb-1.5"
          >
            Your Name <span className="text-[#EC4899]">*</span>
          </label>
          <input
            id={`name-${source}`}
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Aarav Sharma"
            className="w-full rounded-xl border border-[#E2E8F0] bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/15"
          />
        </div>

        <div>
          <label
            htmlFor={`business-${source}`}
            className="block text-xs font-semibold uppercase tracking-wide text-[#0B1B6F] mb-1.5"
          >
            Business Name <span className="text-[#EC4899]">*</span>
          </label>
          <input
            id={`business-${source}`}
            type="text"
            required
            value={businessName}
            onChange={(e) => setBusinessName(e.target.value)}
            placeholder="e.g. Horizon Realty"
            className="w-full rounded-xl border border-[#E2E8F0] bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/15"
          />
        </div>
      </div>

      <div className={`grid gap-4 ${compact ? "sm:grid-cols-2" : "md:grid-cols-2"}`}>
        <div>
          <label
            htmlFor={`email-${source}`}
            className="block text-xs font-semibold uppercase tracking-wide text-[#0B1B6F] mb-1.5"
          >
            Business Email <span className="text-[#EC4899]">*</span>
          </label>
          <input
            id={`email-${source}`}
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@company.com"
            className="w-full rounded-xl border border-[#E2E8F0] bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/15"
          />
        </div>

        <div>
          <label
            htmlFor={`phone-${source}`}
            className="block text-xs font-semibold uppercase tracking-wide text-[#0B1B6F] mb-1.5"
          >
            Phone Number <span className="text-[#EC4899]">*</span>
          </label>
          <div className="flex gap-2">
            <select
              aria-label="Country code"
              value={countryCode}
              onChange={(e) => setCountryCode(e.target.value)}
              className="w-28 shrink-0 rounded-xl border border-[#E2E8F0] bg-white px-2.5 py-2.5 text-sm text-slate-900 focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/15"
            >
              {COUNTRY_CODES.map((c) => (
                <option key={c.code} value={c.code}>
                  {c.label}
                </option>
              ))}
            </select>
            {countryCode === "other" && (
              <input
                type="text"
                aria-label="Custom country code"
                value={customCountryCode}
                onChange={(e) => setCustomCountryCode(e.target.value)}
                placeholder="+XX"
                className="w-16 shrink-0 rounded-xl border border-[#E2E8F0] bg-white px-2.5 py-2.5 text-sm text-slate-900 focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/15"
              />
            )}
            <input
              id={`phone-${source}`}
              type="tel"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="98765 43210"
              className="min-w-0 flex-1 rounded-xl border border-[#E2E8F0] bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/15"
            />
          </div>
        </div>
      </div>

      <div className={`grid gap-4 ${compact ? "sm:grid-cols-2" : "md:grid-cols-2"}`}>
        <div>
          <label
            htmlFor={`industry-${source}`}
            className="block text-xs font-semibold uppercase tracking-wide text-[#0B1B6F] mb-1.5"
          >
            Industry <span className="text-[#EC4899]">*</span>
          </label>
          <select
            id={`industry-${source}`}
            required
            value={industry}
            onChange={(e) => setIndustry(e.target.value)}
            className="w-full rounded-xl border border-[#E2E8F0] bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/15"
          >
            <option value="">Select your industry</option>
            {INDUSTRIES.map((ind) => (
              <option key={ind} value={ind}>
                {ind}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor={`solution-${source}`}
            className="block text-xs font-semibold uppercase tracking-wide text-[#0B1B6F] mb-1.5"
          >
            Required AI Solution <span className="text-[#EC4899]">*</span>
          </label>
          <select
            id={`solution-${source}`}
            required
            value={solution}
            onChange={(e) => setSolution(e.target.value)}
            className="w-full rounded-xl border border-[#E2E8F0] bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/15"
          >
            <option value="">Select solution</option>
            {SOLUTIONS.map((sol) => (
              <option key={sol} value={sol}>
                {sol}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label
          htmlFor={`volume-${source}`}
          className="block text-xs font-semibold uppercase tracking-wide text-[#0B1B6F] mb-1.5"
        >
          Estimated Monthly Call Volume{" "}
          <span className="text-slate-400 font-normal normal-case">(Optional)</span>
        </label>
        <select
          id={`volume-${source}`}
          value={monthlyCallVolume}
          onChange={(e) => setMonthlyCallVolume(e.target.value)}
          className="w-full rounded-xl border border-[#E2E8F0] bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/15"
        >
          <option value="">Select estimated volume</option>
          {CALL_VOLUMES.map((vol) => (
            <option key={vol} value={vol}>
              {vol}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label
          htmlFor={`req-${source}`}
          className="block text-xs font-semibold uppercase tracking-wide text-[#0B1B6F] mb-1.5"
        >
          Additional Requirements
        </label>
        <textarea
          id={`req-${source}`}
          rows={compact ? 3 : 4}
          value={requirements}
          onChange={(e) => setRequirements(e.target.value)}
          placeholder="Tell us about your call workflow, languages needed (e.g. English, Hindi), or tools you use..."
          className="w-full rounded-xl border border-[#E2E8F0] bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/15"
        />
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center gap-3 pt-2">
        <button
          type="submit"
          disabled={submitting}
          className="qlenta-cta-gradient inline-flex flex-1 items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#2563EB]/20 disabled:opacity-60 cursor-pointer"
        >
          {submitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Submitting Enquiry...
            </>
          ) : (
            <>
              Submit Request
              <ArrowRight className="h-4 w-4" />
            </>
          )}
        </button>

        {whatsappHref && (
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#E2E8F0] bg-white px-5 py-3.5 text-sm font-semibold text-[#0B1B6F] transition hover:border-[#2563EB] hover:bg-[#EFF6FF]"
          >
            <MessageCircle className="h-4 w-4 text-[#2563EB]" />
            WhatsApp Us
          </a>
        )}
      </div>

      <p className="text-[11px] text-[#475569] leading-relaxed">
        By submitting this form, you agree to Qlenta contacting you regarding
        your AI voice agent requirements in accordance with our Privacy Policy.
      </p>
    </form>
  );
}
