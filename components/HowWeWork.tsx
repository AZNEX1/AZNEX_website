"use client";
// PRD Home section 5. Pinned while you scroll through it (CSS, .pin-track); scroll position picks the step.
// Every line is always readable; the scrub only moves the highlight. Steps are buttons: they scroll to their
// place when pinned, or simply select when not (reduced motion, short screens).
import { useEffect, useRef, useState } from "react";
import { Icon, Label } from "./ui";

const STEPS = [
  { icon: "understand", title: "Understand", text: "We learn how the work is done today and where time goes." },
  { icon: "design", title: "Design", text: "We decide what the AI handles, where people step in, and how data is protected." },
  { icon: "build", title: "Build", text: "We build and test with fictional data first." },
  { icon: "integrate", title: "Integrate", text: "We connect to the systems you already use, scoped for your organisation." },
  { icon: "improve", title: "Improve", text: "We review how it performs and refine it with your team." },
];

const isPinned = (el: HTMLElement | null) => !!el && getComputedStyle(el).position === "sticky";

export default function HowWeWork() {
  const track = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    let raf = 0;
    let disposed = false;
    const update = () => {
      raf = 0;
      // a late scroll/observer callback can land after unmount (refs are null by then)
      if (disposed || !el.isConnected) return;
      if (!isPinned(stage.current)) return el.style.setProperty("--p", "1");
      const r = el.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, -r.top / (r.height - innerHeight)));
      el.style.setProperty("--p", p.toFixed(4));
      setActive(Math.min(STEPS.length - 1, Math.floor(p * STEPS.length)));
    };
    const onScroll = () => {
      if (!disposed) raf ||= requestAnimationFrame(update);
    };
    // listen only while on screen; the last entry is the current state
    const io = new IntersectionObserver((entries) => {
      if (entries[entries.length - 1].isIntersecting) {
        addEventListener("scroll", onScroll, { passive: true });
        onScroll();
      } else removeEventListener("scroll", onScroll);
    });
    io.observe(el);
    update();
    return () => {
      disposed = true;
      io.disconnect();
      removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  function go(i: number) {
    const el = track.current;
    if (!el || !isPinned(stage.current)) return setActive(i);
    const top = el.getBoundingClientRect().top + scrollY;
    scrollTo({ top: top + ((i + 0.5) / STEPS.length) * (el.offsetHeight - innerHeight), behavior: "smooth" });
  }

  return (
    <section ref={track} className="pin-track relative bg-mist" aria-labelledby="how-heading" style={{ "--p": 1 } as React.CSSProperties}>
      <div ref={stage} className="pin-stage">
        <div className="mx-auto w-full max-w-[1280px] px-6 py-24 md:px-12">
          <Label n="04">How we work</Label>
          <h2 id="how-heading" data-reveal="mask" className="heading mt-4 max-w-[16ch] text-[clamp(2rem,4.2vw,3.5rem)]">
            Five steps, from your work to working AI.
          </h2>

          <div className="relative mt-14">
            {/* the progress line: across on desktop, down on mobile */}
            <div className="absolute left-[19px] top-5 h-[calc(100%-40px)] w-px bg-line md:left-0 md:top-[19px] md:h-px md:w-full" aria-hidden="true">
              <div className="h-full w-full origin-top scale-y-[var(--p)] bg-orange md:origin-left md:scale-x-[var(--p)] md:scale-y-100" />
            </div>
            <ol className="relative grid gap-6 md:grid-cols-5 md:gap-6">
              {STEPS.map((s, i) => {
                const on = i === active;
                return (
                  <li key={s.title}>
                    <button
                      type="button"
                      onClick={() => go(i)}
                      aria-current={on ? "step" : undefined}
                      className="group grid w-full grid-cols-[40px_1fr] gap-4 rounded-2xl text-left md:grid-cols-1"
                    >
                      <span
                        className={`grid size-10 place-items-center rounded-full border bg-white transition-colors duration-300 ${
                          on ? "border-orange text-navy" : i < active ? "border-orange/60 text-slate" : "border-line text-slate"
                        }`}
                      >
                        <Icon name={s.icon} className="size-5" />
                      </span>
                      <span>
                        <span className="label text-xs text-slate">0{i + 1}</span>
                        <span className={`mt-1 block text-xl font-medium transition-colors duration-300 ${on ? "text-navy" : "text-navy/70"}`}>{s.title}</span>
                        <span className={`mt-2 block leading-relaxed transition-colors duration-300 ${on ? "text-navy" : "text-slate"}`}>{s.text}</span>
                      </span>
                    </button>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
