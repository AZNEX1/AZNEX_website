// Home: PRD page 1, sections in order.
import Link from "next/link";
import ContactForm from "@/components/ContactForm";
import HomeHero from "@/components/HomeHero";
import BookingFlow from "@/components/BookingFlow";
import FlowSnake from "@/components/FlowSnake";
import { Badge, Icon, Label } from "@/components/ui";
import { PRINCIPLES, SAFETY_LINE } from "@/content/site";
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

const HOW = [
  { key: "understand", label: "Understand", icon: "understand", title: "Understand", text: "We learn how the work is done today and where time goes." },
  { key: "design", label: "Design", icon: "design", title: "Design", text: "We decide what the AI handles, where people step in, and how data is protected." },
  { key: "build", label: "Build", icon: "build", title: "Build", text: "We build and test with fictional data first." },
  { key: "integrate", label: "Integrate", icon: "integrate", title: "Integrate", text: "We connect to the systems you already use, scoped for your organisation." },
  { key: "improve", label: "Improve", icon: "improve", title: "Improve", text: "We review how it performs and refine it with your team." },
];

const card = "tile group flex flex-col rounded-[20px] p-6 transition-colors duration-200 hover:border-[#2f4e80] md:p-7";

export default function Home() {
  return (
    <main>
      <HomeHero />

      {/* 2. What we build */}
      <section className="bg-ink" aria-labelledby="build-heading">
        <div className="mx-auto max-w-[1280px] px-6 py-24 md:px-12 md:py-32">
          <Label n="01">What we build</Label>
          <h2 id="build-heading" data-reveal="mask" className="heading mt-4 max-w-[20ch] text-[clamp(2rem,4.2vw,3.5rem)]">
            Enterprise AI that works between your people and your systems.
          </h2>
          <ul className="mt-14 grid gap-4 md:grid-cols-3">
            {BUILD.map((b) => (
              <li key={b.title}>
                <Link href="/solutions" className={`${card} h-full`}>
                  <Icon name={b.icon} className="size-9 text-orange" />
                  <h3 className="mt-10 text-xl font-semibold">{b.title}</h3>
                  <p className="mt-2 leading-relaxed text-fog">{b.text}</p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 3. AI solution areas */}
      <section className="border-t border-edge bg-deep" aria-labelledby="areas-heading">
        <div className="mx-auto max-w-[1280px] px-6 py-24 md:px-12 md:py-32">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <Label n="02">AI solution areas</Label>
              <h2 id="areas-heading" data-reveal="mask" className="heading mt-4 max-w-[18ch] text-[clamp(2rem,4.2vw,3.5rem)]">
                Where AZNEX is building.
              </h2>
            </div>
            <Link href="/solutions" className="text-link w-fit text-white">
              View AI solutions <span aria-hidden="true">→</span>
            </Link>
          </div>
          <ul className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {AREAS.map((a) => (
              <li key={a.title} data-feature>
                <Link href="/solutions" className={`${card} h-full`}>
                  <span className="flex items-start justify-between gap-4">
                    <Icon name={a.icon} className="size-9 text-orange" />
                    <Badge />
                  </span>
                  <h3 className="mt-10 text-xl font-semibold">{a.title}</h3>
                  <p className="mt-2 leading-relaxed text-fog">{a.text}</p>
                </Link>
              </li>
            ))}
            <li data-feature>
              <Link href="/solutions#healthcare-ai" className={`${card} h-full !border-orange/50`}>
                <span className="flex items-start justify-between gap-4">
                  <Icon name="industry" className="size-9 text-orange" />
                  <Badge>Healthcare first</Badge>
                </span>
                <h3 className="mt-10 text-xl font-semibold">Industry-specific AI products</h3>
                <p className="mt-2 leading-relaxed text-fog">Our first is AZNEX Healthcare AI.</p>
              </Link>
            </li>
          </ul>
        </div>
      </section>

      {/* 4. First product (navy) */}
      <section className="relative isolate overflow-hidden bg-ink" aria-labelledby="product-heading">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(70%_60%_at_80%_40%,rgba(249,99,3,0.18),transparent_70%),radial-gradient(90%_80%_at_0%_100%,#0A2F66,transparent_70%)]" aria-hidden="true" />
        <div className="mx-auto grid max-w-[1280px] gap-16 px-6 py-24 md:px-12 md:py-32">
          <div data-feature>
            <div className="flex flex-wrap items-center gap-3">
              <Label n="03">
                First product
              </Label>
              <Badge />
            </div>
            <h2 id="product-heading" data-reveal="mask" className="heading mt-5 text-[clamp(2rem,3.4vw,3rem)]">
              AZNEX Healthcare AI: AI Reception Automation for Medical Clinics
            </h2>
            <p className="mt-6 max-w-[56ch] text-lg leading-relaxed text-fog">
              A multilingual AI receptionist being developed for medical clinics, designed to answer calls and WhatsApp messages, manage
              appointments and enquiries, and hand over to staff when a person is needed.
            </p>
            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {PRODUCT_POINTS.map((p) => (
                <li key={p} className="flex items-center gap-3 border-t border-edge pt-3 text-white">
                  <span className="size-1.5 shrink-0 rounded-full bg-orange" aria-hidden="true" />
                  {p}
                </li>
              ))}
            </ul>
            <p className="mt-8 max-w-[60ch] border-l-2 border-orange pl-4 text-sm leading-relaxed text-fog">{SAFETY_LINE}</p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-6">
              <Link href="/solutions#healthcare-ai" className="btn-primary">
                Discover Healthcare AI
              </Link>
              <Link href="/contact?type=interest" className="btn-ghost">
                Register Your Interest
              </Link>
            </div>
          </div>
          <BookingFlow />
        </div>
      </section>

      {/* 5. How we work: a snake of squares, pinned and scrubbed by scroll */}
      <section className="pin-track border-t border-edge bg-deep" aria-labelledby="how-heading">
        <div className="pin-stage">
          <div className="mx-auto w-full max-w-[1280px] px-6 py-24 md:px-12">
            <Label n="04">How we work</Label>
            <h2 id="how-heading" data-reveal="mask" className="heading mt-4 max-w-[16ch] text-[clamp(2rem,4.2vw,3.5rem)]">
              Five steps, from your work to working AI.
            </h2>
            <div className="mt-12">
              <FlowSnake steps={HOW} cols={[1, 3, 3]} mode="scroll" square={false} showText label="How we work, step by step" />
            </div>
          </div>
        </div>
      </section>

      {/* 6. Technology and security */}
      <section className="bg-ink" aria-labelledby="security-heading">
        <div className="mx-auto max-w-[1280px] px-6 py-24 md:px-12 md:py-32">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <Label n="05">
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
          <ul className="mt-14 grid gap-px overflow-hidden rounded-[20px] border border-edge bg-edge sm:grid-cols-2 lg:grid-cols-3">
            {PRINCIPLES.slice(0, 6).map((p) => (
              <li key={p.id} className="bg-tile">
                {/* a plain link: a full load sets :target, which highlights the tile on arrival */}
                <a
                  href={`/technology-security#${p.id}`}
                  className="group flex h-full flex-col p-7 outline-offset-[-3px] transition-colors duration-200 hover:bg-navy focus-visible:bg-navy"
                >
                  <Icon name={p.icon} className="size-9 text-orange" />
                  <h3 className="mt-8 text-lg font-semibold">{"homeTitle" in p ? p.homeTitle : p.title}</h3>
                  <p className="mt-2 leading-relaxed text-fog">{p.text}</p>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 7. Vision */}
      <section className="relative overflow-hidden border-t border-edge bg-deep" aria-labelledby="vision-heading">
        <div className="mx-auto max-w-[1280px] px-6 py-24 md:px-12 md:py-36">
          <Label n="06">Vision</Label>
          <h2 id="vision-heading" data-reveal="mask" className="heading mt-4 max-w-[18ch] text-[clamp(2.2rem,5.4vw,4.5rem)]">
            Starting focused. Building for many industries.
          </h2>
          <p className="mt-8 max-w-[60ch] text-lg leading-relaxed text-fog">
            Healthcare is where we begin. The same building blocks apply to operational work in many sectors, such as real estate, retail,
            logistics, finance, education and hospitality.
          </p>
        </div>
      </section>

      {/* 8. Contact: the short form, saved as a general enquiry */}
      <section className="border-t border-edge bg-ink" aria-labelledby="contact-heading">
        <div className="mx-auto grid max-w-[1280px] gap-12 px-6 py-24 md:px-12 md:py-32 lg:grid-cols-[1fr_1.3fr]">
          <div>
            <Label n="07">Contact</Label>
            <h2 id="contact-heading" data-reveal="mask" className="heading mt-4 max-w-[14ch] text-[clamp(2rem,4.2vw,3.5rem)]">
              Let’s talk about your operations.
            </h2>
          </div>
          <div className="tile rounded-[24px] p-6 md:p-10">
            <ContactForm variant="home" />
          </div>
        </div>
      </section>
    </main>
  );
}
