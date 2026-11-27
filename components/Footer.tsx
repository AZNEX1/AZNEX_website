// PRD 6.2. Lines whose value is not confirmed yet (phone, licence, LinkedIn) are hidden, never shown as placeholders.
import Link from "next/link";
import { site } from "@/content/site";

const LINKS = [
  { href: "/", label: "Home" },
  { href: "/solutions", label: "AI Solutions" },
  { href: "/technology-security", label: "Technology & Security" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Footer() {
  return (
    <footer className="bg-navy-ink text-white">
      <div className="mx-auto grid max-w-[1280px] gap-12 px-6 py-16 md:grid-cols-[1.4fr_1fr_1fr] md:px-12">
        <div>
          <Link href="/" className="inline-flex h-12 items-center rounded-full bg-white px-4" aria-label="AZNEX home">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/brand/aznex-logo.svg" alt="AZNEX" width={126} height={34} className="h-[34px] w-auto" loading="lazy" />
          </Link>
          <p className="mt-5 max-w-[34ch] text-white/80">{site.descriptor}</p>
        </div>
        <nav aria-label="Footer">
          <p className="label text-xs text-white/60">Pages</p>
          <ul className="mt-4 space-y-2">
            {LINKS.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="text-white/85 hover:text-white">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <p className="label text-xs text-white/60">Contact</p>
          <ul className="mt-4 space-y-2 text-white/85">
            <li>
              <a href={`mailto:${site.email}`} className="hover:text-white">
                {site.email}
              </a>
            </li>
            {site.phone ? <li>{site.phone}</li> : null}
            <li>{site.location}</li>
            {site.linkedin ? (
              <li>
                <a href={site.linkedin} className="inline-flex items-center gap-2 hover:text-white" rel="noopener noreferrer" target="_blank">
                  <svg viewBox="0 0 24 24" className="size-4" fill="currentColor" aria-hidden="true">
                    <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9h4v12H3zM9 9h3.8v1.7h.1c.5-1 1.8-2 3.8-2 4 0 4.8 2.6 4.8 6V21h-4v-5.5c0-1.3 0-3-1.8-3s-2.1 1.4-2.1 2.9V21H9z" />
                  </svg>
                  LinkedIn
                </a>
              </li>
            ) : null}
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-[1280px] flex-col gap-3 px-6 py-6 text-sm text-white/70 md:flex-row md:items-center md:justify-between md:px-12">
          <p>
            © {site.year} {site.legalName}. Registered in {site.location}.{site.licenceNumber ? ` Licence No. ${site.licenceNumber}` : ""}
          </p>
          <p className="flex gap-4">
            <Link href="/privacy" className="hover:text-white">
              Privacy Policy
            </Link>
            <span aria-hidden="true">·</span>
            <Link href="/terms" className="hover:text-white">
              Terms of Use
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
