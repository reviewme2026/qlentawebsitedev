import { NextRequest, NextResponse } from "next/server";
import { promises as fs } from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import nodemailer from "nodemailer";

export const runtime = "nodejs";

interface EnquiryPayload {
  name: string;
  businessName: string;
  email: string;
  countryCode: string;
  phone: string;
  industry: string;
  solution: string;
  monthlyCallVolume?: string;
  requirements?: string;
  packageTier?: string;
  source?: string;
}

function escapeHtml(input: string): string {
  return input
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function sanitizeString(value: unknown, maxLength = 500): string {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, maxLength);
}

function isWebhookConfigured(): boolean {
  return Boolean(process.env.ENQUIRY_WEBHOOK_URL?.trim());
}

function isSmtpConfigured(): boolean {
  return Boolean(
    process.env.SMTP_HOST?.trim() &&
      process.env.ENQUIRY_RECIPIENT_EMAIL?.trim()
  );
}

export async function GET() {
  return NextResponse.json({
    ok: true,
    service: "qlenta-enquiries",
    channels: {
      webhookConfigured: isWebhookConfigured(),
      smtpConfigured: isSmtpConfigured(),
      localStoreEnabled: process.env.DISABLE_LOCAL_ENQUIRY_STORE !== "true",
    },
  });
}

export async function POST(request: NextRequest) {
  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON request body." },
      { status: 400 }
    );
  }

  const name = sanitizeString(body.name, 120);
  const businessName = sanitizeString(body.businessName, 160);
  const email = sanitizeString(body.email, 180);
  const countryCode = sanitizeString(body.countryCode, 8);
  const rawPhone = sanitizeString(body.phone, 24).replace(/[\s\-()]/g, "");
  const industry = sanitizeString(body.industry, 100);
  const solution = sanitizeString(body.solution, 140);
  const monthlyCallVolume = sanitizeString(body.monthlyCallVolume, 80);
  const requirements = sanitizeString(body.requirements, 2000);
  const packageTier = sanitizeString(body.packageTier, 40);
  const source = sanitizeString(body.source, 80) || "website";

  if (!name || !businessName || !email || !rawPhone || !industry || !solution) {
    return NextResponse.json(
      { ok: false, error: "Please complete all required fields." },
      { status: 400 }
    );
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json(
      { ok: false, error: "Please provide a valid business email address." },
      { status: 400 }
    );
  }

  if (!/^\+\d{1,5}$/.test(countryCode) || !/^\d{6,15}$/.test(rawPhone)) {
    return NextResponse.json(
      {
        ok: false,
        error: "Please provide a valid country code and phone number.",
      },
      { status: 400 }
    );
  }

  const enquiryId = `QLT-${Date.now().toString(36).toUpperCase()}-${crypto
    .randomBytes(2)
    .toString("hex")
    .toUpperCase()}`;

  const record: EnquiryPayload & {
    enquiryId: string;
    fullPhone: string;
    submittedAt: string;
  } = {
    enquiryId,
    name,
    businessName,
    email,
    countryCode,
    phone: rawPhone,
    fullPhone: `${countryCode} ${rawPhone}`,
    industry,
    solution,
    monthlyCallVolume: monthlyCallVolume || undefined,
    requirements: requirements || undefined,
    packageTier: packageTier || undefined,
    source,
    submittedAt: new Date().toISOString(),
  };

  const deliveredVia: string[] = [];
  const deliveryFailures: string[] = [];

  // 1. Optional CRM / Automation Webhook delivery
  const webhookUrl = process.env.ENQUIRY_WEBHOOK_URL?.trim();
  if (webhookUrl) {
    try {
      const headers: Record<string, string> = {
        "Content-Type": "application/json",
      };
      const secret = process.env.ENQUIRY_WEBHOOK_SECRET?.trim();
      if (secret) {
        headers["X-Qlenta-Webhook-Secret"] = secret;
      }

      const webhookResponse = await fetch(webhookUrl, {
        method: "POST",
        headers,
        body: JSON.stringify(record),
        signal: AbortSignal.timeout(8000),
      });

      if (!webhookResponse.ok) {
        deliveryFailures.push(`webhook(${webhookResponse.status})`);
      } else {
        deliveredVia.push("webhook");
      }
    } catch {
      deliveryFailures.push("webhook(network_error)");
    }
  }

  // 2. Optional SMTP Email notification
  const smtpHost = process.env.SMTP_HOST?.trim();
  const recipientEmail = process.env.ENQUIRY_RECIPIENT_EMAIL?.trim();
  if (smtpHost && recipientEmail) {
    try {
      const port = Number(process.env.SMTP_PORT || "587");
      const secure = process.env.SMTP_SECURE === "true";
      const user = process.env.SMTP_USER?.trim();
      const pass = process.env.SMTP_PASS?.trim();
      const fromAddress =
        process.env.SMTP_FROM?.trim() || user || "no-reply@qlenta.com";

      const transporter = nodemailer.createTransport({
        host: smtpHost,
        port,
        secure,
        auth: user && pass ? { user, pass } : undefined,
      });

      await transporter.sendMail({
        from: fromAddress,
        to: recipientEmail,
        replyTo: email,
        subject: `[Qlenta Enquiry ${enquiryId}] ${businessName} — ${solution}`,
        text: [
          `New Qlenta Business Enquiry (${enquiryId})`,
          `Name: ${name}`,
          `Business: ${businessName}`,
          `Email: ${email}`,
          `Phone: ${record.fullPhone}`,
          `Industry: ${industry}`,
          `Solution: ${solution}`,
          packageTier ? `Package Tier: ${packageTier}` : "",
          monthlyCallVolume ? `Monthly Call Volume: ${monthlyCallVolume}` : "",
          requirements ? `Requirements: ${requirements}` : "",
          `Source: ${source}`,
          `Submitted At: ${record.submittedAt}`,
        ]
          .filter(Boolean)
          .join("\n"),
        html: `
          <h2>New Qlenta Business Enquiry (${escapeHtml(enquiryId)})</h2>
          <table cellpadding="6" cellspacing="0" border="1" style="border-collapse:collapse;font-family:sans-serif;font-size:14px;">
            <tr><td><strong>Name</strong></td><td>${escapeHtml(name)}</td></tr>
            <tr><td><strong>Business</strong></td><td>${escapeHtml(businessName)}</td></tr>
            <tr><td><strong>Email</strong></td><td>${escapeHtml(email)}</td></tr>
            <tr><td><strong>Phone</strong></td><td>${escapeHtml(record.fullPhone)}</td></tr>
            <tr><td><strong>Industry</strong></td><td>${escapeHtml(industry)}</td></tr>
            <tr><td><strong>Solution</strong></td><td>${escapeHtml(solution)}</td></tr>
            ${packageTier ? `<tr><td><strong>Package Tier</strong></td><td>${escapeHtml(packageTier)}</td></tr>` : ""}
            ${monthlyCallVolume ? `<tr><td><strong>Monthly Volume</strong></td><td>${escapeHtml(monthlyCallVolume)}</td></tr>` : ""}
            ${requirements ? `<tr><td><strong>Requirements</strong></td><td>${escapeHtml(requirements)}</td></tr>` : ""}
            <tr><td><strong>Source</strong></td><td>${escapeHtml(source)}</td></tr>
            <tr><td><strong>Submitted</strong></td><td>${escapeHtml(record.submittedAt)}</td></tr>
          </table>
        `,
      });

      deliveredVia.push("email");
    } catch {
      deliveryFailures.push("smtp(send_failed)");
    }
  }

  // 3. Persistent backend JSONL store (unless disabled)
  if (process.env.DISABLE_LOCAL_ENQUIRY_STORE !== "true") {
    try {
      const dataDir = path.join(process.cwd(), "data");
      await fs.mkdir(dataDir, { recursive: true });
      const filePath = path.join(dataDir, "enquiries.jsonl");
      await fs.appendFile(filePath, `${JSON.stringify(record)}\n`, "utf8");
      deliveredVia.push("server-store");
    } catch {
      deliveryFailures.push("server-store(write_failed)");
    }
  }

  // If external integrations were configured and failed, or if zero channels succeeded, do NOT fake success.
  if (
    (webhookUrl && !deliveredVia.includes("webhook")) ||
    (smtpHost && recipientEmail && !deliveredVia.includes("email")) ||
    deliveredVia.length === 0
  ) {
    console.error("Enquiry delivery failure:", {
      enquiryId,
      deliveryFailures,
    });
    return NextResponse.json(
      {
        ok: false,
        error:
          "Enquiry delivery endpoint failed or is not configured. Please check backend delivery configuration.",
      },
      { status: 502 }
    );
  }

  return NextResponse.json(
    {
      ok: true,
      enquiryId,
      deliveredVia,
    },
    { status: 201 }
  );
}
