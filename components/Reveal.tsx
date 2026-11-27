"use client";
// Headings reveal through a mask, chat bubbles fade up, as they scroll into view. Only elements still below the
// fold are hidden first, so nothing already on screen flickers; without JS or with reduced motion all stays visible.
// A position check per scroll frame (not an observer): a clipped element has no area to intersect, and the check
// can never skip an element on a fast scroll. It stops listening once everything is shown.
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { reducedMotion } from "@/lib/motion";

export default function Reveal() {
  const path = usePathname();
  useEffect(() => {
    if (reducedMotion()) return;
    let waiting = [...document.querySelectorAll<HTMLElement>("[data-reveal]")].filter((el) => el.getBoundingClientRect().top > innerHeight);
    waiting.forEach((el) => el.classList.add("reveal-wait"));
    let raf = 0;
    const check = () => {
      raf = 0;
      const line = innerHeight * 0.9;
      waiting = waiting.filter((el) => {
        if (el.parentElement!.getBoundingClientRect().top > line) return true;
        el.classList.remove("reveal-wait");
        return false;
      });
      if (!waiting.length) removeEventListener("scroll", onScroll);
    };
    const onScroll = () => (raf ||= requestAnimationFrame(check));
    addEventListener("scroll", onScroll, { passive: true });
    return () => {
      removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, [path]);
  return null;
}
