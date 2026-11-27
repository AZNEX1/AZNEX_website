// Temporary review page: type specimen and the static hero mood frame. Removed before launch.
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Specimen | AZNEX", robots: { index: false, follow: false } };

const SWATCHES = [
  ["Navy", "#00214D", "bg-navy", "text-white"],
  ["Dark navy", "#0A2F66", "bg-navy-2", "text-white"],
  ["Deep navy (shade)", "#001838", "bg-navy-deep", "text-white"],
  ["Orange", "#F96303", "bg-orange", "text-navy"],
  ["Light grey", "#F4F6F9", "bg-mist", "text-navy"],
  ["Border", "#E2E6EE", "bg-line", "text-navy"],
  ["Grey text", "#5B6475", "bg-slate", "text-white"],
] as const;

export default function Specimen() {
  return (
    <main>
      <section className="mx-auto max-w-[1280px] border-x border-line px-6 py-24 md:px-12">
        <p className="label text-xs text-slate">Type specimen · Archivo (variable width) + Geist Mono</p>

        <div className="mt-12 grid gap-12">
          <Row name="Display XL · Archivo 118% width, 600, −3.5%">
            <p className="display text-[clamp(3rem,8vw,7.5rem)]">Intelligence, put to work.</p>
          </Row>
          <Row name="H2 · Archivo 112% width, 500">
            <h2 className="max-w-[18ch] text-[clamp(2rem,4.2vw,3.75rem)] font-medium leading-[1.02] tracking-[-0.03em] [font-stretch:112%]">
              Enterprise AI that works between your people and your systems.
            </h2>
          </Row>
          <Row name="H3 · Archivo 100% width, 600">
            <h3 className="text-2xl font-semibold tracking-[-0.01em]">Voice AI agents</h3>
          </Row>
          <Row name="Body L · Archivo 100%, 400, 20/30">
            <p className="max-w-[60ch] text-xl leading-[1.5] text-slate">
              AZNEX builds AI agents and intelligent automation for repetitive operational work, with security and human
              oversight designed in.
            </p>
          </Row>
          <Row name="Body · 16/26">
            <p className="max-w-[62ch] leading-[1.65] text-slate">
              Organisations carry a hidden workload of calls, appointments, reminders and data passing between systems.
              AZNEX builds AI for this work, with clear handover to people.
            </p>
          </Row>
          <Row name="Label · Geist Mono 12, uppercase, +8%">
            <p className="label text-xs text-slate">01 / Understand · Enterprise AI · United Arab Emirates</p>
          </Row>
          <Row name="Buttons, badge, caption">
            <div className="flex flex-wrap items-center gap-4">
              <a className="btn-primary" href="#">Discuss Your Requirements</a>
              <a className="btn-ghost" href="#">Explore our AI solutions</a>
              <span className="badge border-orange/60 text-[0.6875rem] text-[#B84700]">
                <span className="size-1.5 rounded-full bg-orange" /> In development
              </span>
              <span className="text-sm italic text-slate">Illustrative example. Fictional data.</span>
            </div>
          </Row>
        </div>

        <p className="label mt-24 text-xs text-slate">Colours · PRD section 9</p>
        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">
          {SWATCHES.map(([name, hex, bg, fg]) => (
            <div key={hex} className={`${bg} ${fg} flex aspect-[4/5] flex-col justify-end rounded-xl border border-line p-3`}>
              <span className="text-sm font-medium">{name}</span>
              <span className="font-mono text-xs opacity-80">{hex}</span>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}

function Row({ name, children }: { name: string; children: React.ReactNode }) {
  return (
    <div className="grid gap-3 border-t border-line pt-6 md:grid-cols-[220px_1fr]">
      <span className="label text-xs text-slate">{name}</span>
      <div>{children}</div>
    </div>
  );
}
