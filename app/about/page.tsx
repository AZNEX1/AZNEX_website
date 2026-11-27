// About AZNEX: PRD page 2. No leadership section until the founders ask for one. Unconfirmed rows stay hidden.
import type { Metadata } from "next";
import Link from "next/link";
import { Label } from "@/components/ui";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "About AZNEX | Enterprise AI Company, Ajman, UAE",
  description: "AZNEX is a UAE-based enterprise AI company, building AI for the hidden workload of calls, appointments, reminders and data, with clear handover to people.",
  alternates: { canonical: "/about" },
};

const STORY = [
  {
    n: "01",
    label: "Why we exist",
    text: "Organisations carry a hidden workload of calls, appointments, reminders and data passing between systems. AZNEX builds AI for this work, with clear handover to people.",
  },
  {
    n: "02",
    label: "Where we begin",
    text: "AZNEX is an early-stage company building deliberately. The first product is in development for medical clinics. Healthcare is demanding, so it is the right foundation.",
  },
  { n: "03", label: "Where we are going", text: "A connected family of enterprise AI products, expanded one product at a time, only when each is ready." },
];

const VALUES = ["Practical first", "Responsible by design", "Security as a foundation", "Clarity", "Long-term partnership"];

const wrap = "mx-auto max-w-[1280px] px-6 md:px-12";

export default function About() {
  const company = [
    ["Legal name", site.legalName],
    ["Jurisdiction", "Ajman Free Zone, UAE"],
    ["Licence number", site.licenceNumber],
    ["Registered office", site.registeredAddress],
  ].filter((row): row is [string, string] => !!row[1]);

  return (
    <main>
      {/* 1. Hero */}
      <section className="bg-white pb-20 pt-36 md:pb-28 md:pt-48">
        <div className={wrap}>
          <p className="label text-xs text-slate">About AZNEX</p>
          <h1 className="display mt-5 max-w-[15ch] text-[clamp(2.4rem,5.6vw,5rem)]">Practical AI for the way organisations really work.</h1>
          <p className="mt-7 max-w-[58ch] text-lg leading-relaxed text-slate">
            AZNEX is a UAE-based enterprise AI company. We build AI agents and intelligent automation for repetitive operational work, with
            security and human oversight designed in.
          </p>
        </div>
      </section>

      {/* 2–4. Why we exist, where we begin, where we are going */}
      <section className="border-t border-line bg-white">
        <div className={`${wrap} grid gap-px py-6 md:grid-cols-3`}>
          {STORY.map((s) => (
            <div key={s.n} className="border-b border-line py-10 last:border-b-0 md:border-b-0 md:border-r md:px-8 md:first:pl-0 md:last:border-r-0">
              <Label n={s.n}>{s.label}</Label>
              <p className="mt-5 text-lg leading-relaxed">{s.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 5. Vision and 6. Mission */}
      <section className="bg-navy text-white">
        <div className={`${wrap} grid gap-16 py-24 md:grid-cols-2 md:py-32`}>
          <div>
            <Label n="04" dark>
              Vision
            </Label>
            <h2 data-reveal="mask" className="heading mt-5 text-[clamp(1.8rem,3.2vw,2.75rem)]">
              To make intelligent automation a dependable part of how organisations everywhere operate.
            </h2>
          </div>
          <div>
            <Label n="05" dark>
              Mission
            </Label>
            <p className="mt-5 text-xl leading-relaxed text-white/90">
              To design and build secure, practical AI products that take on repetitive operational work, integrate with existing systems,
              and keep people in control of the decisions that matter.
            </p>
          </div>
        </div>
      </section>

      {/* 7. Values */}
      <section className="bg-white" aria-labelledby="values-heading">
        <div className={`${wrap} py-24 md:py-32`}>
          <Label n="06">Values</Label>
          <h2 id="values-heading" data-reveal="mask" className="heading mt-4 text-[clamp(2rem,4.2vw,3.5rem)]">
            What we hold to.
          </h2>
          <ol className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {VALUES.map((v, i) => (
              <li key={v} className="flex min-h-40 flex-col justify-between rounded-[20px] border border-line p-6 transition-colors duration-200 hover:border-navy">
                <span className="label text-xs text-orange">0{i + 1}</span>
                <span className="text-xl font-semibold leading-snug">{v}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 8. Company information */}
      <section className="border-t border-line bg-mist" aria-labelledby="company-heading">
        <div className={`${wrap} grid gap-10 py-24 md:grid-cols-[1fr_1.4fr] md:py-28`}>
          <div>
            <Label n="07">Company</Label>
            <h2 id="company-heading" className="heading mt-4 text-[clamp(1.8rem,3vw,2.5rem)]">
              Company information
            </h2>
          </div>
          <dl className="divide-y divide-line border-y border-line">
            {company.map(([k, v]) => (
              <div key={k} className="grid gap-1 py-4 sm:grid-cols-[200px_1fr]">
                <dt className="text-slate">{k}</dt>
                <dd className="font-medium">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* 10. Closing call to action */}
      <section className="bg-white">
        <div className={`${wrap} flex flex-col gap-8 py-24 md:flex-row md:items-end md:justify-between md:py-28`}>
          <h2 data-reveal="mask" className="heading text-[clamp(2rem,4.2vw,3.5rem)]">
            Interested in working with us?
          </h2>
          <Link href="/contact?type=enquiry" className="btn-primary w-fit">
            Discuss Your Requirements
          </Link>
        </div>
      </section>
    </main>
  );
}
