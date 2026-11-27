// Contact form: validate, rate-limit, save, then email (a notification to AZNEX and a copy to the visitor).
// Without RESEND_API_KEY the entry is saved and a warning is logged instead of sending.
import { createHash } from "node:crypto";
import { db } from "@/lib/db";
import { EMPTY, type Enquiry, type FormKind, validate } from "@/lib/enquiry";
import { site } from "@/content/site";

const LIMIT = 5; // entries per address per window
const WINDOW_MIN = 10;

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return Response.json({ ok: false }, { status: 400 });
  }
  // Honeypot: people never see this field. Answer as if it worked and keep nothing.
  if (typeof body.website === "string" && body.website !== "") return Response.json({ ok: true, copySent: false });

  const form = body.form as FormKind;
  if (!["interest", "enquiry", "home"].includes(form)) return Response.json({ ok: false }, { status: 400 });
  const e: Enquiry = { ...EMPTY };
  for (const k of Object.keys(EMPTY) as (keyof Enquiry)[]) {
    const v = body[k];
    if (typeof EMPTY[k] === "boolean") (e[k] as boolean) = v === true;
    else if (typeof v === "string") (e[k] as string) = v.trim();
  }
  if (form === "home") e.country = "";
  const errors = validate(e, form);
  if (Object.keys(errors).length) return Response.json({ ok: false, errors }, { status: 422 });

  if (process.env.TURNSTILE_SECRET_KEY && !(await turnstileOk(String(body.turnstile ?? ""), req))) {
    return Response.json({ ok: false, reason: "verification" }, { status: 400 });
  }

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0].trim() || req.headers.get("x-real-ip") || "unknown";
  const ipHash = createHash("sha256").update(`${process.env.IP_HASH_SALT ?? ""}:${ip}`).digest("hex");
  const pick = (v: string) => v || null;

  let id: number;
  try {
    const sql = db();
    const [{ n }] = await sql`select count(*)::int as n from enquiries where ip_hash = ${ipHash} and created_at > now() - make_interval(mins => ${WINDOW_MIN})`;
    if (n >= LIMIT) return Response.json({ ok: false, reason: "rate" }, { status: 429 });
    [{ id }] = await sql`
      insert into enquiries (form, full_name, email, phone, organisation, country, organisation_type, practitioners, call_language,
                             area_of_interest, message, consent, marketing_opt_in, ip_hash)
      values (${form}, ${e.fullName}, ${e.email}, ${pick(e.phone)}, ${e.organisation}, ${pick(e.country)}, ${pick(e.organisationType)},
              ${pick(e.practitioners)}, ${pick(e.callLanguage)}, ${pick(e.areaOfInterest)}, ${pick(e.message)}, true, ${e.marketing}, ${ipHash})
      returning id`;
  } catch (err) {
    console.error("[contact] could not save the entry:", (err as Error).message);
    return Response.json({ ok: false }, { status: 500 });
  }

  // The entry is safe; email failures are logged, never shown as a failed submission.
  const { notified, copySent } = await sendEmails(id, form, e);
  if (notified || copySent) {
    await db()`update enquiries set notified = ${notified}, auto_replied = ${copySent} where id = ${id}`.catch((err) =>
      console.error("[contact] could not record email status:", (err as Error).message),
    );
  }
  return Response.json({ ok: true, copySent });
}

async function sendEmails(id: number, form: FormKind, e: Enquiry) {
  const key = process.env.RESEND_API_KEY;
  if (!key) {
    console.warn(`[contact] RESEND_API_KEY is not set: entry ${id} was saved, but no notification or auto-reply was emailed.`);
    return { notified: false, copySent: false };
  }
  const from = process.env.EMAIL_FROM || `AZNEX <${site.email}>`;
  const send = async (to: string, subject: string, text: string, replyTo?: string) => {
    try {
      const r = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
        body: JSON.stringify({ from, to: [to], subject, text, ...(replyTo ? { reply_to: replyTo } : {}) }),
        signal: AbortSignal.timeout(8000),
      });
      if (!r.ok) console.error(`[contact] email to ${to === e.email ? "the visitor" : "AZNEX"} failed: HTTP ${r.status}`);
      return r.ok;
    } catch (err) {
      console.error("[contact] email failed:", (err as Error).message);
      return false;
    }
  };
  const label = form === "interest" ? "Register Interest" : form === "home" ? "Enquiry (Home page)" : "General Enquiry";
  const lines = [
    ["Form", label],
    ["Full name", e.fullName],
    ["Work email", e.email],
    ["Phone / WhatsApp", e.phone],
    ["Organisation", e.organisation],
    ["Country", e.country],
    ["Organisation type", e.organisationType],
    ["Number of practitioners", e.practitioners],
    ["Preferred language for the call", e.callLanguage],
    ["Area of interest", e.areaOfInterest],
    ["Marketing updates", e.marketing ? "Yes" : "No"],
    ["Message", e.message],
  ]
    .filter(([, v]) => v)
    .map(([k, v]) => `${k}: ${v}`)
    .join("\n");

  const notified = await send(process.env.CONTACT_TO || site.email, `New ${label}: ${e.organisation}`, `Entry #${id}\n\n${lines}`, e.email);
  const reply = site.replyTime ? ` We will reply within ${site.replyTime}.` : " We will reply as soon as we can.";
  const copySent = await send(
    e.email,
    "We have received your message",
    `Thank you for contacting AZNEX.${reply}\n\nA copy of what you sent:\n\n${lines}\n\nAZNEX FZC LLC, Ajman Free Zone, United Arab Emirates`,
  );
  return { notified, copySent };
}

async function turnstileOk(token: string, req: Request) {
  if (!token) return false;
  try {
    const r = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      body: new URLSearchParams({ secret: process.env.TURNSTILE_SECRET_KEY!, response: token, remoteip: req.headers.get("x-forwarded-for")?.split(",")[0] ?? "" }),
      signal: AbortSignal.timeout(8000),
    });
    return ((await r.json()) as { success?: boolean }).success === true;
  } catch {
    return false;
  }
}
