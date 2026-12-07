/**
 * Demo-request intake for the landing page contact form.
 *
 * Receives JSON from <ContactForm /> and forwards the request to the sales
 * inbox with Resend. Nothing is stored; the email is the only record.
 *
 * Env (see .env.example):
 *   RESEND_API_KEY      Resend API key.
 *   CONTACT_FROM_EMAIL  Sender on the Resend-verified domain.
 *   CONTACT_TO_EMAILS   Comma-separated recipients.
 */

import { Resend } from "resend";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const FALLBACK_FROM = "vidhyalaya@stratigocollectives.com";
const FALLBACK_TO = [
  "basabjha.13@gmail.com",
  "srijaldangol@gmail.com",
  "info@stratigo.com.np",
  "support@stratigo.com.np",
];

const MAX_LEN = { school: 120, name: 100, phone: 40, email: 160, message: 2000 };

type Field = keyof typeof MAX_LEN;

type Payload = Record<Field, string>;

/** Very small in-memory throttle: 5 submissions per IP per 10 minutes. */
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, number[]>();

function throttled(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear(); // keep the map from growing unbounded
  return recent.length > MAX_PER_WINDOW;
}

function readString(value: unknown, max: number): string {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, max);
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function oneLine(value: string): string {
  return value.replace(/[\r\n]+/g, " ").trim();
}

function recipients(): string[] {
  const configured = (process.env.CONTACT_TO_EMAILS ?? "")
    .split(",")
    .map((address) => address.trim())
    .filter(Boolean);
  return configured.length > 0 ? configured : FALLBACK_TO;
}

function emailBody(payload: Payload, submittedAt: string): string {
  const rows: Array<[string, string]> = [
    ["School / college", payload.school],
    ["Name", payload.name],
    ["Phone / WhatsApp", payload.phone],
    ["Email", payload.email || "—"],
    ["Submitted", submittedAt],
  ];

  const table = rows
    .map(
      ([label, value]) => `
        <tr>
          <td style="padding:8px 14px 8px 0;color:#6b7a72;font-size:13px;white-space:nowrap;vertical-align:top">${escapeHtml(
            label,
          )}</td>
          <td style="padding:8px 0;color:#0f2a20;font-size:14px;font-weight:600">${escapeHtml(value)}</td>
        </tr>`,
    )
    .join("");

  const notes = payload.message
    ? `<div style="margin-top:22px;padding:16px;background:#f4f7f5;border-radius:10px;border:1px solid #e2e9e4">
         <p style="margin:0 0 8px;color:#6b7a72;font-size:12px;letter-spacing:.08em;text-transform:uppercase">Anything we should know</p>
         <p style="margin:0;color:#0f2a20;font-size:14px;line-height:1.65;white-space:pre-wrap">${escapeHtml(
           payload.message,
         )}</p>
       </div>`
    : "";

  return `<!doctype html>
<html lang="en">
  <body style="margin:0;padding:24px;background:#eef2ef;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif">
    <div style="max-width:560px;margin:0 auto;background:#ffffff;border-radius:14px;padding:28px 26px;border:1px solid #dfe7e1">
      <p style="margin:0;color:#1c6b4b;font-size:12px;font-weight:700;letter-spacing:.1em;text-transform:uppercase">Vidhyalaya EMIS</p>
      <h1 style="margin:8px 0 0;font-size:20px;color:#0f2a20;letter-spacing:-.02em">New demo request</h1>
      <p style="margin:6px 0 22px;color:#6b7a72;font-size:13.5px">${escapeHtml(
        payload.school,
      )} asked for a demo from the website.</p>
      <table role="presentation" cellpadding="0" cellspacing="0" style="width:100%;border-collapse:collapse">${table}
      </table>
      ${notes}
      <p style="margin:24px 0 0;color:#8a978f;font-size:12px">Reply to this email to reach ${
        payload.email ? escapeHtml(payload.email) : "the sender"
      }${payload.email ? "" : ` (phone ${escapeHtml(payload.phone)})`}.</p>
    </div>
  </body>
</html>`;
}

function textBody(payload: Payload, submittedAt: string): string {
  return [
    "New demo request — Vidhyalaya EMIS",
    "",
    `School / college: ${payload.school}`,
    `Name: ${payload.name}`,
    `Phone / WhatsApp: ${payload.phone}`,
    `Email: ${payload.email || "—"}`,
    `Submitted: ${submittedAt}`,
    "",
    payload.message ? `Anything we should know:\n${payload.message}` : "No extra notes.",
  ].join("\n");
}

export async function POST(request: Request) {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error("[contact] RESEND_API_KEY is not set");
    return Response.json({ error: "Email is not configured." }, { status: 500 });
  }

  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip") ||
    "unknown";
  if (throttled(ip)) {
    return Response.json(
      { error: "Too many requests. Please try again later or call us." },
      { status: 429 },
    );
  }

  let raw: unknown;
  try {
    raw = await request.json();
  } catch {
    return Response.json({ error: "Invalid request body." }, { status: 400 });
  }

  const body = (raw ?? {}) as Record<string, unknown>;

  // Hidden honeypot: real visitors never fill this in.
  if (readString(body.company, 100)) {
    return Response.json({ ok: true });
  }

  const payload: Payload = {
    school: readString(body.school, MAX_LEN.school),
    name: readString(body.name, MAX_LEN.name),
    phone: readString(body.phone, MAX_LEN.phone),
    email: readString(body.email, MAX_LEN.email),
    message: readString(body.message, MAX_LEN.message),
  };

  if (!payload.school || !payload.name || !payload.phone) {
    return Response.json(
      { error: "School, name and phone are required." },
      { status: 400 },
    );
  }
  if (payload.email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(payload.email)) {
    return Response.json({ error: "That email address looks invalid." }, { status: 400 });
  }

  const submittedAt = new Date().toLocaleString("en-GB", {
    timeZone: "Asia/Kathmandu",
    dateStyle: "medium",
    timeStyle: "short",
  });

  const resend = new Resend(apiKey);

  try {
    const { error } = await resend.emails.send({
      from: `Vidhyalaya EMIS <${process.env.CONTACT_FROM_EMAIL || FALLBACK_FROM}>`,
      to: recipients(),
      replyTo: payload.email || undefined,
      subject: `Demo request — ${oneLine(payload.school)} (${oneLine(payload.name)})`,
      html: emailBody(payload, submittedAt),
      text: textBody(payload, submittedAt),
      tags: [{ name: "source", value: "landing-contact-form" }],
    });

    if (error) {
      console.error("[contact] Resend rejected the email:", error);
      return Response.json(
        { error: "We could not send your request. Please call or WhatsApp us." },
        { status: 502 },
      );
    }

    return Response.json({ ok: true });
  } catch (cause) {
    console.error("[contact] Unexpected Resend failure:", cause);
    return Response.json(
      { error: "We could not send your request. Please call or WhatsApp us." },
      { status: 500 },
    );
  }
}
