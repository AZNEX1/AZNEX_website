// Shared motion guards. Reduced motion: no loops, no scroll scrubbing, no magnetic or cursor effects.
export const reducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export const finePointer = () =>
  typeof window !== "undefined" && window.matchMedia("(hover: hover) and (pointer: fine)").matches;

// Phones and low-power devices get the static picture instead of ambient loops.
export const lowPower = () => {
  if (typeof navigator === "undefined") return true;
  const nav = navigator as Navigator & { connection?: { saveData?: boolean }; deviceMemory?: number };
  return !!nav.connection?.saveData || (nav.hardwareConcurrency ?? 8) <= 4 || (nav.deviceMemory ?? 8) <= 2;
};

// Run cb once the page has loaded and the main thread is idle, so ambient loops never compete with hydration.
export function afterLoadIdle(cb: () => void) {
  let handle = 0;
  let cancelled = false;
  const idle = () => {
    if (cancelled) return;
    handle = window.requestIdleCallback ? window.requestIdleCallback(cb, { timeout: 3000 }) : window.setTimeout(cb, 1200);
  };
  if (document.readyState === "complete") idle();
  else window.addEventListener("load", idle, { once: true });
  return () => {
    cancelled = true;
    window.removeEventListener("load", idle);
    if (window.cancelIdleCallback) window.cancelIdleCallback(handle);
    else window.clearTimeout(handle);
  };
}

// anime.js on demand: the hero's first paint does not wait for its download or evaluation (mobile LCP).
export type Anime = typeof import("animejs");
export const loadAnime = (): Promise<Anime> => import("animejs");
