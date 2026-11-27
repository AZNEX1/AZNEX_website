// Small shared pieces: the status badge, the mockup caption, section labels and the line-and-node icons.

export function Badge({ children = "In development", dark = false }: { children?: string; dark?: boolean }) {
  // #B84700 on white: orange #F96303 is too light for small text there (AA)
  return (
    <span className={`badge w-fit shrink-0 text-[11px] ${dark ? "border-orange/50 text-orange" : "border-orange/60 text-[#B84700]"}`}>
      <span className="size-[0.5em] rounded-full bg-orange" />
      {children}
    </span>
  );
}

export function Caption({ dark = false }: { dark?: boolean }) {
  return <p className={`label text-[11px] ${dark ? "text-white/75" : "text-slate"}`}>Illustrative example. Fictional data.</p>;
}

export function Label({ n, children, dark = false }: { n: string; children: string; dark?: boolean }) {
  return (
    <p className={`label text-xs ${dark ? "text-white/70" : "text-slate"}`}>
      <span className={dark ? "text-orange" : "text-[#B84700]"}>{n}</span> / {children}
    </p>
  );
}

// Each entry: path data, or "c cx cy r" for a node. Every stroke has pathLength 1 so CSS can draw it.
const ICONS: Record<string, string[]> = {
  agent: ["M5 22c2-9 20-9 22 0", "c 16 11 4", "c 5 22 1.8", "c 27 22 1.8"],
  automation: ["M7 18a9 9 0 0 1 15-9", "M25 14a9 9 0 0 1-15 9", "c 22 9 1.8", "c 10 23 1.8"],
  connected: ["M8 9l16 0M8 9l8 15M24 9l-8 15", "c 8 9 2.2", "c 24 9 2.2", "c 16 24 2.2"],
  voice: ["M3 16h5l2.5-6 3 12 3-9 3 6 2-3H29", "c 3 16 1.6", "c 29 16 1.6"],
  message: ["M6 7h20v13H14l-6 5v-5H6z", "c 11 13.5 1.2", "c 16 13.5 1.2", "c 21 13.5 1.2"],
  reminder: ["M16 7a9 9 0 1 1 0 18a9 9 0 0 1 0-18", "M16 11v5l4 3", "c 16 16 1.4"],
  workflow: ["M7 9h9v14h9", "c 7 9 2.2", "c 16 16 2.2", "c 25 23 2.2"],
  industry: ["M13 5h6v8h8v6h-8v8h-6v-8H5v-6h8z", "c 16 16 1.6"],
  oversight: ["M11 12a5 5 0 1 0 10 0a5 5 0 0 0-10 0", "M6 27c1.5-5 5-7.5 10-7.5s8.5 2.5 10 7.5", "c 26 8 2"],
  lock: ["M9 15h14v11H9z", "M12 15v-4a4 4 0 0 1 8 0v4", "c 16 20.5 1.8"],
  shield: ["M16 4l10 4v8c0 6-4 10-10 12C10 26 6 22 6 16V8z", "c 16 15 2"],
  audit: ["M11 9h15M11 16h15M11 23h10", "c 6 9 1.6", "c 6 16 1.6", "c 6 23 1.6"],
  pin: ["M16 28s9-8 9-14a9 9 0 0 0-18 0c0 6 9 14 9 14z", "c 16 14 3"],
  eye: ["M3 16s5-8.5 13-8.5S29 16 29 16s-5 8.5-13 8.5S3 16 3 16z", "c 16 16 3.5"],
  check: ["M16 4a12 12 0 1 1 0 24a12 12 0 0 1 0-24", "M10.5 16.5l4 4 7-8"],
  understand: ["M14 6a8 8 0 1 0 0 16a8 8 0 0 0 0-16", "M20 20l7 7", "c 14 14 1.6"],
  design: ["M5 27h22", "M8 23l14-14 3 3-14 14H8z", "c 22 9 1.6"],
  build: ["M6 6h8v8H6zM18 18h8v8h-8z", "M14 10h8v8"],
  integrate: ["M4 16h8M20 16h8", "M12 10h8v12h-8z", "c 4 16 1.6", "c 28 16 1.6"],
  improve: ["M5 24l7-7 5 4 10-11", "M21 10h6v6", "c 12 17 1.6"],
};

export function Icon({ name, className = "size-8" }: { name: keyof typeof ICONS | string; className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={`icon-draw ${className}`} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {ICONS[name].map((d, i) => {
        if (d.startsWith("c ")) {
          const [, cx, cy, r] = d.split(" ");
          return <circle key={i} cx={cx} cy={cy} r={r} pathLength={1} />;
        }
        return <path key={i} d={d} pathLength={1} />;
      })}
    </svg>
  );
}
