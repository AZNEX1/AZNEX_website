// Home hero: glowing arc horizon and voice strands behind a centred glass panel; the workflow stage below.
import Link from "next/link";
import HeroStrands from "./HeroStrands";
import VoiceStage from "./VoiceStage";

// A voice strand that follows the horizon's rim (circle r=500 in a 1000 box), just above it.
function rimStrand(amp: number, waves: number, phase: number, lift: number) {
  const pts: string[] = [];
  for (let a = -0.7; a <= 0.7; a += 0.003) {
    const env = Math.min(1, (0.7 - Math.abs(a)) / 0.12) * (0.8 + 0.2 * Math.sin(a * 9 + phase));
    const r = 500 + lift + amp * env * Math.sin(a * waves + phase);
    pts.push(`${(500 + r * Math.sin(a)).toFixed(2)} ${(500 - r * Math.cos(a)).toFixed(2)}`);
  }
  return "M" + pts.join(" L");
}

export default function HomeHero() {
  return (
    <section className="relative isolate overflow-hidden bg-navy text-white">
      {/* navy to a deeper navy at the edges */}
      <div className="absolute inset-0 -z-20 bg-[radial-gradient(110%_70%_at_50%_0%,#0A2F66_0%,#00214D_42%,#001838_72%,#000F26_100%)]" />

      <div className="relative mx-auto flex max-w-[1440px] flex-col items-center px-4 pt-24 md:px-8 md:pt-28">
        <div className="relative z-10 w-full max-w-[960px]">
          {/* bloom behind the lower half of the panel: this is what the glass blurs */}
          <div
            className="pointer-events-none absolute left-1/2 top-[42%] -z-10 h-[150%] w-[130%] -translate-x-1/2 bg-[radial-gradient(closest-side,rgba(249,99,3,0.5),rgba(249,99,3,0.2)_45%,rgba(0,33,77,0)_100%)]"
            aria-hidden="true"
          />
          {/* glass hero panel, centred at the top */}
          <div data-glass-light className="glass glass-panel relative rounded-[28px] px-6 py-9 text-center md:rounded-[32px] md:px-11 md:py-12">
            <p className="label text-[10.5px] text-white/85 sm:text-xs">Enterprise AI · United Arab Emirates</p>
            <h1 className="display mt-5 text-[clamp(2.4rem,6.4vw,5.8rem)]">
              Intelligence,
              <br /> put to work.
            </h1>
            <p className="mx-auto mt-6 max-w-[52ch] text-base leading-relaxed text-white/90 md:text-lg">
              AZNEX builds AI agents and intelligent automation for repetitive operational work, with security and human
              oversight designed in.
            </p>
            <div className="mt-7 flex flex-col items-center justify-center gap-2 sm:flex-row sm:gap-8">
              <Link className="btn-primary" href="/contact">
                Discuss Your Requirements
              </Link>
              <Link className="text-link text-white" href="/solutions">
                Explore our AI solutions
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </div>

        {/* the horizon: its white-hot peak sits just under the panel, so the glass has glow to blur */}
        <div className="relative -z-10 -mt-20 h-0 w-full md:-mt-28" aria-hidden="true">
          <HeroStrands />
          <div className="horizon">
            {/* static voice strands: first paint, reduced motion and low-power devices; the canvas replaces them */}
            <svg data-static-strands viewBox="0 0 1000 1000" className="absolute inset-0 size-full overflow-visible transition-opacity duration-700">
              <defs>
                <filter id="hero-glow" x="-5%" y="-5%" width="110%" height="110%">
                  <feGaussianBlur stdDeviation="1.2" />
                </filter>
              </defs>
              <g fill="none" stroke="#F96303" strokeLinecap="round">
                <path d={rimStrand(12, 120, 0, 9)} strokeWidth="12" vectorEffect="non-scaling-stroke" filter="url(#hero-glow)" strokeOpacity="0.5" />
                <path d={rimStrand(12, 120, 0, 9)} strokeWidth="2" vectorEffect="non-scaling-stroke" />
                <path d={rimStrand(8, 120, 1.2, 8)} strokeWidth="1" vectorEffect="non-scaling-stroke" strokeOpacity="0.65" />
                <path d={rimStrand(5, 120, 2.4, 7)} stroke="#FFD9BF" strokeWidth="1" vectorEffect="non-scaling-stroke" strokeOpacity="0.55" />
              </g>
            </svg>
            <div className="horizon-body" />
          </div>
        </div>

        {/* the workflow stage emerges from the horizon */}
        <div className="relative z-10 mt-28 w-full max-w-[1240px] pb-16 md:mt-[200px] md:pb-20">
          <VoiceStage />
        </div>
      </div>
    </section>
  );
}
