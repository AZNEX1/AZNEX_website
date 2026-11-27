// Contact: PRD page 5. Two columns: the form on the left, the contact panel on the right.
import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Contact AZNEX | Register Your Interest",
  description: "Register your interest in AZNEX Healthcare AI or send AZNEX a general enquiry.",
  alternates: { canonical: "/contact" },
};

export default function Contact() {
  return (
    <main className="bg-white">
      <div className="mx-auto grid max-w-[1280px] gap-14 px-6 pb-24 pt-36 md:px-12 md:pb-32 md:pt-44 lg:grid-cols-[1.5fr_1fr] lg:gap-20">
        <section aria-labelledby="contact-heading">
          <p className="label text-xs text-slate">Contact</p>
          <h1 id="contact-heading" className="display mt-5 text-[clamp(2.2rem,4.6vw,4rem)]">
            Let’s talk about your operations.
          </h1>
          <p className="mb-10 mt-6 max-w-[54ch] text-lg leading-relaxed text-slate">
            Register your interest in AZNEX Healthcare AI, or send us a general enquiry.
          </p>
          <ContactForm />
        </section>

        <aside aria-label="Contact details" className="h-fit rounded-[24px] bg-navy p-8 text-white lg:sticky lg:top-28 lg:mt-24">
          <dl className="flex flex-col gap-6">
            <div>
              <dt className="label text-xs text-white/70">Email</dt>
              <dd className="mt-2 text-lg">
                <a href={`mailto:${site.email}`} className="underline decoration-white/40 underline-offset-4 hover:decoration-white">
                  {site.email}
                </a>
              </dd>
            </div>
            {site.phone ? (
              <div>
                <dt className="label text-xs text-white/70">Phone or WhatsApp</dt>
                <dd className="mt-2 text-lg">{site.phone}</dd>
              </div>
            ) : null}
            <div>
              <dt className="label text-xs text-white/70">Office</dt>
              <dd className="mt-2 text-lg leading-relaxed">
                {site.legalName}
                <br />
                {site.registeredAddress ? (
                  <>
                    {site.registeredAddress}
                    <br />
                  </>
                ) : null}
                {site.location}
              </dd>
            </div>
          </dl>
        </aside>
      </div>
    </main>
  );
}
