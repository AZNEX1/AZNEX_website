// 404 (PRD section 8): a short message with links to Home and Contact. The strand runs flat, pulses once, then rests.
import Link from "next/link";

export const metadata = { title: "Page not found | AZNEX", robots: { index: false } };

export default function NotFound() {
  return (
    <main className="relative isolate flex min-h-[80vh] items-center overflow-hidden bg-navy text-white">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(80%_70%_at_50%_0%,#0A2F66,#00214D_55%,#001838)]" aria-hidden="true" />
      <div className="mx-auto w-full max-w-[1280px] px-6 pb-20 pt-36 md:px-12">
        <svg viewBox="0 0 1000 120" className="flatline h-20 w-full max-w-[760px] overflow-visible md:h-28" fill="none" aria-hidden="true">
          <path
            pathLength={1}
            d="M0 60H430l18-4 14 10 16-46 20 92 16-60 12 14 14-6H1000"
            stroke="#F96303"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        <p className="label mt-10 text-xs text-white/70">Error 404</p>
        <h1 className="display mt-4 text-[clamp(2.4rem,5.6vw,4.5rem)]">This page could not be found.</h1>
        <p className="mt-5 max-w-[48ch] text-lg leading-relaxed text-white/85">The link may be old, or the address may have a typo.</p>
        <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-6">
          <Link href="/" className="btn-primary w-fit">
            Back to Home
          </Link>
          <Link href="/contact" className="text-link w-fit text-white">
            Contact us <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </main>
  );
}
