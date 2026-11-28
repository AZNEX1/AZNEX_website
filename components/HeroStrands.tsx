"use client";
// Live voice strands along the horizon's rim (canvas 2D: measured cheaper than updating SVG paths).
// Idle drift at 30 fps, amplitude rises near the cursor and briefly with scroll speed.
// The server-rendered SVG strands stay as the first paint and as the reduced-motion / low-power picture.
import type { Timer } from "animejs";
import { useEffect, useRef } from "react";
import { afterLoadIdle, finePointer, loadAnime, lowPower, reducedMotion } from "@/lib/motion";

const BAND = 360; // canvas height; the rim's peak sits LIFT px from its top
const LIFT = 180;

export default function HeroStrands() {
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const cv = canvas.current;
    if (!cv || reducedMotion() || lowPower()) return;
    const ctx = cv.getContext("2d");
    const section = cv.closest("section");
    const horizon = section?.querySelector<HTMLElement>(".horizon");
    const staticSvg = section?.querySelector<SVGElement>("[data-static-strands]");
    if (!ctx || !section || !horizon) return;

    let W = 0, R = 0, dpr = 1;
    const size = () => {
      dpr = Math.min(2, window.devicePixelRatio || 1);
      W = section.clientWidth;
      R = horizon.offsetWidth / 2;
      cv.width = Math.round(W * dpr);
      cv.height = Math.round(BAND * dpr);
      cv.style.width = `${W}px`;
    };
    size();
    const ro = new ResizeObserver(size);
    ro.observe(section);

    let mx = -9999, boost = 0, lastY = window.scrollY;
    const fine = finePointer();
    const onMove = (e: PointerEvent) => {
      const r = cv.getBoundingClientRect();
      mx = e.clientX - r.left;
    };
    const onLeave = () => (mx = -9999);
    const onScroll = () => {
      boost = Math.min(1, boost + Math.abs(window.scrollY - lastY) / 120);
      lastY = window.scrollY;
    };
    if (fine) {
      section.addEventListener("pointermove", onMove, { passive: true });
      section.addEventListener("pointerleave", onLeave);
    }
    window.addEventListener("scroll", onScroll, { passive: true });

    const strand = (t: number, amp: number, phase: number, lift: number) => {
      ctx.beginPath();
      const cx = W / 2, cy = LIFT + R;
      for (let x = -10; x <= W + 10; x += 4) {
        const dx = x - cx;
        if (Math.abs(dx) >= R) continue;
        const a = Math.asin(dx / R);
        const s = R * a; // distance along the rim
        const near = mx > -9000 ? Math.exp(-((x - mx) ** 2) / (2 * 170 ** 2)) : 0;
        const k = amp * (0.8 + 0.2 * Math.sin(s / 140 + t * 0.6 + phase)) * (1 + near * 0.9 + boost * 0.7);
        const r = R + lift + k * Math.sin(s / 15 + t * 1.6 + phase);
        const px = cx + r * Math.sin(a), py = cy - r * Math.cos(a);
        x < -6 ? ctx.moveTo(px, py) : ctx.lineTo(px, py);
      }
      ctx.stroke();
    };

    const draw = (t: number) => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, BAND);
      ctx.lineCap = "round";
      ctx.strokeStyle = "rgba(249,99,3,0.16)";
      ctx.lineWidth = 14;
      strand(t, 30, 0, 22);
      ctx.strokeStyle = "rgba(249,99,3,0.3)";
      ctx.lineWidth = 6;
      strand(t, 30, 0, 22);
      ctx.strokeStyle = "#F96303";
      ctx.lineWidth = 2;
      strand(t, 30, 0, 22);
      ctx.globalAlpha = 0.65;
      ctx.lineWidth = 1;
      strand(t, 20, 1.2, 18);
      ctx.strokeStyle = "#FFD9BF";
      ctx.globalAlpha = 0.55;
      strand(t, 12, 2.4, 15);
      ctx.globalAlpha = 1;
      boost *= 0.9;
    };

    let timer: Timer | null = null;
    let io: IntersectionObserver | null = null;
    let gone = false;
    // anime.js is fetched only now, after load and idle, so it never delays the first paint
    const start = async () => {
      const { createTimer } = await loadAnime();
      if (gone) return;
      timer = createTimer({ frameRate: 30, onUpdate: (self) => draw(self.currentTime / 1000) });
      draw(0);
      cv.style.opacity = "1";
      if (staticSvg) staticSvg.style.opacity = "0";
      io = new IntersectionObserver((entries) => (entries[entries.length - 1].isIntersecting ? timer?.resume() : timer?.pause()));
      io.observe(section);
    };
    const cancel = afterLoadIdle(() => void start());

    return () => {
      gone = true;
      cancel();
      timer?.revert();
      io?.disconnect();
      ro.disconnect();
      section.removeEventListener("pointermove", onMove);
      section.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <canvas
      ref={canvas}
      aria-hidden="true"
      className="pointer-events-none absolute left-1/2 -translate-x-1/2 opacity-0 transition-opacity duration-700"
      style={{ top: -LIFT, height: BAND }}
    />
  );
}
