// "email.ts"
import "server-only";
import type { ContactValues } from "@/lib/contact";

const escapeHtml = (value: string) =>
  value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

function buildMessage(values: ContactValues) {
  const rows: [string, string][] = [
    ["Name", values.name],
    ["Email", values.email],
    ["Company", values.company || "Not provided"],
    ["Service", values.service],
    ["Budget", values.budget || "Not provided"],
  ];

  const text = [...rows.map(([k, v]) => `${k}: ${v}`), "", "Project details:", values.details].join("\n");

  const html = `<div style="font-family:Arial,sans-serif;color:#111;max-width:600px">
  <h2 style="margin:0 0 16px">New project inquiry</h2>
  <table style="border-collapse:collapse;width:100%">
    ${rows
      .map(
        ([k, v]) =>
          `<tr><td style="padding:8px 16px 8px 0;color:#666;vertical-align:top">${k}</td><td style="padding:8px 0">${escapeHtml(v)}</td></tr>`,
      )
      .join("")}
  </table>
  <h3 style="margin:24px 0 8px">Project details</h3>
  <p style="white-space:pre-wrap;line-height:1.6">${escapeHtml(values.details)}</p>
</div>`;

  return { text, html };
}

export type SendResult = { ok: true } | { ok: false; reason: "not-configured" | "delivery-failed" };

/** Sends the inquiry through Resend's HTTP API. */
export async function sendInquiry(values: ContactValues, submissionId: string): Promise<SendResult> {
  const { RESEND_API_KEY, CONTACT_EMAIL, FROM_EMAIL } = process.env;

  if (!RESEND_API_KEY || !CONTACT_EMAIL || !FROM_EMAIL) {
    console.error("Contact form: set RESEND_API_KEY, CONTACT_EMAIL and FROM_EMAIL.");
    return { ok: false, reason: "not-configured" };
  }

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${RESEND_API_KEY}`,
        "Content-Type": "application/json",
        // A retry of the same submission is delivered only once.
        "Idempotency-Key": `contact/${submissionId}`,
      },
      body: JSON.stringify({
        from: FROM_EMAIL,
        to: [CONTACT_EMAIL],
        reply_to: values.email.trim(),
        subject: `New inquiry from ${values.name}: ${values.service}. ${values.email}`,
        ...buildMessage(values),
      }),
      signal: AbortSignal.timeout(10_000),
      cache: "no-store",
    });

    if (!response.ok) {
      console.error(`Contact form: Resend returned ${response.status}`, await response.text());
      return { ok: false, reason: "delivery-failed" };
    }
    return { ok: true };
  } catch (error) {
    console.error("Contact form: could not reach Resend.", error);
    return { ok: false, reason: "delivery-failed" };
  }
}
