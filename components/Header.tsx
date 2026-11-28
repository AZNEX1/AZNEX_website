"use client";
// PRD 6.1: logo (to Home), menu, Register Interest. Mobile: logo, compact Contact button, menu icon.
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

export const NAV = [
  { href: "/solutions", label: "AI Solutions" },
  { href: "/technology-security", label: "Technology & Security" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  // current section stays highlighted on its sub-pages too
  const isCurrent = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-3 z-50 px-3 md:top-4 md:px-6">
      <div
        data-glass-light
        className={`glass light-fx relative mx-auto flex h-14 max-w-[1200px] items-center justify-between rounded-full pl-2 pr-2 md:h-16 md:pl-3 ${
          scrolled ? "[--glass-a:0.94]" : "[--glass-a:0.88]"
        }`}
      >
        {/* Full-colour logo on a white chip until Hari signs off the reversed version */}
        <Link href="/" className="flex h-10 items-center rounded-full bg-white px-3 md:h-11" aria-label="AZNEX home">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/brand/aznex-logo.svg" alt="AZNEX" width={111} height={30} className="h-[26px] w-auto md:h-[30px]" />
        </Link>
        <nav className="hidden items-center gap-8 text-sm text-white/90 lg:flex" aria-label="Main">
          {NAV.map((item) => {
            const current = isCurrent(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={current ? "page" : undefined}
                className={`transition-colors ${current ? "text-orange" : "hover:text-white"}`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
        <div className="flex items-center gap-2">
          <Link href="/contact?type=interest" className="btn-primary hidden min-h-10 px-5 text-sm lg:inline-flex md:min-h-11">
            Register Interest
          </Link>
          <Link href="/contact" className="btn-primary min-h-10 px-4 text-sm lg:hidden">
            Contact
          </Link>
          <button
            type="button"
            className="grid size-10 place-items-center rounded-full border border-white/20 text-white lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
              {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 8h16M4 16h16" />}
            </svg>
          </button>
        </div>
      </div>
      {open ? (
        <nav id="mobile-menu" className="glass mx-auto mt-2 max-w-[1200px] rounded-3xl p-3 lg:hidden" aria-label="Mobile">
          {NAV.map((item) => {
            const current = isCurrent(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={current ? "page" : undefined}
                className={`block rounded-2xl px-4 py-3 hover:bg-white/10 ${current ? "text-orange" : "text-white"}`}
                onClick={() => setOpen(false)}
              >
                {item.label}
              </Link>
            );
          })}
          <Link href="/contact?type=interest" className="btn-primary mt-2 w-full" onClick={() => setOpen(false)}>
            Register Interest
          </Link>
        </nav>
      ) : null}
    </header>
  );
}
