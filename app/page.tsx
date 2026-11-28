// Home: PRD page 1, sections in order.
import Link from "next/link";
import ChatMock from "@/components/ChatMock";
import ContactForm from "@/components/ContactForm";
import HomeHero from "@/components/HomeHero";
import HowWeWork from "@/components/HowWeWork";
import { Badge, Icon, Label } from "@/components/ui";
import { SAFETY_LINE } from "@/components/VoiceStage";
import { PRINCIPLES } from "@/content/site";
import { meta } from "@/lib/meta";

export const metadata = meta(
  "AZNEX | Enterprise AI Agents & Workflow Automation | UAE",
  "AZNEX builds AI agents and intelligent automation for repetitive operational work, with security and human oversight designed in.",
  "/",
);

const BUILD = [
  { icon: "agent", title: "AI agents", text: "Agents that hold conversations by phone and message, and hand over to a person when needed." },
  { icon: "automation", title: "Intelligent automation", text: "Automation that carries out multi-step tasks, with approval points where people decide." },
  { icon: "connected", title: "Connected systems", text: "Integrations that connect to the software you already use, scoped for each organisation." },
];

const AREAS = [
  { icon: "voice", title: "Voice AI agents", text: "Multilingual phone conversations that answer questions, schedule appointments and hand over to a person." },
  { icon: "message", title: "Conversational messaging (WhatsApp and web)", text: "WhatsApp Business and web chat." },
  { icon: "reminder", title: "Customer communication automation", text: "Confirmations, reminders and follow-ups." },
  { icon: "workflow", title: "Workflow automation and CRM integration", text: "Multi-step tasks with approval points. Each integration confirmed project by project." },
];

const PRODUCT_POINTS = ["Phone and WhatsApp", "English, Arabic, Hindi and Malayalam", "Appointments, reminders and enquiries", "Human handover by design"];

const card = "group flex flex-col rounded-[20px] border p-6 transition-colors duration-200 md:p-7";

export default function Home() {
  return (
    <main>
      <HomeHero />

      {/* 2. What we build */}
      <section className="cv-auto border-t border-white/10 bg-navy-deep text-white" aria-labelledby="build-heading">
        <div className="mx-auto max-w-[1280px] px-6 py-24 md:px-12 md:py-32">
          <Label n="01" dark>
            What we build
          </Label>
          <h2 id="build-heading" data-reveal="mask" className="heading mt-4 max-w-[20ch] text-[clamp(2rem,4.2vw,3.5rem)]">
            Enterprise AI that works between your people and your systems.
          </h2>
          <ul className="mt-14 grid gap-4 md:grid-cols-3">
            {BUILD.map((b) => (
              <li key={b.title}>
                <Link href="/solutions" className={`${card} h-full border-white/12 bg-white/[0.04] hover:border-white/50 focus-visible:border-white/50`}>
                  <Icon name={b.icon} className="size-9 text-orange" />
                  <h3 className="mt-10 text-xl font-semibold">{b.title}</h3>
                  <p className="mt-2 leading-relaxed text-white/80">{b.text}</p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 3. AI solution areas */}
      <section className="cv-auto border-t border-line bg-mist" aria-labelledby="areas-heading">
        <div className="mx-auto max-w-[1280px] px-6 py-24 md:px-12 md:py-32">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <Label n="02">AI solution areas</Label>
              <h2 id="areas-heading" data-reveal="mask" className="heading mt-4 max-w-[18ch] text-[clamp(2rem,4.2vw,3.5rem)]">
                Where AZNEX is building.
              </h2>
            </div>
            <Link href="/solutions" className="text-link w-fit text-navy decoration-navy/30 hover:decoration-navy">
              View AI solutions <span aria-hidden="true">→</span>
            </Link>
          </div>
          <ul className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {AREAS.map((a) => (
              <li key={a.title} data-feature>
                <Link href="/solutions" className={`${card} h-full border-line bg-white hover:border-navy focus-visible:border-navy`}>
                  <span className="flex items-start justify-between gap-4">
                    <Icon name={a.icon} className="size-9 text-navy" />
                    <Badge />
                  </span>
                  <h3 className="mt-10 text-xl font-semibold">{a.title}</h3>
                  <p className="mt-2 leading-relaxed text-slate">{a.text}</p>
                </Link>
              </li>
            ))}
            <li data-feature>
              <Link href="/solutions#healthcare-ai" className={`${card} h-full border-navy/20 bg-navy text-white hover:border-white focus-visible:border-white`}>
                <span className="flex items-start justify-between gap-4">
                  <Icon name="industry" className="size-9 text-orange" />
                  <Badge dark>Healthcare first</Badge>
                </span>
                <h3 className="mt-10 text-xl font-semibold">Industry-specific AI products</h3>
                <p className="mt-2 leading-relaxed text-white/85">Our first is AZNEX Healthcare AI.</p>
              </Link>
            </li>
          </ul>
        </div>
      </section>

      {/* 4. First product (navy) */}
      <section className="cv-auto relative isolate overflow-hidden bg-navy text-white" aria-labelledby="product-heading">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(70%_60%_at_80%_40%,rgba(249,99,3,0.18),transparent_70%),radial-gradient(90%_80%_at_0%_100%,#0A2F66,transparent_70%)]" aria-hidden="true" />
        <div className="mx-auto grid max-w-[1280px] items-center gap-16 px-6 py-24 md:px-12 md:py-32 lg:grid-cols-[1.1fr_1fr]">
          <div data-feature>
            <div className="flex flex-wrap items-center gap-3">
              <Label n="03" dark>
                First product
              </Label>
              <Badge dark />
            </div>
            <h2 id="product-heading" data-reveal="mask" className="heading mt-5 text-[clamp(2rem,3.4vw,3rem)]">
              AZNEX Healthcare AI: AI Reception Automation for Medical Clinics
            </h2>
            <p className="mt-6 max-w-[56ch] text-lg leading-relaxed text-white/85">
              A multilingual AI receptionist being developed for medical clinics, designed to answer calls and WhatsApp messages, manage
              appointments and enquiries, and hand over to staff when a person is needed.
            </p>
            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {PRODUCT_POINTS.map((p) => (
                <li key={p} className="flex items-center gap-3 border-t border-white/15 pt-3 text-white/90">
                  <span className="size-1.5 shrink-0 rounded-full bg-orange" aria-hidden="true" />
                  {p}
                </li>
              ))}
            </ul>
            <p className="mt-8 max-w-[60ch] border-l-2 border-orange pl-4 text-sm leading-relaxed text-white/80">{SAFETY_LINE}</p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-6">
              <Link href="/solutions#healthcare-ai" className="btn-primary">
                Discover Healthcare AI
              </Link>
              <Link href="/contact?type=interest" className="btn-ghost-dark">
                Register Your Interest
              </Link>
            </div>
          </div>
          <div className="flex justify-center lg:justify-end">
            <ChatMock />
          </div>
        </div>
      </section>

      {/* 5. How we work */}
      <HowWeWork />

      {/* 6. Technology and security */}
      <section className="cv-auto bg-navy-deep text-white" aria-labelledby="security-heading">
        <div className="mx-auto max-w-[1280px] px-6 py-24 md:px-12 md:py-32">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <Label n="05" dark>
                Technology and security
              </Label>
              <h2 id="security-heading" data-reveal="mask" className="heading mt-4 max-w-[16ch] text-[clamp(2rem,4.2vw,3.5rem)]">
                Trust is designed in, not added on.
              </h2>
            </div>
            <Link href="/technology-security" className="text-link w-fit text-white">
              Technology &amp; Security <span aria-hidden="true">→</span>
            </Link>
          </div>
          <ul className="mt-14 grid gap-px overflow-hidden rounded-[20px] border border-white/12 bg-white/12 sm:grid-cols-2 lg:grid-cols-3">
            {PRINCIPLES.slice(0, 6).map((p) => (
              <li key={p.id} className="bg-navy-deep">
                {/* a plain link: a full load sets :target, which highlights the tile on arrival */}
                <a
                  href={`/technology-security#${p.id}`}
                  className="group flex h-full flex-col p-7 outline-offset-[-3px] transition-colors duration-200 hover:bg-navy focus-visible:bg-navy"
                >
                  <Icon name={p.icon} className="size-9 text-orange" />
                  <h3 className="mt-6 text-lg font-semibold">{"homeTitle" in p ? p.homeTitle : p.title}</h3>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 7. Vision */}
      <section className="cv-auto relative isolate overflow-hidden border-t border-white/10 bg-navy text-white" aria-labelledby="vision-heading">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(60%_80%_at_100%_100%,rgba(249,99,3,0.22),transparent_70%),radial-gradient(70%_70%_at_0%_0%,#0A2F66,transparent_70%)]" aria-hidden="true" />
        <div className="mx-auto max-w-[1280px] px-6 py-24 md:px-12 md:py-36">
          <Label n="06" dark>
            Vision
          </Label>
          <h2 id="vision-heading" data-reveal="mask" className="heading mt-4 max-w-[18ch] text-[clamp(2.2rem,5.4vw,4.5rem)]">
            Starting focused. Building for many industries.
          </h2>
          <p className="mt-8 max-w-[60ch] text-lg leading-relaxed text-white/80">
            Healthcare is where we begin. The same building blocks apply to operational work in many sectors, such as real estate, retail,
            logistics, finance, education and hospitality.
          </p>
        </div>
      </section>

      {/* 8. Contact: the short form, saved as a general enquiry */}
      <section className="cv-auto border-t border-line bg-mist" aria-labelledby="contact-heading">
        <div className="mx-auto grid max-w-[1280px] gap-12 px-6 py-24 md:px-12 md:py-32 lg:grid-cols-[1fr_1.3fr]">
          <div>
            <Label n="07">Contact</Label>
            <h2 id="contact-heading" data-reveal="mask" className="heading mt-4 max-w-[14ch] text-[clamp(2rem,4.2vw,3.5rem)]">
              Let’s talk about your operations.
            </h2>
          </div>
          <div className="rounded-[24px] border border-line bg-white p-6 md:p-10">
            <ContactForm variant="home" />
          </div>
        </div>
      </section>
    </main>
  );
}
