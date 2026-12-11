import { NextResponse } from "next/server";
import { HONEYPOT_FIELD, parseContact } from "@/lib/contact";
import { sendInquiry } from "@/lib/email";
import { isRateLimited } from "@/lib/rate-limit";

const MAX_BODY_BYTES = 20_000;
const FAILED = "Your inquiry could not be sent. Please try again in a few minutes.";

const fail = (error: string, status: number, fields?: object) =>
  NextResponse.json({ ok: false, error, fields }, { status });

export async function POST(request: Request) {
  if (!request.headers.get("content-type")?.includes("application/json"))
    return fail("Unsupported request.", 415);

  const raw = await request.text();
  if (new TextEncoder().encode(raw).length > MAX_BODY_BYTES) return fail("Message is too long.", 413);

  let body: Record<string, unknown>;
  try {
    const parsed: unknown = JSON.parse(raw);
    if (typeof parsed !== "object" || parsed === null) throw new Error("not an object");
    body = parsed as Record<string, unknown>;
  } catch {
    return fail("Unsupported request.", 400);
  }

  // Hidden field that people never see. Bots tend to fill it.
  if (body[HONEYPOT_FIELD]) return fail(FAILED, 400);

  const { values, errors } = parseContact(body);
  if (Object.keys(errors).length > 0) return fail("Check the highlighted fields.", 422, errors);

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (isRateLimited(ip))
    return fail("Too many inquiries from this connection. Please try again in 10 minutes.", 429);

  const submissionId =
    typeof body.submissionId === "string" && /^[a-zA-Z0-9-]{8,64}$/.test(body.submissionId)
      ? body.submissionId
      : crypto.randomUUID();

  const result = await sendInquiry(values, submissionId);
  if (!result.ok) return fail(FAILED, result.reason === "not-configured" ? 503 : 502);

  return NextResponse.json({ ok: true });
}
