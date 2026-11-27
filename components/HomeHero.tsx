// Home hero: the headline over a valley of line terrain; a beam rises from the AZNEX mark below it.
import Link from "next/link";
import HeroField from "./HeroField";
import { Badge } from "./ui";

// PRD 4.1 item 3: the AI solution areas, each in development
const STRIP = ["Voice AI agents", "Conversational messaging", "Customer communication automation", "Workflow automation", "CRM integration"];

export default function HomeHero() {
  return (
    <section className="relative isolate flex min-h-[max(720px,100svh)] flex-col overflow-hidden bg-ink">
      {/* deep navy glow behind the valley */}
      <div className="absolute inset-0 -z-20 bg-[radial-gradient(60%_50%_at_50%_58%,#0A2F66_0%,#00214D_35%,#00091A_75%)]" aria-hidden="true" />
      <HeroField />

      <div className="relative mx-auto flex w-full max-w-[1100px] flex-1 flex-col items-center px-5 pt-32 text-center md:pt-40">
        <p className="label inline-flex items-center gap-2 rounded-full border border-white/15 bg-ink/60 px-4 py-2 text-[10.5px] text-fog backdrop-blur-sm sm:text-[11px]">
          <span className="size-1.5 rounded-full bg-orange shadow-[0_0_10px_2px_rgba(249,99,3,0.7)]" />
          Enterprise AI · United Arab Emirates
        </p>
        <h1 className="display mt-7 text-[clamp(2.9rem,8.4vw,7.4rem)] [text-shadow:0_4px_40px_rgba(0,9,26,0.8)]">
          Intelligence,
          <br /> put to work.
        </h1>
        <p className="mt-6 max-w-[46ch] text-base leading-relaxed text-fog md:text-lg">
          AZNEX builds AI agents and intelligent automation for repetitive operational work, with security and human oversight designed in.
        </p>
        <div data-beam-to className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:gap-4">
          <Link className="btn-primary" href="/contact">
            Discuss Your Requirements
          </Link>
          <Link className="btn-ghost" href="/solutions">
            Explore our AI solutions <span aria-hidden="true">→</span>
          </Link>
        </div>

        {/* the mark the beam rises from (the full-colour mark on its white tile, as the logo rules require) */}
        <div className="relative mt-auto pb-16 pt-16 md:pb-20 md:pt-24">
          <div
            data-beam-from
            className="relative grid size-[74px] place-items-center rounded-[22px] border border-white/30 bg-white shadow-[0_0_0_8px_rgba(255,255,255,0.04),0_0_60px_8px_rgba(249,99,3,0.45),0_20px_50px_-10px_rgba(0,0,0,0.6)] md:size-[88px] md:rounded-[26px]"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/icon.svg" alt="" width={56} height={56} className="size-[78%]" />
          </div>
        </div>
      </div>

      <div className="relative mx-auto flex w-full max-w-[1240px] flex-col items-center gap-3 border-t border-white/10 px-5 py-6 lg:flex-row lg:gap-8">
        <Badge />
        <ul className="flex flex-1 flex-wrap justify-center gap-x-7 gap-y-2 lg:justify-between">
          {STRIP.map((s) => (
            <li key={s} className="label text-[11px] text-fog">
              {s}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
