// Privacy Policy draft. Describes only what this website does. To be replaced by the legal adviser's text.
import { Assumption, LegalPage, legalRobots } from "@/components/LegalPage";
import { site } from "@/content/site";
import { meta } from "@/lib/meta";

export const metadata = meta("Privacy Policy | AZNEX", "How AZNEX handles the information you send through this website.", "/privacy", { robots: legalRobots });

export default function Privacy() {
  return (
    <LegalPage title="Privacy Policy" updated="27 November 2026">
      <p>
        This policy explains how {site.legalName} (“AZNEX”, “we”), registered in {site.location}, handles personal data collected through
        this website, {site.url.replace("https://", "")}. We aim to follow the UAE Federal Decree-Law No. 45 of 2021 on the Protection of
        Personal Data (PDPL).
        <Assumption>that the PDPL applies to AZNEX as a company in Ajman Free Zone, and that no other data protection regime applies.</Assumption>
      </p>

      <h2>What we collect</h2>
      <p>Only what you type into the contact form:</p>
      <ul>
        <li>your full name, work email and organisation name;</li>
        <li>your phone or WhatsApp number, if you give it (required when registering interest);</li>
        <li>your country and organisation type;</li>
        <li>for registering interest: the number of practitioners and preferred language for a call, if you give them;</li>
        <li>for a general enquiry: your area of interest;</li>
        <li>your message, if you write one, and your choices on the consent and updates boxes.</li>
      </ul>
      <p>
        The form asks you not to include patient or medical information. Please do not send it. To limit spam, we also store a one-way,
        salted hash of your IP address with your entry. It cannot be turned back into the address and is used only to limit repeated
        submissions.
      </p>

      <h2>How we use it</h2>
      <ul>
        <li>to reply to your enquiry or registration of interest, based on the consent you give on the form;</li>
        <li>to send you occasional updates about AZNEX, only if you tick that box; you can ask us to stop at any time;</li>
        <li>to protect the form from automated abuse.</li>
      </ul>
      <p>We do not sell your data and we do not use it for advertising.</p>

      <h2>Email</h2>
      <p>
        When you send the form, we email a notification to {site.email} and an automatic copy to the address you gave. These emails are
        sent through an email delivery provider.
        <Assumption>the provider (Resend is set up in the code) and where it processes data.</Assumption>
      </p>

      <h2>Cookies</h2>
      <p>
        This website does not set cookies and does not use analytics or advertising trackers. Fonts are served from our own website, not
        from a third party.
        <Assumption>
          if spam protection by Cloudflare Turnstile is switched on, Cloudflare may process technical data about your browser to tell
          people from bots.
        </Assumption>
      </p>

      <h2>Where it is stored and for how long</h2>
      <p>
        Entries are stored in a database run by our hosting provider. The website itself is hosted by a cloud provider that keeps standard
        server logs.
        <Assumption>the database provider and region, the hosting provider (Vercel is planned) and any transfer outside the UAE.</Assumption>
      </p>
      <p>
        We keep entries only as long as we need them to respond and to keep a record of our correspondence.
        <Assumption>a retention period, for example 24 months after the last contact.</Assumption>
      </p>

      <h2>Your rights</h2>
      <p>
        Subject to the PDPL, you can ask to see the personal data we hold about you, correct it, delete it, restrict or object to its use,
        and withdraw your consent at any time. Email {site.email}. We will reply within the time the law requires.
      </p>

      <h2>Security</h2>
      <p>The website uses encrypted connections (HTTPS). Access to stored entries is limited to the people who handle enquiries.</p>

      <h2>Changes</h2>
      <p>If we change this policy, we will update this page and the date above.</p>

      <h2>Contact</h2>
      <p>
        {site.legalName}, {site.location}. Email: <a href={`mailto:${site.email}`}>{site.email}</a>
      </p>
    </LegalPage>
  );
}
