"use client";
// The hero's line terrain (canvas 2D). Layered ridges rise at both sides of a valley, a floor converges to the
// horizon, and a beam of light rises from the AZNEX mark ([data-beam-from]). It draws one still frame at once;
// motion (a slow swell, a lift under the cursor) starts after load, at 30 fps, and pauses off-screen.
// Reduced motion and low-power devices keep the still frame.
import { createTimer } from "animejs";
import { useEffect, useRef } from "react";
import { afterLoadIdle, finePointer, lowPower, reducedMotion } from "@/lib/motion";

const LINES = 46;

export default function HeroField() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const cv = ref.current!;
    const ctx = cv.getContext("2d");
    const host = cv.parentElement!;
    if (!ctx) return;
    let W = 0, H = 0, dpr = 1, beamX = 0, beamY = 0, beamTop = 0;
    let mx = 0.5, lift = 0, liftTo = 0;

    const size = () => {
      dpr = Math.min(2, devicePixelRatio || 1);
      W = host.clientWidth;
      H = host.clientHeight;
      cv.width = Math.round(W * dpr);
      cv.height = Math.round(H * dpr);
      const tile = host.querySelector<HTMLElement>("[data-beam-from]");
      if (tile) {
        const a = tile.getBoundingClientRect(), b = host.getBoundingClientRect();
        beamX = a.left - b.left + a.width / 2;
        beamY = a.top - b.top + a.height * 0.2;
      } else {
        beamX = W / 2;
        beamY = H * 0.75;
      }
      // the beam stops under the buttons ([data-beam-to]), so it never runs through the headline
      const to = host.querySelector<HTMLElement>("[data-beam-to]");
      beamTop = to ? to.getBoundingClientRect().bottom - host.getBoundingClientRect().top + 6 : H * 0.08;
    };

    const draw = (time: number) => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, H);
      const cx = W / 2;
      const horizon = H * 0.62;
      const narrow = W < 700;

      // floor: lines converging on the horizon, brightest near the centre
      ctx.lineWidth = 1;
      for (let i = -24; i <= 24; i++) {
        const x = cx + i * (W / 18);
        const g = ctx.createLinearGradient(0, horizon, 0, H);
        g.addColorStop(0, "rgba(180,205,255,0)");
        g.addColorStop(1, `rgba(180,205,255,${0.16 * (1 - Math.min(1, Math.abs(i) / 14))})`);
        ctx.strokeStyle = g;
        ctx.beginPath();
        ctx.moveTo(cx + i * 6, horizon);
        ctx.lineTo(x, H);
        ctx.stroke();
      }

      // ridges: back lines sit near the horizon and rise high at the sides; front lines are lower and brighter
      for (let k = 0; k < LINES; k++) {
        const t = k / (LINES - 1);
        const base = horizon + (H - horizon) * Math.pow(t, 1.7);
        const amp = H * (narrow ? 0.42 : 0.62) * (1 - t * 0.72);
        const alpha = 0.06 + 0.26 * Math.pow(1 - Math.abs(t - 0.35) / 0.65, 2);
        ctx.strokeStyle = `rgba(200,218,255,${alpha.toFixed(3)})`;
        ctx.beginPath();
        for (let x = -10; x <= W + 10; x += 8) {
          const u = (x - cx) / (W / 2);
          const au = Math.abs(u);
          const edge = Math.max(0, (au - (narrow ? 0.35 : 0.42)) / (1 - (narrow ? 0.35 : 0.42)));
          const ridge = edge * edge * (3 - 2 * Math.min(1, edge)) * (1 + (au > 1 ? (au - 1) * 0.6 : 0));
          const swell = 1 + 0.07 * Math.sin(u * 5 + time * 0.45 + k * 0.22);
          const near = lift * Math.exp(-((u - (mx * 2 - 1)) ** 2) / 0.05) * 0.05 * H * (1 - t);
          const y = base - amp * ridge * swell - near;
          x < -6 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
        }
        ctx.stroke();
      }

      // the beam from the mark, with a soft pulse
      const pulse = 0.85 + 0.15 * Math.sin(time * 1.2);
      const top = Math.min(beamTop, beamY - 20);
      const beam = ctx.createLinearGradient(0, beamY, 0, top);
      beam.addColorStop(0, `rgba(255,214,184,${0.55 * pulse})`);
      beam.addColorStop(0.35, `rgba(249,99,3,${0.18 * pulse})`);
      beam.addColorStop(1, "rgba(249,99,3,0)");
      ctx.fillStyle = beam;
      ctx.beginPath();
      ctx.moveTo(beamX - 7, beamY);
      ctx.lineTo(beamX + 7, beamY);
      ctx.lineTo(beamX + 40, top);
      ctx.lineTo(beamX - 40, top);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = `rgba(255,236,222,${0.75 * pulse})`;
      ctx.fillRect(beamX - 0.75, top, 1.5, beamY - top);

      // falling light streaks
      for (let i = 0; i < 16; i++) {
        const seed = (i * 9301 + 49297) % 233280 / 233280;
        const x = (seed * 0.9 + 0.05) * W;
        const len = 30 + seed * 70;
        const y = ((time * (18 + seed * 30) + seed * H * 3) % (H * 0.7)) + H * 0.02;
        const sg = ctx.createLinearGradient(0, y, 0, y + len);
        sg.addColorStop(0, "rgba(255,255,255,0)");
        sg.addColorStop(1, `rgba(255,255,255,${0.12 + seed * 0.25})`);
        ctx.fillStyle = sg;
        ctx.fillRect(x, y, 1, len);
      }
      lift += (liftTo - lift) * 0.08;
    };

    size();
    draw(0);
    cv.style.opacity = "1";
    const ro = new ResizeObserver(() => {
      size();
      draw(0);
    });
    ro.observe(host);
    if (reducedMotion() || lowPower()) return () => ro.disconnect();

    const onMove = (e: PointerEvent) => {
      const r = host.getBoundingClientRect();
      mx = (e.clientX - r.left) / r.width;
      liftTo = 1;
    };
    const onLeave = () => (liftTo = 0);
    if (finePointer()) {
      host.addEventListener("pointermove", onMove, { passive: true });
      host.addEventListener("pointerleave", onLeave);
    }
    let timer: ReturnType<typeof createTimer> | null = null;
    let io: IntersectionObserver | null = null;
    const cancel = afterLoadIdle(() => {
      timer = createTimer({ frameRate: 30, onUpdate: (self) => draw(self.currentTime / 1000) });
      io = new IntersectionObserver((entries) => (entries[entries.length - 1].isIntersecting ? timer?.resume() : timer?.pause()));
      io.observe(host);
    });
    return () => {
      cancel();
      timer?.revert();
      io?.disconnect();
      ro.disconnect();
      host.removeEventListener("pointermove", onMove);
      host.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" className="pointer-events-none absolute inset-0 size-full opacity-0 transition-opacity duration-700" />;
}
