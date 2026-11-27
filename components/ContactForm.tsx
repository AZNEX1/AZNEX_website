"use client";
// The contact form. variant "page": the two PRD tabs (Register Interest, General Enquiry).
// variant "home": the short Home form (name, work email, organisation, message), saved as a general enquiry.
// Both tabs have the same rows, so switching tab (including from ?type=enquiry after load) never moves the page.
import Script from "next/script";
import { useEffect, useRef, useState } from "react";
import { site } from "@/content/site";
import {
  AREAS,
  CALL_LANGUAGES,
  COUNTRIES,
  EMPTY,
  type Enquiry,
  type FormKind,
  MESSAGE_MAX,
  ORGANISATION_TYPES,
  PRACTITIONERS,
  validate,
} from "@/lib/enquiry";

const TURNSTILE = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;
const TABS = [
  { id: "interest", label: "Register Interest" },
  { id: "enquiry", label: "General Enquiry" },
] as const;

type Errors = Partial<Record<keyof Enquiry, string>>;

export default function ContactForm({ variant = "page" }: { variant?: "page" | "home" }) {
  const [tab, setTab] = useState<"interest" | "enquiry">("interest");
  const [v, setV] = useState<Enquiry>(EMPTY);
  const [touched, setTouched] = useState<Partial<Record<keyof Enquiry, boolean>>>({});
  const [submitted, setSubmitted] = useState(false);
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [copySent, setCopySent] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);
  const doneRef = useRef<HTMLHeadingElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const form: FormKind = variant === "home" ? "home" : tab;
  const errors: Errors = validate(v, form);
  const shown = (k: keyof Enquiry) => (submitted || touched[k] ? errors[k] : undefined);

  useEffect(() => {
    if (variant === "page" && new URLSearchParams(location.search).get("type") === "enquiry") setTab("enquiry");
  }, [variant]);

  useEffect(() => {
    if (status === "sent") doneRef.current?.focus();
  }, [status]);

  const set = <K extends keyof Enquiry>(k: K, val: Enquiry[K]) => setV((s) => ({ ...s, [k]: val }));
  const blur = (k: keyof Enquiry) => () => setTouched((t) => ({ ...t, [k]: true }));

  async function submit(ev: React.FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    setSubmitted(true);
    if (Object.keys(errors).length) {
      // move to the first field with a problem (errors are listed in form order)
      document.getElementById(Object.keys(errors)[0])?.focus();
      return;
    }
    setStatus("sending");
    const fd = new FormData(ev.currentTarget);
    try {
      const r = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...v, form, website: fd.get("website") ?? "", turnstile: fd.get("cf-turnstile-response") ?? "" }),
      });
      const res = (await r.json()) as { ok: boolean; copySent?: boolean };
      if (!res.ok) throw new Error(String(r.status));
      setCopySent(!!res.copySent);
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  function onTabKey(e: React.KeyboardEvent, i: number) {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    const next = (i + (e.key === "ArrowRight" ? 1 : -1) + TABS.length) % TABS.length;
    setTab(TABS[next].id);
    tabRefs.current[next]?.focus();
  }

  if (status === "sent") {
    return (
      <div className="flex flex-col items-start gap-5 py-6" role="status">
        <svg viewBox="0 0 52 52" className="check-draw size-14 text-navy" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
          <circle cx="26" cy="26" r="24" pathLength={1} className="stroke-orange" />
          <path d="M15 27l7 7 15-16" pathLength={1} />
        </svg>
        <h3 ref={doneRef} tabIndex={-1} className="text-2xl font-semibold outline-none">
          Thank you.
        </h3>
        <p className="max-w-[52ch] text-lg leading-relaxed text-slate">
          We have received your message{site.replyTime ? ` and will reply within ${site.replyTime}` : ""}.
          {copySent ? " A copy has been sent to your email." : ""}
        </p>
      </div>
    );
  }

  const page = variant === "page";
  return (
    <div>
      {page ? (
        <div role="tablist" aria-label="Form type" className="relative mb-8 grid grid-cols-2 rounded-full border border-line bg-mist p-1">
          <span
            aria-hidden="true"
            className="absolute inset-y-1 left-1 w-[calc(50%-4px)] rounded-full bg-navy transition-transform duration-300 ease-[cubic-bezier(0.2,0.7,0,1)]"
            style={{ transform: tab === "enquiry" ? "translateX(100%)" : undefined }}
          />
          {TABS.map((t, i) => (
            <button
              key={t.id}
              ref={(el) => {
                tabRefs.current[i] = el;
              }}
              type="button"
              role="tab"
              id={`tab-${t.id}`}
              aria-selected={tab === t.id}
              aria-controls="contact-panel"
              tabIndex={tab === t.id ? 0 : -1}
              onClick={() => setTab(t.id)}
              onKeyDown={(e) => onTabKey(e, i)}
              className={`relative z-10 min-h-11 rounded-full px-3 text-sm font-medium transition-colors duration-300 sm:text-base ${tab === t.id ? "text-white" : "text-navy"}`}
            >
              {t.label}
            </button>
          ))}
        </div>
      ) : null}

      <div id={page ? "contact-panel" : undefined} role={page ? "tabpanel" : undefined} aria-labelledby={page ? `tab-${tab}` : undefined}>
      <form
        ref={formRef}
        noValidate
        onSubmit={submit}
        className="grid gap-x-6 gap-y-6 sm:grid-cols-2"
      >
        <Field id="fullName" label="Full name" required error={shown("fullName")}>
          <input id="fullName" name="fullName" autoComplete="name" value={v.fullName} onChange={(e) => set("fullName", e.target.value)} onBlur={blur("fullName")} {...aria("fullName", shown("fullName"))} />
        </Field>
        <Field id="email" label="Work email" required error={shown("email")}>
          <input id="email" name="email" type="email" autoComplete="email" value={v.email} onChange={(e) => set("email", e.target.value)} onBlur={blur("email")} {...aria("email", shown("email"))} />
        </Field>
        {page ? (
          <Field id="phone" label="Phone / WhatsApp" required={tab === "interest"} error={shown("phone")} hint="With country code, for example +971 50 123 4567">
            <input id="phone" name="phone" type="tel" autoComplete="tel" inputMode="tel" value={v.phone} onChange={(e) => set("phone", e.target.value)} onBlur={blur("phone")} {...aria("phone", shown("phone"), true)} />
          </Field>
        ) : null}
        <Field id="organisation" label="Organisation name" required error={shown("organisation")}>
          <input id="organisation" name="organisation" autoComplete="organization" value={v.organisation} onChange={(e) => set("organisation", e.target.value)} onBlur={blur("organisation")} {...aria("organisation", shown("organisation"))} />
        </Field>
        {page ? (
          <>
            <Field id="country" label="Country" required error={shown("country")}>
              <Select id="country" value={v.country} onChange={(x) => set("country", x)} onBlur={blur("country")} options={COUNTRIES} error={shown("country")} />
            </Field>
            <Field id="organisationType" label="Organisation type" required error={shown("organisationType")}>
              <Select id="organisationType" value={v.organisationType} onChange={(x) => set("organisationType", x)} onBlur={blur("organisationType")} options={ORGANISATION_TYPES} error={shown("organisationType")} placeholder="Choose one" />
            </Field>
            {/* the row that differs by tab: same height in both */}
            {tab === "interest" ? (
              <div className="grid grid-cols-2 gap-x-4 sm:col-span-2 sm:gap-x-6">
                <Field id="practitioners" label="Number of practitioners" tall>
                  <Select id="practitioners" value={v.practitioners} onChange={(x) => set("practitioners", x)} options={PRACTITIONERS} placeholder="Optional" />
                </Field>
                <Field id="callLanguage" label="Preferred language for the call" tall>
                  <Select id="callLanguage" value={v.callLanguage} onChange={(x) => set("callLanguage", x)} options={CALL_LANGUAGES} placeholder="Optional" />
                </Field>
              </div>
            ) : (
              <div className="sm:col-span-2">
                <Field id="areaOfInterest" label="Area of interest" required error={shown("areaOfInterest")} tall>
                  <Select id="areaOfInterest" value={v.areaOfInterest} onChange={(x) => set("areaOfInterest", x)} onBlur={blur("areaOfInterest")} options={AREAS} error={shown("areaOfInterest")} placeholder="Choose one" />
                </Field>
              </div>
            )}
          </>
        ) : null}
        <div className="sm:col-span-2">
          <Field id="message" label="Message" error={shown("message")} hint={`${v.message.length} / ${MESSAGE_MAX} characters`}>
            <textarea
              id="message"
              name="message"
              rows={page ? 5 : 4}
              maxLength={MESSAGE_MAX + 50}
              value={v.message}
              onChange={(e) => set("message", e.target.value)}
              onBlur={blur("message")}
              {...aria("message", shown("message"), true)}
            />
          </Field>
        </div>

        <div className="flex flex-col gap-4 sm:col-span-2">
          <Check id="consent" checked={v.consent} onChange={(x) => set("consent", x)} error={shown("consent")}>
            I agree that AZNEX may use these details to respond to my enquiry, as described in the{" "}
            <a href="/privacy" className="underline underline-offset-4">
              Privacy Policy
            </a>
            . <span className="text-slate">(Required)</span>
          </Check>
          <Check id="marketing" checked={v.marketing} onChange={(x) => set("marketing", x)}>
            Send me occasional updates about AZNEX.
          </Check>
        </div>

        {/* spam trap: hidden from people and assistive technology */}
        <div aria-hidden="true" className="absolute -left-[9999px] size-px overflow-hidden">
          <label htmlFor={`website-${variant}`}>Website</label>
          <input id={`website-${variant}`} name="website" tabIndex={-1} autoComplete="off" />
        </div>

        {TURNSTILE ? (
          <div className="sm:col-span-2">
            <Script src="https://challenges.cloudflare.com/turnstile/v0/api.js" strategy="lazyOnload" />
            <div className="cf-turnstile" data-sitekey={TURNSTILE} />
          </div>
        ) : null}

        <div className="flex flex-col gap-4 sm:col-span-2">
          <p className="text-sm text-slate">Please do not include patient or medical information in this form.</p>
          <button type="submit" className="btn-primary w-fit min-w-40" disabled={status === "sending"}>
            {status === "sending" ? "Sending…" : "Send"}
          </button>
          <p role="alert" className="text-[#B42318] empty:hidden">
            {status === "error" ? `Something went wrong and your message was not sent. Please try again, or email us at ${site.email}.` : ""}
          </p>
        </div>
      </form>
      </div>
    </div>
  );
}

function aria(id: string, error: string | undefined, hint = false) {
  const describedBy = [hint ? `${id}-hint` : "", error ? `${id}-error` : ""].filter(Boolean).join(" ");
  return {
    "aria-invalid": error ? true : undefined,
    "aria-describedby": describedBy || undefined,
    className: "field-input",
  } as const;
}

function Field({ id, label, required, error, hint, tall, children }: { id: string; label: string; required?: boolean; error?: string; hint?: string; tall?: boolean; children: React.ReactNode }) {
  return (
    <div className="flex flex-col">
      <label htmlFor={id} className={`text-sm font-medium ${tall ? "min-h-[2.6em] sm:min-h-0" : ""}`}>
        {label}
        {required ? null : <span className="font-normal text-slate"> (optional)</span>}
      </label>
      <div className="field mt-1">{children}</div>
      {hint ? (
        <p id={`${id}-hint`} className="mt-1.5 text-xs text-slate">
          {hint}
        </p>
      ) : null}
      {error ? (
        <p id={`${id}-error`} className="mt-1.5 text-sm text-[#B42318]">
          {error}
        </p>
      ) : null}
    </div>
  );
}

function Select({ id, value, onChange, onBlur, options, error, placeholder }: { id: string; value: string; onChange: (v: string) => void; onBlur?: () => void; options: string[]; error?: string; placeholder?: string }) {
  return (
    <select id={id} name={id} value={value} onChange={(e) => onChange(e.target.value)} onBlur={onBlur} {...aria(id, error)}>
      {placeholder ? <option value="">{placeholder}</option> : null}
      {options.map((o) => (
        <option key={o}>{o}</option>
      ))}
    </select>
  );
}

function Check({ id, checked, onChange, error, children }: { id: string; checked: boolean; onChange: (v: boolean) => void; error?: string; children: React.ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="flex cursor-pointer items-start gap-3 leading-relaxed">
        <input
          id={id}
          type="checkbox"
          checked={checked}
          onChange={(e) => onChange(e.target.checked)}
          className="mt-1 size-5 shrink-0 accent-navy"
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? `${id}-error` : undefined}
        />
        <span>{children}</span>
      </label>
      {error ? (
        <p id={`${id}-error`} className="mt-1.5 pl-8 text-sm text-[#B42318]">
          {error}
        </p>
      ) : null}
    </div>
  );
}
