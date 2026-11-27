// Technology & Security: PRD page 4. Principles only; no certifications or claims of conformity.
import type { Metadata } from "next";
import { Icon, Label } from "@/components/ui";
import { PRINCIPLES } from "@/content/site";

export const metadata: Metadata = {
  title: "Technology & Security Principles | AZNEX",
  description:
    "The principles AZNEX products are being designed around: human oversight, access control, encryption, audit trails, data residency, privacy by design and responsible AI.",
  alternates: { canonical: "/technology-security" },
};

const wrap = "mx-auto max-w-[1280px] px-6 md:px-12";

export default function TechnologySecurity() {
  return (
    <main>
      {/* 1. Hero and 2. principle tiles, on navy */}
      <section className="relative isolate overflow-hidden bg-navy-deep text-white">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(80%_60%_at_50%_0%,#0A2F66,#00214D_50%,#001838)]" aria-hidden="true" />
        <div className={`${wrap} pb-16 pt-36 md:pb-20 md:pt-44`}>
          <p className="label text-xs text-white/75">Technology &amp; Security</p>
          <h1 className="display mt-5 max-w-[14ch] text-[clamp(2.4rem,5.6vw,5rem)]">Trust is designed in, not added on.</h1>
          <p className="mt-7 max-w-[60ch] text-lg leading-relaxed text-white/85">
            These are the principles our products are being designed around. Specific security and compliance information will be
            published as products mature.
          </p>
        </div>
        <div className={`${wrap} pb-24 md:pb-32`}>
          <h2 className="sr-only">Principles</h2>
          <ul className="grid gap-px overflow-hidden rounded-[20px] border border-white/12 bg-white/12 sm:grid-cols-2 lg:grid-cols-3">
            {PRINCIPLES.map((p, i) => (
              <li
                key={p.id}
                id={p.id}
                className={`group scroll-mt-28 bg-navy-deep p-7 transition-colors duration-200 target:bg-navy target:shadow-[inset_0_0_0_1px_#fff] hover:bg-navy md:p-8 ${
                  i === PRINCIPLES.length - 1 ? "lg:col-span-3 lg:grid lg:grid-cols-[auto_1fr] lg:items-start lg:gap-8" : ""
                }`}
              >
                <Icon name={p.icon} className="size-9 text-orange" />
                <div>
                  <h3 className={`${i === PRINCIPLES.length - 1 ? "mt-8 lg:mt-0" : "mt-8"} text-lg font-semibold`}>{p.title}</h3>
                  <p className="mt-2 max-w-[60ch] leading-relaxed text-white/80">{p.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 3. Integration and 4. Regulation */}
      <section className="bg-white">
        <div className={`${wrap} grid gap-16 py-24 md:grid-cols-2 md:py-32`}>
          <div>
            <Label n="01">Integration</Label>
            <h2 data-reveal="mask" className="heading mt-4 max-w-[16ch] text-[clamp(2rem,3.6vw,3rem)]">
              Works with the systems you already use.
            </h2>
            <p className="mt-6 max-w-[52ch] text-lg leading-relaxed text-slate">
              Products connect to CRM, scheduling and communication platforms. Integrations are scoped for each organisation, and
              compatibility is never assumed.
            </p>
          </div>
          <div>
            <Label n="02">Regulation</Label>
            <h2 data-reveal="mask" className="heading mt-4 max-w-[16ch] text-[clamp(2rem,3.6vw,3rem)]">
              Compliance is a shared, evolving responsibility.
            </h2>
            <p className="mt-6 max-w-[52ch] text-lg leading-relaxed text-slate">
              Requirements differ by sector, emirate and country. For regulated settings, applicable requirements are assessed before any
              real data is processed.
            </p>
          </div>
        </div>
      </section>

    </main>
  );
}
