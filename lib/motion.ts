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
