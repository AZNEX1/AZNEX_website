"use client";
// One illustrative booking as a snake of squares (PRD "How a booking works": call or message, understand in the
// patient's language, check availability, confirm and send a confirmation, send a reminder).
// Fictional caller, doctor, times and number. No audio, no microphone.
import { animate } from "animejs";
import { useEffect, useRef, useState } from "react";
import { HANDOVER_LINE } from "@/content/site";
import { reducedMotion } from "@/lib/motion";
import FlowSnake, { type FlowStep } from "./FlowSnake";
import { Badge, Caption } from "./ui";

const STEPS: FlowStep[] = [
  { key: "call", label: "Call", title: "The call is answered", icon: "voice", text: "By phone or WhatsApp, in English, Arabic, Hindi or Malayalam." },
  { key: "listen", label: "Listen", title: "The patient explains", icon: "message", text: "The AI understands the request in the patient’s language." },
  { key: "understand", label: "Understand", title: "What the visit is for", icon: "understand", text: "It suggests the right specialty. It does not diagnose." },
  { key: "check", label: "Check", title: "Practitioner availability", icon: "reminder", text: "It checks the clinic’s calendar for open slots." },
  { key: "confirm", label: "Confirm", title: "Details read back", icon: "audit", text: "It reads the phone number back and the caller confirms." },
  { key: "book", label: "Book", title: "Appointment booked", icon: "check", text: "The appointment goes into the clinic’s schedule." },
  { key: "notify", label: "Notify", title: "Confirmation sent", icon: "message", text: "A confirmation is sent on WhatsApp." },
  { key: "remind", label: "Remind", title: "Reminder sent", icon: "reminder", text: "A reminder goes out before the visit." },
];

// The caller's line in the four languages the PRD names (pages 3 and 5). For native-speaker review.
export const CALLER_LINES = {
  en: { code: "EN", name: "English", text: "I’d like to see a doctor about a skin rash.", dir: "ltr", q: ["“", "”"] },
  ar: { code: "AR", name: "Arabic", text: "أريد أن أرى طبيبًا بسبب طفح جلدي.", dir: "rtl", q: ["«", "»"] },
  hi: { code: "HI", name: "Hindi", text: "मुझे त्वचा पर चकत्तों के लिए डॉक्टर से मिलना है।", dir: "ltr", q: ["“", "”"] },
  ml: { code: "ML", name: "Malayalam", text: "ചർമ്മത്തിലെ തിണർപ്പിന് ഒരു ഡോക്ടറെ കാണണം.", dir: "ltr", q: ["“", "”"] },
} as const;
type Lang = keyof typeof CALLER_LINES;
const DIGITS = "0 5 0 1 2 3 4 5 6 7";

// Type by graphemes so an Arabic, Devanagari or Malayalam cluster is never split.
function useTyped(text: string, on: boolean, ms: number, key: unknown) {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!on || reducedMotion()) {
      el.textContent = text;
      return;
    }
    const parts = [...new Intl.Segmenter(undefined, { granularity: "grapheme" }).segment(text)].map((g) => g.segment);
    const s = { n: 0 };
    const a = animate(s, { n: parts.length, duration: ms, ease: "linear", onUpdate: () => (el.textContent = parts.slice(0, Math.round(s.n)).join("")) });
    return () => {
      a.revert();
      el.textContent = text;
    };
  }, [text, on, ms, key]);
  return ref;
}

function Bubble({ children, me }: { children: React.ReactNode; me?: boolean }) {
  return (
    <p className={`w-fit max-w-[92%] rounded-2xl px-3 py-2 text-sm leading-snug ${me ? "ml-auto rounded-br-sm bg-[#d9fdd3] text-[#0b1f33]" : "rounded-bl-sm bg-white text-[#0b1f33]"}`}>
      {children}
    </p>
  );
}

function Detail({ i, on, jump, lang, setLang }: { i: number; on: boolean; jump: (i: number) => void; lang: Lang; setLang: (l: Lang) => void }) {
  const [replay, setReplay] = useState(0);
  const line = CALLER_LINES[lang];
  const typed = useTyped(line.text, on && i === 1, 1100, replay + lang);
  const digits = useTyped(DIGITS, on && i === 4, 1200, 0);
  switch (i) {
    case 0:
      return (
        <div className="flex flex-col gap-3">
          <span className="flex h-8 items-end gap-1" aria-hidden="true">
            {[0.4, 0.9, 0.6, 1, 0.5, 0.75, 0.35, 0.8, 0.5].map((h, k) => (
              <span key={k} className={`w-1 rounded-full bg-orange ${on ? "animate-pulse" : ""}`} style={{ height: `${h * 100}%`, animationDelay: `${k * 90}ms` }} />
            ))}
          </span>
          <div className="flex flex-wrap gap-2" role="group" aria-label="Caller language">
            {(Object.keys(CALLER_LINES) as Lang[]).map((l) => (
              <button
                key={l}
                type="button"
                aria-pressed={lang === l}
                tabIndex={on ? 0 : -1}
                onClick={() => {
                  setLang(l);
                  setReplay((r) => r + 1);
                  jump(1);
                }}
                className={`label min-h-9 rounded-full border px-3 text-[11px] transition-colors ${lang === l ? "border-orange bg-orange/15 text-white" : "border-edge text-fog hover:border-white/40"}`}
              >
                {CALLER_LINES[l].code}
                <span className="sr-only">: replay the caller’s line in {CALLER_LINES[l].name}</span>
              </button>
            ))}
          </div>
        </div>
      );
    case 1:
      return (
        <p className="relative text-base leading-snug text-white" lang={lang} dir={line.dir} style={lang === "en" ? undefined : { fontFamily: `var(--font-${lang}), var(--font-satoshi)` }}>
          <span className="invisible block">
            {line.q[0]}
            {line.text}
            {line.q[1]}
          </span>
          <span className="absolute inset-0">
            {line.q[0]}
            <span ref={typed}>{line.text}</span>
            {line.q[1]}
          </span>
        </p>
      );
    case 2:
      return (
        <div className="flex flex-col gap-2">
          <span className="label text-[11px] text-mute">Suggested specialty</span>
          <span className="w-fit rounded-full border border-orange/60 px-3 py-1 text-white">Dermatology</span>
        </div>
      );
    case 3:
      return (
        <ul className="flex flex-col gap-1.5 text-sm">
          {[
            ["Dr. Mariam", "Tue 10:00"],
            ["Dr. Omar", "Tue 15:30"],
            ["Dr. Hana", "Wed 09:00"],
          ].map(([who, when], k) => (
            <li key={who} className={`flex justify-between rounded-lg border px-3 py-1.5 ${k === 0 ? "border-orange/70 bg-orange/10 text-white" : "border-edge text-fog"}`}>
              <span>{who}</span>
              <span>{when}</span>
            </li>
          ))}
        </ul>
      );
    case 4:
      return (
        <div className="flex flex-col gap-2">
          <span className="relative font-mono text-sm tracking-[0.12em] text-white">
            <span className="invisible">{DIGITS}</span>
            <span ref={digits} className="absolute inset-0">
              {DIGITS}
            </span>
          </span>
          <span className="w-fit rounded-full bg-white/10 px-3 py-0.5 text-sm text-white">Caller: “Yes.”</span>
        </div>
      );
    case 5:
      return (
        <div className="flex items-center justify-between rounded-lg border border-edge px-3 py-2 text-sm">
          <span className="text-white">Sara · Dermatology · Tue 10:00</span>
          <span className="label text-[10px] text-orange">Booked</span>
        </div>
      );
    case 6:
      return <Bubble>Your appointment with Dr. Mariam is confirmed for Tuesday at 10:00.</Bubble>;
    default:
      return <Bubble>Reminder: you see Dr. Mariam tomorrow at 10:00. Reply here to change it.</Bubble>;
  }
}

export default function BookingFlow({ mode = "loop" }: { mode?: "loop" | "scroll" }) {
  const [lang, setLang] = useState<Lang>("en");
  return (
    <figure data-mockup className="w-full">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <Caption dark />
        <Badge dark />
      </div>
      <FlowSnake
        steps={STEPS}
        cols={[2, 4, 4]}
        mode={mode}
        label="How one booking works, step by step"
        handover={HANDOVER_LINE}
        renderDetail={(i, on, jump) => <Detail i={i} on={on} jump={jump} lang={lang} setLang={setLang} />}
      />
    </figure>
  );
}
