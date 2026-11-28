"use client";
// The "voice thread": one call travelling through the steps of a booking.
// Illustrative only: fictional caller, doctors and number. No audio, no microphone.
// One <ol> of steps serves both layouts (desktop: placed on an SVG thread; mobile: a vertical thread)
// and is the text equivalent; the SVG is decorative. Every step, chip and the handover are real buttons.
import type { Timer } from "animejs";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import { afterLoadIdle, loadAnime, reducedMotion, type Anime } from "@/lib/motion";

const W = 1200;
const H = 520;
const LINE_Y = 84;
const CARD_TOP = 150;
const CARD_H = 158;
const STAFF_Y = 446;
const NODE_X = [110, 306, 502, 698, 894, 1090];
const STAFF_X = 1060;
const STEP_MS = 2000;
const LOOP_MS = STEP_MS * 6; // call to booked in 12 s
const LAST = 5;

export const STEPS = [
  { id: "call", label: "Call", title: "The call is answered", text: "The call is answered in the caller’s language: English, Arabic, Hindi or Malayalam." },
  { id: "listen", label: "Listen", title: "The caller explains", text: "The caller says what they need." },
  { id: "understand", label: "Understand", title: "What the visit is for", text: "It asks what the visit is for and suggests the right specialty. It does not diagnose." },
  { id: "check", label: "Check", title: "Practitioner availability", text: "It checks practitioner availability." },
  { id: "confirm", label: "Confirm", title: "Details read back", text: "It reads the phone number back and the caller confirms." },
  { id: "book", label: "Book", title: "Appointment confirmed", text: "The appointment is confirmed and a confirmation is sent." },
] as const;

export const SAFETY_LINE =
  "AZNEX Healthcare AI supports clinic staff with reception and communication tasks. It does not diagnose, give medical advice or replace clinical judgement.";
export const HANDOVER_LINE = "At any point, the patient can reach a member of staff.";

// Fictional caller line in the four languages the PRD names (pages 3 and 5). To be checked by native speakers.
export const CALLER_LINES = {
  en: { code: "EN", name: "English", text: "I’d like to see a doctor about a skin rash.", dir: "ltr", open: "“", close: "”" },
  ar: { code: "AR", name: "Arabic", text: "أريد أن أرى طبيبًا بسبب طفح جلدي.", dir: "rtl", open: "«", close: "»" },
  hi: { code: "HI", name: "Hindi", text: "मुझे त्वचा पर चकत्तों के लिए डॉक्टर से मिलना है।", dir: "ltr", open: "“", close: "”" },
  ml: { code: "ML", name: "Malayalam", text: "ചർമ്മത്തിലെ തിണർപ്പിന് ഒരു ഡോക്ടറെ കാണണം.", dir: "ltr", open: "“", close: "”" },
} as const;
type Lang = keyof typeof CALLER_LINES;
const DIGITS = "0 5 0 1 2 3 4 5 6 7";

// A sine strand from x0 to x1 around y, its amplitude easing in and out so it reads as a voice.
function strand(x0: number, x1: number, y: number, amp: number, waves: number, phase: number) {
  const pts: string[] = [];
  for (let x = x0; x <= x1; x += 5) {
    const t = (x - x0) / (x1 - x0);
    const env = Math.sin(Math.PI * Math.min(1, t * 1.15)) ** 0.8;
    pts.push(`${x.toFixed(1)} ${(y + Math.sin(t * Math.PI * 2 * waves + phase) * amp * env).toFixed(1)}`);
  }
  return "M" + pts.join(" L");
}
const STRANDS = [
  { d: strand(0, NODE_X[LAST], LINE_Y, 34, 15, 0), w: 2, o: 1, fade: true },
  { d: strand(0, NODE_X[LAST], LINE_Y, 24, 15, 1.1), w: 1.25, o: 0.7, fade: true },
  { d: strand(0, NODE_X[LAST], LINE_Y, 14, 15, 2.3), w: 1, o: 0.8, fade: false },
];

// Where the signal's head is at time t: it travels to the step's node in the first 40% of each step.
function headX(t: number) {
  const s = Math.min(LAST, Math.floor(t / STEP_MS));
  const p = Math.min(1, ((t % STEP_MS) / STEP_MS) * 2.5);
  const from = s === 0 ? 0 : NODE_X[s - 1];
  return from + (NODE_X[s] - from) * p;
}

// Type by graphemes so an Arabic, Devanagari or Malayalam cluster is never split.
function typeInto(animate: Anime["animate"], el: HTMLElement | null, text: string, ms: number) {
  if (!el) return;
  const parts = [...new Intl.Segmenter(undefined, { granularity: "grapheme" }).segment(text)].map((g) => g.segment);
  const state = { n: 0 };
  el.textContent = "";
  return animate(state, {
    n: parts.length,
    duration: ms,
    ease: "linear",
    onUpdate: () => {
      el.textContent = parts.slice(0, Math.round(state.n)).join("");
    },
  });
}

const pct = (v: number, of: number) => `${(v / of) * 100}%`;

// mode "loop": the 12 s loop with play/pause and a scrubber (Home hero).
// mode "scroll": inside a .pin-track, the page scroll drives the same scene (Solutions, How a booking works).
export default function VoiceStage({ mode = "loop" }: { mode?: "loop" | "scroll" }) {
  const uid = useId().replace(/:/g, "");
  const root = useRef<HTMLElement>(null);
  const timer = useRef<Timer | null>(null);
  const wanted = useRef(true); // the visitor's play/pause choice; scrolling back in does not override it
  const clip = useRef<SVGRectElement>(null);
  const signal = useRef<SVGGElement>(null);
  const scrub = useRef<HTMLInputElement>(null);
  const fork = useRef<SVGPathElement>(null);
  const caption = useRef<HTMLSpanElement>(null);
  const digits = useRef<HTMLSpanElement>(null);
  const bars = useRef<HTMLSpanElement>(null);
  const stepRef = useRef(LAST);
  const scrollToStep = useRef<((i: number) => boolean) | null>(null);
  const [step, setStep] = useState(LAST); // server render and reduced motion: the final frame
  const [live, setLive] = useState(false); // the loop exists (motion allowed)
  const [playing, setPlaying] = useState(false);
  const [lang, setLang] = useState<Lang>("en");
  const [typeKey, setTypeKey] = useState(0);
  const [forkAt, setForkAt] = useState<number | null>(null);
  const [anime, setAnime] = useState<Anime | null>(null); // loaded after load and idle; until then the static frame

  // anime.js arrives after the page has loaded and gone idle, so it never delays the first paint.
  useEffect(() => {
    if (reducedMotion()) return;
    return afterLoadIdle(() => void loadAnime().then(setAnime));
  }, []);

  const paint = useCallback((t: number) => {
    clip.current?.setAttribute("width", String(headX(t) + 2));
    // the signal fades over the last 400 ms so the loop restarts cleanly
    if (signal.current) signal.current.style.opacity = String(Math.min(1, (LOOP_MS - t) / 400));
    if (scrub.current && document.activeElement !== scrub.current) scrub.current.value = String(Math.round(t));
    const s = Math.min(LAST, Math.floor(t / STEP_MS));
    if (s !== stepRef.current) {
      stepRef.current = s;
      setStep(s);
    }
  }, []);

  const pause = useCallback(() => {
    wanted.current = false;
    timer.current?.pause();
    setPlaying(false);
  }, []);

  // Start once anime.js is loaded (after load and idle), only when motion is allowed; pause off-screen.
  useEffect(() => {
    if (mode !== "loop" || reducedMotion() || !anime) return;
    let io: IntersectionObserver | undefined;
    const start = () => {
      const tm = anime.createTimer({ duration: LOOP_MS, loop: true, autoplay: false, onUpdate: (self) => paint(self.iterationCurrentTime) });
      timer.current = tm;
      stepRef.current = -1;
      paint(0);
      setLive(true);
      io = new IntersectionObserver((entries) => {
        const entry = entries[entries.length - 1];
        if (entry.isIntersecting && wanted.current && tm.paused) {
          tm.resume();
          setPlaying(true);
        }
        if (!entry.isIntersecting && !tm.paused) tm.pause();
      });
      io.observe(root.current!);
    };
    start();
    return () => {
      io?.disconnect();
      timer.current?.revert();
      timer.current = null;
    };
  }, [mode, paint, anime]);

  // Scroll mode: the position inside the pinned track picks the moment in the call.
  useEffect(() => {
    if (mode !== "scroll" || reducedMotion()) return;
    const track = root.current!.closest<HTMLElement>(".pin-track");
    const stage = track?.firstElementChild as HTMLElement | null;
    if (!track || !stage) return;
    const pinned = () => getComputedStyle(stage).position === "sticky";
    const span = () => track.offsetHeight - innerHeight;
    let raf = 0;
    const update = () => {
      raf = 0;
      if (!pinned()) return;
      const p = Math.min(1, Math.max(0, -track.getBoundingClientRect().top / span()));
      paint(p * (LOOP_MS - 401)); // stop before the loop-restart fade
    };
    const onScroll = () => (raf ||= requestAnimationFrame(update));
    scrollToStep.current = (i) => {
      if (!pinned()) return false;
      const top = track.getBoundingClientRect().top + scrollY;
      scrollTo({ top: top + ((i * STEP_MS + STEP_MS * 0.6) / LOOP_MS) * span(), behavior: "smooth" });
      return true;
    };
    if (pinned()) {
      stepRef.current = -1;
      setLive(true);
      update();
    }
    // listen only while on screen; the last entry is the current state
    const io = new IntersectionObserver((entries) => {
      if (entries[entries.length - 1].isIntersecting) {
        addEventListener("scroll", onScroll, { passive: true });
        onScroll();
      } else removeEventListener("scroll", onScroll);
    });
    io.observe(track);
    return () => {
      io.disconnect();
      removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
      scrollToStep.current = null;
    };
  }, [mode, paint]);

  // Entering a step: small, fast effects on that step only.
  useEffect(() => {
    if (!live || !anime || reducedMotion()) {
      if (digits.current) digits.current.textContent = DIGITS;
      return;
    }
    const anims: { revert: () => void }[] = [];
    if (step === 0 && bars.current) {
      anims.push(anime.animate(bars.current.children, { scaleY: [0.3, 1], duration: 260, alternate: true, loop: true, delay: anime.stagger(40), ease: "inOutSine" }));
    }
    if (step === 4) {
      const a = typeInto(anime.animate, digits.current, DIGITS, 1100);
      if (a) anims.push(a);
    }
    return () => anims.forEach((a) => a.revert());
  }, [step, live, anime]);

  // The caller's line, typed in whenever it becomes current or its language changes.
  useEffect(() => {
    const el = caption.current;
    if (!el) return;
    const text = CALLER_LINES[lang].text;
    if (step !== 1 || !live || !anime || reducedMotion()) {
      el.textContent = text;
      return;
    }
    const a = typeInto(anime.animate, el, text, 1000);
    return () => {
      a?.revert();
    };
  }, [step, lang, typeKey, live, anime]);

  function togglePlay() {
    const tm = timer.current;
    if (!tm) return;
    if (tm.paused) {
      wanted.current = true;
      tm.resume();
      setPlaying(true);
    } else pause();
  }

  function jump(i: number) {
    if (scrollToStep.current?.(i)) return;
    if (!timer.current) {
      stepRef.current = i;
      setStep(i);
      clip.current?.setAttribute("width", String(NODE_X[i] + 2));
      return;
    }
    pause();
    const t = i * STEP_MS + STEP_MS * 0.6;
    timer.current.iterationCurrentTime = t;
    paint(t);
  }

  function chooseLang(l: Lang) {
    setLang(l);
    setTypeKey((k) => k + 1);
    jump(1);
  }

  function handover() {
    const at = Math.max(0, stepRef.current);
    const tm = timer.current;
    const resume = !!tm && !tm.paused;
    tm?.pause();
    setForkAt(at);
    const path = fork.current;
    if (!path) return;
    path.setAttribute("d", `M${NODE_X[at]} ${LINE_Y} V${STAFF_Y} H${STAFF_X}`);
    path.style.opacity = "1";
    const done = () => {
      path.style.opacity = "0";
      setForkAt(null);
      if (resume && wanted.current) tm?.resume();
    };
    if (reducedMotion() || !anime) {
      window.setTimeout(done, 2400); // also before anime.js has loaded: the fork shows, then clears
      return;
    }
    const [d] = anime.svg.createDrawable(path);
    anime.animate(d, { draw: ["0 0", "0 1", "0 1", "1 1"], duration: 2200, ease: "inOutSine", onComplete: done });
  }

  const line = CALLER_LINES[lang];

  return (
    <figure
      ref={root}
      className="relative w-full overflow-hidden rounded-[24px] border border-white/12 bg-[linear-gradient(180deg,rgba(10,47,102,0.35),rgba(0,15,38,0.2))] shadow-[inset_0_1px_0_rgba(255,255,255,0.1)]"
      aria-labelledby={`${uid}-caption`}
      data-mockup
    >
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-b border-white/10 px-4 py-3 md:px-6">
        <span id={`${uid}-caption`} className="label text-[11px] text-white/75 md:text-xs">
          Illustrative example. Fictional data.
        </span>
        <span className="badge shrink-0 border-orange/50 text-[11px] text-orange md:text-xs">
          <span className="size-[0.5em] rounded-full bg-orange" />
          In development
        </span>
      </div>

      <div className="px-3 pb-3 pt-4 md:px-4 md:pb-3 md:pt-2">
        <div className="@container relative md:aspect-[1200/520]">
          <svg viewBox={`0 0 ${W} ${H}`} className="absolute inset-0 hidden h-full w-full md:block" aria-hidden="true">
            <defs>
              <filter id={`${uid}-glow`} x="-10%" y="-50%" width="120%" height="200%">
                <feGaussianBlur stdDeviation="6" />
              </filter>
              <linearGradient id={`${uid}-fade`} x1="0" x2="1">
                <stop offset="0" stopColor="#F96303" stopOpacity="0" />
                <stop offset="0.12" stopColor="#F96303" />
              </linearGradient>
              <clipPath id={`${uid}-clip`}>
                <rect ref={clip} x="0" y="0" width={NODE_X[LAST] + 2} height={H} />
              </clipPath>
            </defs>
            <line x1="0" y1={LINE_Y} x2={W} y2={LINE_Y} stroke="white" strokeOpacity="0.14" />
            <line x1={NODE_X[0]} y1={STAFF_Y} x2={STAFF_X - 40} y2={STAFF_Y} stroke="white" strokeOpacity="0.22" strokeDasharray="2 6" />
            {NODE_X.map((x, i) => (
              <g key={x}>
                <line x1={x} y1={LINE_Y} x2={x} y2={CARD_TOP} stroke={i <= step ? "#F96303" : "white"} strokeOpacity={i <= step ? 0.6 : 0.16} />
                <line x1={x} y1={CARD_TOP + CARD_H} x2={x} y2={STAFF_Y} stroke="white" strokeOpacity="0.12" strokeDasharray="2 6" />
              </g>
            ))}
            <g ref={signal} clipPath={`url(#${uid}-clip)`} fill="none" strokeLinecap="round">
              <path d={STRANDS[0].d} stroke={`url(#${uid}-fade)`} strokeWidth="6" opacity="0.85" filter={`url(#${uid}-glow)`} />
              {STRANDS.map((s) => (
                <path key={s.w} d={s.d} stroke={s.fade ? `url(#${uid}-fade)` : "#FFD9BF"} strokeWidth={s.w} strokeOpacity={s.o} />
              ))}
            </g>
            <path ref={fork} fill="none" stroke="#F96303" strokeWidth="2.5" strokeLinecap="round" style={{ opacity: 0 }} />
            {NODE_X.map((x, i) => (
              <g key={x}>
                <circle cx={x} cy={LINE_Y} r="9" fill="#001838" stroke={i <= step ? "#F96303" : "white"} strokeOpacity={i <= step ? 1 : 0.3} />
                <circle cx={x} cy={LINE_Y} r="3.5" fill={i <= step ? "#F96303" : "white"} fillOpacity={i <= step ? 1 : 0.3} />
              </g>
            ))}
          </svg>

          <ol className="relative flex flex-col md:static">
            {STEPS.map((s, i) => {
              const reached = i <= step;
              return (
                <li
                  key={s.id}
                  className="grid grid-cols-[28px_1fr] gap-3 text-[15px] md:absolute md:left-[var(--x)] md:top-[var(--y)] md:block md:h-[var(--h)] md:w-[15.2%] md:-translate-x-1/2 md:text-[1cqw]"
                  style={{ "--x": pct(NODE_X[i], W), "--y": pct(CARD_TOP, H), "--h": pct(CARD_H, H) } as React.CSSProperties}
                >
                  {/* mobile thread */}
                  <span className="relative flex justify-center md:hidden" aria-hidden="true">
                    <span
                      className={`absolute w-px transition-colors duration-500 ${i < step ? "bg-orange shadow-[0_0_12px_2px_rgba(249,99,3,0.6)]" : "bg-white/15"} ${
                        i === 0 ? "bottom-0 top-4" : i === LAST ? "top-0 h-4" : "inset-y-0"
                      }`}
                    />
                    <span className={`relative mt-3 grid size-[18px] place-items-center rounded-full border bg-navy-deep transition-colors duration-500 ${reached ? "border-orange" : "border-white/30"}`}>
                      <span className={`size-[7px] rounded-full transition-colors duration-500 ${reached ? "bg-orange" : "bg-white/30"}`} />
                    </span>
                  </span>

                  <div className="pb-3 md:h-full md:pb-0">
                    <div
                      className={`glass-light flex flex-col rounded-[1.1em] p-[1em] md:h-full transition-[opacity,box-shadow] duration-500 ${reached ? "" : "opacity-60"} ${
                        i === step ? "shadow-[0_0_0_1px_rgba(249,99,3,0.55),0_0_40px_-8px_rgba(249,99,3,0.55)]" : ""
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => jump(i)}
                        aria-current={i === step ? "step" : undefined}
                        className="group -m-[0.3em] rounded-[0.6em] p-[0.3em] text-left hover:bg-white/5 focus-visible:bg-white/5"
                      >
                        <span className="flex items-center justify-between">
                          <span className="label text-[0.78em] text-white/75 group-hover:text-white">
                            0{i + 1} / {s.label}
                          </span>
                          {i === 0 ? (
                            <span ref={bars} className="flex h-[1.4em] items-end gap-[0.22em]" aria-hidden="true">
                              {[0.4, 0.9, 0.6, 1, 0.5, 0.75, 0.35].map((h, k) => (
                                <span key={k} className="w-[0.22em] origin-bottom rounded-full bg-orange" style={{ height: `${h * 100}%` }} />
                              ))}
                            </span>
                          ) : null}
                        </span>
                        <span className="mt-[0.5em] block text-[1.15em] font-medium leading-tight text-white">{s.title}</span>
                        <span className="sr-only">{s.text}</span>
                      </button>
                      <div className={`mt-auto pt-[0.8em] transition-opacity duration-500 ${reached ? "opacity-100" : "opacity-0"}`}>
                        {i === 0 ? (
                          <div className="flex flex-wrap gap-[0.35em]" role="group" aria-label="Caller language">
                            {(Object.keys(CALLER_LINES) as Lang[]).map((l) => (
                              <button
                                key={l}
                                type="button"
                                onClick={() => chooseLang(l)}
                                aria-pressed={lang === l}
                                className={`label rounded-full border px-[0.55em] py-[0.2em] text-[0.75em] transition-colors ${
                                  lang === l ? "border-orange bg-orange/20 text-white" : "border-white/20 text-white/75 hover:border-white/50 hover:text-white"
                                }`}
                              >
                                {CALLER_LINES[l].code}
                                <span className="sr-only">: replay the caller’s line in {CALLER_LINES[l].name}</span>
                              </button>
                            ))}
                          </div>
                        ) : null}
                        {i === 1 ? (
                          <p
                            className="relative text-[0.95em] leading-snug text-white/90"
                            lang={lang}
                            dir={line.dir}
                            // the script's own font first, so the browser fetches it (only now) instead of a system fallback
                            style={lang === "en" ? undefined : { fontFamily: `var(--font-${lang}), var(--font-archivo)` }}
                          >
                            {/* the invisible full line reserves the space; the typed line sits on top */}
                            <span className="invisible block">{line.open}{line.text}{line.close}</span>
                            <span className="absolute inset-0">
                              {line.open}<span ref={caption}>{line.text}</span>{line.close}
                            </span>
                          </p>
                        ) : null}
                        {i === 2 ? (
                          <div className="flex flex-col gap-[0.4em]">
                            <span className="label text-[0.75em] text-white/75">Suggested specialty</span>
                            <span className="w-fit rounded-full border border-orange/60 px-[0.7em] py-[0.15em] text-[0.95em] text-white">Dermatology</span>
                          </div>
                        ) : null}
                        {i === 3 ? (
                          <ul className="flex flex-col gap-[0.35em]">
                            {[
                              ["Dr. Mariam", "Tue morning"],
                              ["Dr. Omar", "Tue afternoon"],
                              ["Dr. Hana", "Wed morning"],
                            ].map(([who, when], k) => (
                              <li
                                key={who}
                                className={`flex justify-between gap-[0.5em] rounded-[0.5em] border px-[0.6em] py-[0.2em] text-[0.85em] transition-colors duration-500 ${
                                  k === 0 && step >= 3 ? "border-orange/70 bg-orange/15 text-white" : "border-white/10 text-white/75"
                                }`}
                              >
                                <span>{who}</span>
                                <span>{when}</span>
                              </li>
                            ))}
                          </ul>
                        ) : null}
                        {i === 4 ? (
                          <div className="flex flex-col gap-[0.3em]">
                            <span className="relative font-mono text-[0.85em] tracking-[0.06em] text-white">
                              <span className="invisible">{DIGITS}</span>
                              <span ref={digits} className="absolute inset-0">
                                {DIGITS}
                              </span>
                            </span>
                            <span className="w-fit rounded-full bg-white/10 px-[0.6em] py-[0.1em] text-[0.85em] text-white">Caller: “Yes.”</span>
                          </div>
                        ) : null}
                        {i === 5 ? (
                          <div className="flex flex-col gap-[0.35em]">
                            <span className="rounded-[0.6em] rounded-tl-none bg-[#e7f6ec] px-[0.6em] py-[0.35em] text-[0.8em] leading-snug text-navy">
                              Your appointment is confirmed: Dr. Mariam, Tue morning.
                            </span>
                            <span className="flex justify-between rounded-[0.4em] border border-white/10 px-[0.5em] py-[0.15em] text-[0.75em] text-white/80">
                              <span>Sara · Dermatology</span>
                              <span className="text-orange">Booked</span>
                            </span>
                          </div>
                        ) : null}
                      </div>
                    </div>
                    {i === 2 ? (
                      <p className="mt-2 text-[13px] leading-snug text-white/80 md:absolute md:left-[-13.75cqw] md:top-[calc(100%+1.8cqw)] md:mt-0 md:w-[34cqw] md:rounded-[0.8cqw] md:border md:border-white/10 md:bg-navy-ink/60 md:p-[0.9cqw] md:text-[0.92cqw]">
                        {SAFETY_LINE}
                      </p>
                    ) : null}
                  </div>
                </li>
              );
            })}
          </ol>

          {/* the handover: a real button, visible throughout */}
          <div
            className="mt-1 grid grid-cols-[28px_1fr] gap-3 text-[15px] md:absolute md:left-[2.5%] md:right-[1.5%] md:top-[var(--sy)] md:mt-0 md:flex md:-translate-y-1/2 md:flex-row-reverse md:items-center md:justify-between md:text-[1cqw]"
            style={{ "--sy": pct(STAFF_Y, H) } as React.CSSProperties}
          >
            <span aria-hidden="true" className="md:hidden" />
            <div className="flex flex-col gap-[0.6em] md:w-full md:flex-row-reverse md:items-center md:justify-between md:gap-[1em]">
              <button
                type="button"
                onClick={handover}
                className={`flex w-fit items-center gap-[0.8em] rounded-full border py-[0.5em] pl-[0.6em] pr-[1.2em] transition-colors ${
                  forkAt !== null ? "border-orange bg-orange/15" : "border-white/20 bg-navy/70 hover:border-white/50"
                }`}
                aria-describedby={`${uid}-handover`}
              >
                <span className="grid size-[2.2em] place-items-center rounded-full bg-white/10">
                  <svg viewBox="0 0 24 24" className="size-[1.3em]" fill="none" stroke="white" strokeWidth="1.6" aria-hidden="true">
                    <circle cx="12" cy="8" r="3.5" />
                    <path d="M5 20c1.2-3.6 3.8-5.5 7-5.5s5.8 1.9 7 5.5" />
                  </svg>
                </span>
                <span className="flex flex-col text-left">
                  <span className="label text-[0.72em] text-white/75">Handover</span>
                  <span className="whitespace-nowrap text-[1.05em] font-medium text-white">Clinic staff</span>
                </span>
              </button>
              <p id={`${uid}-handover`} className="text-[0.87em] leading-snug text-white/80 md:translate-y-[2.4em] md:text-[0.95em]">
                {HANDOVER_LINE}
              </p>
            </div>
          </div>
        </div>

        {/* controls: play/pause and a scrubber (a native range: draggable, keyboard and touch) */}
        <div className={`mt-3 flex items-center gap-3 border-t border-white/10 pt-3 ${live ? "" : "invisible"} ${mode === "scroll" ? "hidden" : ""}`}>
          <button
            type="button"
            onClick={togglePlay}
            className="grid size-9 shrink-0 place-items-center rounded-full border border-white/20 text-white hover:border-white/50"
            aria-label={playing ? "Pause the example" : "Play the example"}
          >
            <svg viewBox="0 0 24 24" className="size-4" fill="currentColor" aria-hidden="true">
              {playing ? <path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" /> : <path d="M8 5.5v13l10.5-6.5z" />}
            </svg>
          </button>
          <input
            ref={scrub}
            type="range"
            min={0}
            max={LOOP_MS - 1}
            step={10}
            defaultValue={LOOP_MS - 1}
            onPointerDown={pause}
            onKeyDown={pause}
            onInput={(e) => {
              const t = Number((e.target as HTMLInputElement).value);
              if (timer.current) timer.current.iterationCurrentTime = t;
              paint(t);
            }}
            aria-label="Position in the example"
            aria-valuetext={`Step ${Math.max(0, step) + 1} of 6: ${STEPS[Math.max(0, step)].label}`}
            className="scrubber w-full"
          />
        </div>
        <p className="sr-only" aria-live="polite">
          {forkAt !== null ? `Handed over to clinic staff at step ${forkAt + 1}, ${STEPS[forkAt].label}.` : ""}
        </p>
      </div>
    </figure>
  );
}
