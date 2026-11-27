// Terms of Use draft. To be replaced by the legal adviser's text.
import Link from "next/link";
import { Assumption, LegalPage, legalRobots } from "@/components/LegalPage";
import { site } from "@/content/site";
import { meta } from "@/lib/meta";

export const metadata = meta("Terms of Use | AZNEX", "The terms that apply when you use the AZNEX website.", "/terms", { robots: legalRobots });

export default function Terms() {
  return (
    <LegalPage title="Terms of Use" updated="27 November 2026">
      <p>
        These terms apply to your use of this website, run by {site.legalName}, registered in {site.location}. By using the website you
        accept them.
      </p>

      <h2>About the information on this website</h2>
      <p>
        The website describes AZNEX and products that are in development. It is for general information only. It is not an offer, and
        descriptions of intended capabilities may change before any product is available. Examples, chats and dashboards shown on the
        website use fictional names and data.
      </p>
      <p>
        AZNEX Healthcare AI supports clinic staff with reception and communication tasks. It does not diagnose, give medical advice or
        replace clinical judgement. Nothing on this website is medical advice.
      </p>

      <h2>Using the website</h2>
      <ul>
        <li>Use the website lawfully and do not try to disrupt it, gain unauthorised access, or send automated submissions.</li>
        <li>Do not send patient or medical information through the contact form.</li>
      </ul>

      <h2>Intellectual property</h2>
      <p>
        The AZNEX name, logo, text, graphics and code on this website belong to AZNEX or its licensors. You may view and share pages for
        your own reference, but not copy or reuse them commercially without our written permission.
      </p>

      <h2>Links</h2>
      <p>Links to other websites are provided for convenience. We are not responsible for their content.</p>

      <h2>Liability</h2>
      <p>
        We work to keep the website accurate and available, but we provide it “as is”. To the extent the law allows, AZNEX is not liable
        for any loss arising from your use of the website or reliance on its content.
      </p>

      <h2>Privacy</h2>
      <p>
        How we handle information you send us is described in the <Link href="/privacy">Privacy Policy</Link>.
      </p>

      <h2>Governing law</h2>
      <p>
        These terms are governed by the laws of the United Arab Emirates.
        <Assumption>the applicable federal and emirate law and the courts that have jurisdiction, for example the courts of Ajman.</Assumption>
      </p>

      <h2>Changes</h2>
      <p>We may update these terms. The date above shows when they last changed.</p>

      <h2>Contact</h2>
      <p>
        Email: <a href={`mailto:${site.email}`}>{site.email}</a>
      </p>
    </LegalPage>
  );
}
