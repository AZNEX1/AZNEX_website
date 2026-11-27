"use client";
// A workflow drawn as a snake of squares: left to right, turn, right to left, each square pointing to the next.
// A signal runs along the path and lights each square in turn.
//   mode "loop":   plays when on screen, with play/pause; clicking a square jumps there and pauses.
//   mode "scroll": inside a .pin-track the page scroll moves the signal; clicking scrolls to that square.
// The squares are an <ol> of real buttons (the text equivalent); the path and signal are decorative SVG.
// Placement is pure CSS per breakpoint, so nothing moves when the script loads.
import { animate, createTimer, svg, type Timer } from "animejs";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import { afterLoadIdle, reducedMotion } from "@/lib/motion";
import { Icon } from "./ui";

export type FlowStep = { key: string; label: string; title: string; text: string; icon: string };

type Props = {
  steps: FlowStep[];
  cols: [number, number, number]; // columns at base, md, lg
  mode?: "loop" | "scroll";
  stepMs?: number;
  square?: boolean; // square tiles (true) or cards that grow with their text
  showText?: boolean; // print each step's text inside its tile
  renderDetail?: (i: number, active: boolean, jump: (i: number) => void) => React.ReactNode;
  handover?: string; // when set, a "Clinic staff" fork with this line
  label: string; // accessible name of the list
};

const place = (i: number, c: number) => {
  const row = Math.floor(i / c);
  const p = i % c;
  return { r: row + 1, c: (row % 2 === 0 ? p : c - 1 - p) + 1 };
};

export default function FlowSnake({ steps, cols, mode = "loop", stepMs = 1800, square = true, showText = false, renderDetail, handover, label }: Props) {
  const uid = useId().replace(/:/g, "");
  const n = steps.length;
  const root = useRef<HTMLDivElement>(null);
  const grid = useRef<HTMLOListElement>(null);
  const base = useRef<SVGPathElement>(null);
  const prog = useRef<SVGPathElement>(null);
  const dot = useRef<SVGGElement>(null);
  const fork = useRef<SVGPathElement>(null);
  const staff = useRef<HTMLDivElement>(null);
  const cum = useRef<number[]>([0]);
  const timer = useRef<Timer | null>(null);
  const wanted = useRef(true);
  const activeRef = useRef(n - 1);
  const scrollToStep = useRef<((i: number) => boolean) | null>(null);
  const [active, setActive] = useState(n - 1); // first paint and reduced motion: the whole path, last step lit
  const [chevrons, setChevrons] = useState<{ x: number; y: number; a: number }[]>([]);
  const [box, setBox] = useState({ w: 0, h: 0 });
  const [live, setLive] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [forkAt, setForkAt] = useState<number | null>(null);

  // Put the signal at a distance along the path; light the square it has reached.
  const paintAt = useCallback(
    (len: number) => {
      const p = base.current;
      if (!p) return;
      const total = cum.current[n - 1] || 1;
      const l = Math.max(0, Math.min(total, len));
      prog.current?.setAttribute("stroke-dashoffset", String(total - l));
      const pt = p.getPointAtLength(l);
      dot.current?.setAttribute("transform", `translate(${pt.x} ${pt.y})`);
      let i = 0;
      while (i < n - 1 && cum.current[i + 1] <= l + 0.5) i++;
      if (i !== activeRef.current) {
        activeRef.current = i;
        setActive(i);
      }
    },
    [n],
  );

  // Measure the squares and draw the path through their centres.
  const measure = useCallback(() => {
    const g = grid.current, r = root.current;
    if (!g || !r) return;
    const rb = r.getBoundingClientRect();
    const pts = [...g.querySelectorAll<HTMLElement>("[data-sq]")].map((el) => {
      const b = el.getBoundingClientRect();
      return { x: b.left - rb.left + b.width / 2, y: b.top - rb.top + b.height / 2 };
    });
    if (pts.length !== n) return;
    const d = "M" + pts.map((q) => `${q.x.toFixed(1)} ${q.y.toFixed(1)}`).join(" L");
    base.current?.setAttribute("d", d);
    prog.current?.setAttribute("d", d);
    const c = [0];
    for (let i = 1; i < n; i++) c.push(c[i - 1] + Math.hypot(pts[i].x - pts[i - 1].x, pts[i].y - pts[i - 1].y));
    cum.current = c;
    prog.current?.setAttribute("stroke-dasharray", String(c[n - 1] || 1));
    setBox({ w: rb.width, h: rb.height });
    setChevrons(pts.slice(1).map((q, i) => ({ x: (q.x + pts[i].x) / 2, y: (q.y + pts[i].y) / 2, a: (Math.atan2(q.y - pts[i].y, q.x - pts[i].x) * 180) / Math.PI })));
    paintAt(c[activeRef.current]);
  }, [n, paintAt]);

  useEffect(() => {
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(root.current!);
    return () => ro.disconnect();
  }, [measure]);

  // Loop mode: dwell on a square, then travel to the next; pause off-screen.
  useEffect(() => {
    if (mode !== "loop" || reducedMotion()) return;
    let io: IntersectionObserver | undefined;
    const cancel = afterLoadIdle(() => {
      const dwell = 0.62;
      const tm = createTimer({
        duration: stepMs * n,
        loop: true,
        autoplay: false,
        onUpdate: (self) => {
          const t = self.iterationCurrentTime / stepMs;
          const i = Math.min(n - 1, Math.floor(t));
          const f = Math.max(0, (t - i - dwell) / (1 - dwell));
          const c = cum.current;
          paintAt(i >= n - 1 ? c[n - 1] : c[i] + (c[i + 1] - c[i]) * f);
        },
      });
      timer.current = tm;
      setLive(true);
      io = new IntersectionObserver((entries) => {
        const on = entries[entries.length - 1].isIntersecting;
        if (on && wanted.current && tm.paused) {
          tm.resume();
          setPlaying(true);
        } else if (!on && !tm.paused) tm.pause();
      });
      io.observe(root.current!);
    });
    return () => {
      cancel();
      io?.disconnect();
      timer.current?.revert();
      timer.current = null;
    };
  }, [mode, n, stepMs, paintAt]);

  // Scroll mode: the position inside the pinned track moves the signal.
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
      paintAt(p * (cum.current[n - 1] || 0));
    };
    const onScroll = () => (raf ||= requestAnimationFrame(update));
    scrollToStep.current = (i) => {
      if (!pinned()) return false;
      const top = track.getBoundingClientRect().top + scrollY;
      scrollTo({ top: top + (cum.current[i] / (cum.current[n - 1] || 1)) * span() + 2, behavior: "smooth" });
      return true;
    };
    if (pinned()) setLive(true);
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
  }, [mode, n, paintAt]);

  const pause = () => {
    wanted.current = false;
    timer.current?.pause();
    setPlaying(false);
  };

  const jump = useCallback(
    (i: number) => {
      if (scrollToStep.current?.(i)) return;
      wanted.current = false;
      timer.current?.pause();
      setPlaying(false);
      if (timer.current) timer.current.iterationCurrentTime = i * stepMs;
      paintAt(cum.current[i]);
      activeRef.current = i;
      setActive(i);
    },
    [paintAt, stepMs],
  );

  function togglePlay() {
    const tm = timer.current;
    if (!tm) return;
    if (tm.paused) {
      wanted.current = true;
      tm.resume();
      setPlaying(true);
    } else pause();
  }

  // The handover: a line forks from the current square to clinic staff, then the call carries on.
  function handOver() {
    const at = activeRef.current;
    const r = root.current!.getBoundingClientRect();
    const sq = grid.current!.querySelectorAll<HTMLElement>("[data-sq]")[at].getBoundingClientRect();
    const st = staff.current!.getBoundingClientRect();
    const x = sq.left - r.left + sq.width / 2, y = sq.bottom - r.top;
    const tx = st.left - r.left + 48, ty = st.top - r.top;
    const midY = y + (ty - y) / 2;
    const path = fork.current!;
    path.setAttribute("d", `M${x} ${y} V${midY} H${tx} V${ty}`);
    const tm = timer.current;
    const resume = !!tm && !tm.paused;
    tm?.pause();
    setForkAt(at);
    path.style.opacity = "1";
    const done = () => {
      path.style.opacity = "0";
      setForkAt(null);
      if (resume && wanted.current) tm?.resume();
    };
    if (reducedMotion()) return void setTimeout(done, 2400);
    const [d] = svg.createDrawable(path);
    animate(d, { draw: ["0 0", "0 1", "0 1", "1 1"], duration: 2400, ease: "inOutSine", onComplete: done });
  }

  const vars = (i: number) => {
    const [a, b, c] = cols.map((k) => place(i, k));
    return { "--r0": a.r, "--c0": a.c, "--r1": b.r, "--c1": b.c, "--r2": c.r, "--c2": c.c } as React.CSSProperties;
  };
  const gridCols = { "--g0": cols[0], "--g1": cols[1], "--g2": cols[2] } as React.CSSProperties;

  return (
    <div className={renderDetail ? "grid gap-5 lg:grid-cols-[1fr_340px] lg:items-start" : ""}>
      <div ref={root} className="relative">
        {/* the path, its progress, the chevrons and the signal: under the squares */}
        <svg className="pointer-events-none absolute inset-0 z-0 size-full overflow-visible" width={box.w} height={box.h} aria-hidden="true">
          <defs>
            <filter id={`${uid}-glow`} x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="5" />
            </filter>
          </defs>
          <path ref={base} fill="none" stroke="#3a5582" strokeWidth="1.5" strokeDasharray="3 6" />
          <path ref={prog} fill="none" stroke="#F96303" strokeWidth="2.5" strokeLinecap="round" />
          <path ref={fork} fill="none" stroke="#F96303" strokeWidth="2" strokeLinecap="round" style={{ opacity: 0 }} />
          {chevrons.map((c, i) => (
            <path
              key={i}
              d="M-5 -6 L2 0 L-5 6"
              transform={`translate(${c.x} ${c.y}) rotate(${c.a})`}
              fill="none"
              stroke={i < active ? "#F96303" : "#6d86b0"}
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          ))}
          <g ref={dot}>
            <circle r="9" fill="#F96303" opacity="0.6" filter={`url(#${uid}-glow)`} />
            <circle r="3.5" fill="#FFE3CF" />
          </g>
        </svg>

        <ol
          ref={grid}
          aria-label={label}
          className="relative z-10 grid grid-cols-[repeat(var(--g0),minmax(0,1fr))] gap-x-[clamp(18px,3vw,44px)] gap-y-[clamp(26px,4vw,52px)] md:grid-cols-[repeat(var(--g1),minmax(0,1fr))] lg:grid-cols-[repeat(var(--g2),minmax(0,1fr))]"
          style={gridCols}
        >
          {steps.map((s, i) => {
            const on = i === active;
            const done = i < active;
            return (
              <li key={s.key} style={vars(i)} className="[grid-column:var(--c0)] [grid-row:var(--r0)] md:[grid-column:var(--c1)] md:[grid-row:var(--r1)] lg:[grid-column:var(--c2)] lg:[grid-row:var(--r2)]">
                <button
                  type="button"
                  data-sq
                  onClick={() => jump(i)}
                  aria-current={on ? "step" : undefined}
                  className={`tile group relative flex w-full flex-col rounded-[18px] p-4 text-left transition-[border-color,box-shadow,transform] duration-300 hover:-translate-y-0.5 hover:border-[#2f4e80] md:p-5 ${
                    square ? "aspect-square" : "h-full min-h-[150px]"
                  } ${on ? "flow-on" : ""}`}
                >
                  <span className="flex items-start justify-between">
                    <span className={`label text-[11px] ${on || done ? "text-orange" : "text-mute"}`}>
                      {String(i + 1).padStart(2, "0")}
                      <span className="hidden sm:inline"> / {s.label}</span>
                    </span>
                    <span className={`grid size-9 place-items-center rounded-xl border transition-colors duration-300 ${on ? "border-orange/70 bg-orange/15 text-orange" : "border-edge text-fog"}`}>
                      <Icon name={s.icon} className="size-5" />
                    </span>
                  </span>
                  <span className={`mt-auto block font-medium leading-snug ${square ? "text-[15px] md:text-base" : "pt-6 text-lg"} ${on ? "text-white" : "text-white/85"}`}>
                    {s.title}
                  </span>
                  {showText ? <span className="mt-2 block text-sm leading-relaxed text-fog">{s.text}</span> : <span className="sr-only">{s.text}</span>}
                </button>
              </li>
            );
          })}
        </ol>

        {handover ? (
          <div ref={staff} className="relative z-10 mt-[clamp(26px,4vw,52px)] flex flex-col gap-3 sm:flex-row sm:items-center">
            <button
              type="button"
              onClick={handOver}
              aria-describedby={`${uid}-handover`}
              className={`tile flex w-fit items-center gap-3 rounded-full py-2 pl-2 pr-5 transition-colors ${forkAt !== null ? "flow-on" : "hover:border-[#2f4e80]"}`}
            >
              <span className="grid size-9 place-items-center rounded-full border border-edge text-fog">
                <Icon name="oversight" className="size-5" />
              </span>
              <span className="flex flex-col text-left">
                <span className="label text-[10px] text-mute">Handover</span>
                <span className="font-medium">Clinic staff</span>
              </span>
            </button>
            <p id={`${uid}-handover`} className="text-sm text-fog">
              {handover}
            </p>
          </div>
        ) : null}
      </div>

      {renderDetail ? (
        <div className="tile rounded-[20px] p-5">
          {/* every step's detail is stacked in one cell, so the panel never changes height */}
          <div className="grid">
            {steps.map((s, i) => (
              <div key={s.key} className={`[grid-area:1/1] transition-opacity duration-300 ${i === active ? "opacity-100" : "pointer-events-none opacity-0"}`} aria-hidden={i !== active}>
                <p className="label text-[11px] text-orange">
                  {String(i + 1).padStart(2, "0")} / {s.label}
                </p>
                <p className="mt-2 text-lg font-medium leading-snug">{s.title}</p>
                <p className="mt-1 text-sm leading-relaxed text-fog">{s.text}</p>
                <div className="mt-4">{renderDetail(i, i === active, jump)}</div>
              </div>
            ))}
          </div>
        </div>
      ) : null}

      <div className={`flex items-center gap-3 ${renderDetail ? "lg:col-span-2" : "mt-6"} ${mode === "loop" && live ? "" : "hidden"}`}>
        <button
          type="button"
          onClick={togglePlay}
          className="grid size-9 place-items-center rounded-full border border-edge text-white hover:border-white/50"
          aria-label={playing ? "Pause the example" : "Play the example"}
        >
          <svg viewBox="0 0 24 24" className="size-4" fill="currentColor" aria-hidden="true">
            {playing ? <path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" /> : <path d="M8 5.5v13l10.5-6.5z" />}
          </svg>
        </button>
        <span className="label text-[11px] text-mute">{playing ? "Playing" : "Paused"} · select any square</span>
      </div>
      <p className="sr-only" aria-live="polite">
        {forkAt !== null ? `Handed over to clinic staff at step ${forkAt + 1}, ${steps[forkAt].label}.` : ""}
      </p>
    </div>
  );
}
