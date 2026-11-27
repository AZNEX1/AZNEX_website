"use client";
// A soft specular light that follows the cursor across the glass header and hero panel (desktop only).
import { useEffect } from "react";
import { finePointer, reducedMotion } from "@/lib/motion";

export default function GlassLight() {
  useEffect(() => {
    if (!finePointer() || reducedMotion()) return;
    let frame = 0;
    const onMove = (e: PointerEvent) => {
      const el = (e.target as Element | null)?.closest<HTMLElement>("[data-glass-light]");
      if (!el || frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        const r = el.getBoundingClientRect();
        el.style.setProperty("--mx", `${e.clientX - r.left}px`);
        el.style.setProperty("--my", `${e.clientY - r.top}px`);
        el.style.setProperty("--lo", "1");
      });
    };
    const onOut = (e: PointerEvent) => {
      const el = (e.target as Element | null)?.closest<HTMLElement>("[data-glass-light]");
      if (el && !el.contains(e.relatedTarget as Node | null)) el.style.setProperty("--lo", "0");
    };
    document.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerout", onOut);
    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerout", onOut);
    };
  }, []);
  return null;
}
