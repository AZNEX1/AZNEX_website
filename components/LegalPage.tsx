// Single-column legal template (PRD section 8). While LEGAL_FINAL is false: the draft banner shows and pages are noindex.
import { LEGAL_FINAL } from "@/content/site";

export function LegalPage({ title, updated, children }: { title: string; updated: string; children: React.ReactNode }) {
  return (
    <main className="bg-white">
      <article className="mx-auto max-w-[720px] px-6 pb-24 pt-36 md:pt-44">
        {LEGAL_FINAL ? null : (
          <p role="note" className="mb-10 rounded-2xl border border-orange/60 bg-orange/[0.07] px-5 py-4 font-medium text-navy">
            Draft, pending review by AZNEX’s legal adviser. Not final.
          </p>
        )}
        <h1 className="display text-[clamp(2.2rem,5vw,3.5rem)]">{title}</h1>
        <p className="mt-4 text-sm text-slate">Last updated: {updated}</p>
        <div className="legal mt-10">{children}</div>
      </article>
    </main>
  );
}

// A visible marker for anything the draft assumes and the adviser or founders must confirm.
export function Assumption({ children }: { children: React.ReactNode }) {
  return (
    <span className="mt-2 block rounded-lg bg-mist px-3 py-2 text-sm text-slate">
      <strong className="font-semibold text-navy">Assumption to confirm: </strong>
      {children}
    </span>
  );
}

export const legalRobots = LEGAL_FINAL ? undefined : { index: false, follow: true };
