// AI Solutions and Healthcare AI: PRD page 3, sections in order.
import type { Metadata } from "next";
import Link from "next/link";
import ChatMock from "@/components/ChatMock";
import { Badge, Icon, Label } from "@/components/ui";
import VoiceStage, { HANDOVER_LINE, SAFETY_LINE } from "@/components/VoiceStage";

export const metadata: Metadata = {
  title: "AI Solutions & AI Reception Automation for Clinics | AZNEX",
  description:
    "AI agents, conversational messaging and workflow automation from AZNEX, and AZNEX Healthcare AI: AI reception automation for medical clinics, in development.",
  alternates: { canonical: "/solutions" },
};

const CAPABILITIES = [
  { icon: "voice", title: "Voice AI agents", text: "Multilingual phone conversations that answer questions, schedule appointments and hand over to a person." },
  { icon: "message", title: "Conversational messaging", text: "WhatsApp Business and web chat." },
  { icon: "reminder", title: "Customer communication automation", text: "Confirmations, reminders and follow-ups." },
  { icon: "workflow", title: "Workflow automation", text: "Multi-step tasks with approval points." },
  { icon: "connected", title: "CRM and system integration", text: "Each integration confirmed project by project." },
];

const INTENDED = [
  "24/7 phone reception",
  "WhatsApp Business",
  "Four languages (English, Arabic, Hindi, Malayalam)",
  "Appointment management",
  "Patient enquiries",
  "Insurance acceptance information (from the clinic’s own list; does not confirm individual coverage)",
  "Reminders and confirmations",
  "No-show and walk-in support",
  "System integration (confirmed per clinic)",
  "Human handover",
  "Safety escalation",
];

const BOOKING = [
  "The patient calls or messages on WhatsApp.",
  "The AI understands the request in the patient’s language.",
  "It checks practitioner availability.",
  "It confirms the appointment and sends a confirmation.",
  "It sends a reminder.",
];

const wrap = "mx-auto max-w-[1280px] px-6 md:px-12";
const h2 = "heading mt-4 text-[clamp(2rem,4.2vw,3.5rem)]";

export default function Solutions() {
  return (
    <main>
      {/* 1. Hero */}
      <section className="relative isolate overflow-hidden bg-navy pb-20 pt-36 text-white md:pb-28 md:pt-44">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(80%_70%_at_50%_0%,#0A2F66,#00214D_55%,#001838)]" aria-hidden="true" />
        <div className={wrap}>
          <p className="label text-xs text-white/75">AI Solutions</p>
          <h1 className="display mt-5 max-w-[16ch] text-[clamp(2.4rem,5.6vw,5rem)]">AI that takes on the work between people and systems.</h1>
          <p className="mt-7 max-w-[58ch] text-lg leading-relaxed text-white/85">
            AI agents that communicate, automation that carries out multi-step tasks, and integrations that connect to existing software.
          </p>
        </div>
      </section>

      {/* 2. Capability cards */}
      <section className="bg-white" aria-labelledby="capabilities-heading">
        <div className={`${wrap} py-24 md:py-32`}>
          <Label n="01">Capabilities</Label>
          <h2 id="capabilities-heading" data-reveal="mask" className={`${h2} max-w-[18ch]`}>
            What AZNEX is building.
          </h2>
          <ul className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {CAPABILITIES.map((c) => (
              <li key={c.title} data-feature className="group flex flex-col rounded-[20px] border border-line bg-white p-7 transition-colors duration-200 hover:border-navy">
                <span className="flex items-start justify-between gap-4">
                  <Icon name={c.icon} className="size-9 text-navy" />
                  <Badge />
                </span>
                <h3 className="mt-10 text-xl font-semibold">{c.title}</h3>
                <p className="mt-2 leading-relaxed text-slate">{c.text}</p>
              </li>
            ))}
            <li data-feature>
              <a href="#healthcare-ai" className="group flex h-full flex-col rounded-[20px] border border-navy bg-navy p-7 text-white transition-colors duration-200 hover:border-white">
                <span className="flex items-start justify-between gap-4">
                  <Icon name="industry" className="size-9 text-orange" />
                  <Badge dark>Healthcare first</Badge>
                </span>
                <h3 className="mt-10 text-xl font-semibold">Industry-specific AI products</h3>
                <p className="mt-2 leading-relaxed text-white/85">Our first is AZNEX Healthcare AI.</p>
              </a>
            </li>
          </ul>
        </div>
      </section>

      {/* 3. Healthcare AI: product section */}
      <section id="healthcare-ai" className="scroll-mt-24 border-t border-line bg-mist" aria-labelledby="healthcare-heading">
        <div className={`${wrap} grid gap-14 py-24 md:py-32 lg:grid-cols-[1.2fr_1fr]`} data-feature>
          <div>
            <p className="label flex flex-wrap items-center gap-3 text-xs text-slate">
              AZNEX Healthcare AI <span aria-hidden="true">·</span> <Badge />
            </p>
            <h2 id="healthcare-heading" data-reveal="mask" className={`${h2} max-w-[18ch]`}>
              AI Reception Automation for Medical Clinics
            </h2>
            <p className="mt-7 max-w-[58ch] text-lg leading-relaxed text-slate">
              A multilingual AI receptionist being developed for medical clinics, designed to answer calls and WhatsApp messages, manage
              appointments and enquiries, and hand over to staff when a person is needed.
            </p>
            <p className="mt-6 max-w-[60ch] border-l-2 border-orange pl-4 leading-relaxed text-navy">{SAFETY_LINE}</p>
          </div>
          <div className="self-end rounded-[20px] border border-line bg-white p-7">
            <p className="label text-xs text-slate">The challenge</p>
            <p className="mt-3 text-lg leading-relaxed">
              Reception teams face constant calls and messages in several languages. Calls go unanswered at peak times and after hours, and
              no-shows leave gaps.
            </p>
          </div>
        </div>
      </section>

      {/* 4. Intended capabilities, with the required note above them */}
      <section className="bg-white" aria-labelledby="intended-heading">
        <div className={`${wrap} py-24 md:py-32`}>
          <Label n="02">Intended capabilities</Label>
          <h2 id="intended-heading" data-reveal="mask" className={`${h2} max-w-[20ch]`}>
            What the AI receptionist is designed to do.
          </h2>
          <p className="mt-8 max-w-[64ch] rounded-2xl border border-orange/40 bg-orange/[0.06] px-5 py-4 leading-relaxed text-navy">
            These capabilities are in development. Final functionality will depend on each clinic’s systems, workflows and regulatory
            requirements.
          </p>
          <ul className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {INTENDED.map((c) => (
              <li key={c} data-feature className="flex flex-col justify-between gap-4 rounded-[16px] border border-line p-5">
                <span className="font-medium leading-snug">{c}</span>
                <Badge />
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 5. Safety and responsibility */}
      <section className="border-t border-line bg-mist" aria-labelledby="safety-heading">
        <div className={`${wrap} grid gap-10 py-24 md:grid-cols-[1fr_1.1fr] md:py-32`}>
          <div>
            <Label n="03">Safety and responsibility</Label>
            <h2 id="safety-heading" data-reveal="mask" className={`${h2} max-w-[16ch]`}>
              Designed to support staff, never to replace clinical judgement.
            </h2>
          </div>
          <p className="self-end text-lg leading-relaxed text-slate">
            It is an administrative and communication assistant. It does not diagnose, give medical advice, or decide if something is an
            emergency. It follows the clinic’s approved escalation protocols and a person always stays in control.
          </p>
        </div>
      </section>

      {/* 6. How a booking works: the hero scene, pinned and scrubbed by scroll */}
      <section className="bg-navy text-white" aria-labelledby="booking-heading">
        <div className="pin-track pin-long">
          <div className="pin-stage">
            <div className={`${wrap} w-full py-10`}>
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                  <Label n="04" dark>
                    How a booking works
                  </Label>
                  <h2 id="booking-heading" className="heading mt-3 text-[clamp(1.8rem,3vw,2.6rem)]">
                    One call, from hello to booked.
                  </h2>
                </div>
                <p className="label hidden text-xs text-white/70 md:block">Scroll to follow the call</p>
              </div>
              <div className="mt-6">
                <VoiceStage mode="scroll" />
              </div>
            </div>
          </div>
        </div>
        <div className={`${wrap} grid items-start gap-14 pb-24 pt-10 md:pb-32 lg:grid-cols-[1.2fr_1fr]`}>
          <div>
            <p className="label text-xs text-white/70">Illustrative steps</p>
            <div className="mt-5 grid gap-6 md:grid-cols-[1fr_200px]">
              <ol className="flex flex-col">
                {BOOKING.map((b, i) => (
                  <li key={b} className="flex gap-4 border-t border-white/15 py-4 text-lg">
                    <span className="label pt-1 text-xs text-orange">0{i + 1}</span>
                    {b}
                  </li>
                ))}
              </ol>
              {/* the handover note runs beside every step */}
              <p className="border-l-2 border-orange pl-4 leading-relaxed text-white/85 md:my-4">{HANDOVER_LINE}</p>
            </div>
          </div>
          <div className="flex justify-center lg:justify-end">
            <ChatMock />
          </div>
        </div>
      </section>

      {/* 7–9. Who it is for, beyond healthcare, looking ahead */}
      <section className="bg-white" aria-labelledby="for-heading">
        <div className={`${wrap} grid gap-14 py-24 md:grid-cols-2 md:py-32`}>
          <div>
            <Label n="05">Who it is for</Label>
            <h2 id="for-heading" data-reveal="mask" className={h2}>
              Built for medical clinics.
            </h2>
          </div>
          <div className="flex flex-col gap-8 self-end text-lg leading-relaxed text-slate">
            <p>
              <span className="font-medium text-navy">Beyond healthcare. </span>
              The same building blocks are common to many sectors, and AZNEX may adapt them over time.
            </p>
            <p>
              <span className="font-medium text-navy">Looking ahead. </span>
              Further healthcare AI capabilities and integrations are planned as the platform develops.
            </p>
          </div>
        </div>
      </section>

      {/* 10. Call to action */}
      <section className="border-t border-line bg-mist">
        <div className={`${wrap} flex flex-col gap-8 py-24 md:flex-row md:items-end md:justify-between md:py-28`}>
          <h2 data-reveal="mask" className="heading max-w-[18ch] text-[clamp(2rem,4.2vw,3.5rem)]">
            Interested in AI reception for your clinic?
          </h2>
          <Link href="/contact?type=interest" className="btn-primary w-fit">
            Register Your Interest
          </Link>
        </div>
      </section>
    </main>
  );
}
