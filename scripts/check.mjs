// PRD section 10 acceptance checklist, run against the built site (.next/server/app/*.html) and our own source text.
// Usage: npm run check            (pages not built yet are reported as pending)
//        npm run check -- --final (every page must exist)
import { readFileSync, readdirSync, existsSync, statSync } from "node:fs";
import { join } from "node:path";

const FINAL = process.argv.includes("--final");
const APP = ".next/server/app";
const SAFETY =
  "AZNEX Healthcare AI supports clinic staff with reception and communication tasks. It does not diagnose, give medical advice or replace clinical judgement.";
const CAPABILITIES_NOTE =
  "These capabilities are in development. Final functionality will depend on each clinic’s systems, workflows and regulatory requirements.";
// Required PRD copy that contains a banned word: allowed exactly as written, and nowhere else (Saad, 27 Nov).
const ALLOW = ["It follows the clinic’s approved escalation protocols and a person always stays in control."];
const CAPTION = "Illustrative example. Fictional data.";

const PAGES = {
  "index.html": { path: "/", title: "AZNEX | Enterprise AI Agents & Workflow Automation | UAE", must: [SAFETY] },
  "about.html": { path: "/about", title: "About AZNEX | Enterprise AI Company, Ajman, UAE" },
  "solutions.html": { path: "/solutions", title: "AI Solutions & AI Reception Automation for Clinics | AZNEX", must: [SAFETY, CAPABILITIES_NOTE] },
  "technology-security.html": { path: "/technology-security", title: "Technology & Security Principles | AZNEX" },
  "contact.html": { path: "/contact", title: "Contact AZNEX | Register Your Interest", must: ["Please do not include patient or medical information in this form."] },
  "privacy.html": { path: "/privacy", legal: true },
  "terms.html": { path: "/terms", legal: true },
  "_not-found.html": { path: "404" },
};

const RULES = [
  { name: "banned word", re: /\b(certified|compliant|approved|HIPAA|DHA)\b/gi },
  { name: "banned word", re: /\bISO\b/g },
  { name: "demo wording", re: /\bdemos?\b/gi },
  {
    name: "facility type",
    re: /\b(dental|dentists?|dentistry|aesthetics?|spas?|physiotherap(?:y|ists?)|physio|hospitals?|pharmac(?:y|ies)|salons?|veterinar(?:y|ians?)|polyclinics?|laborator(?:y|ies))\b/gi,
  },
];

const fails = [];
const pending = [];
const fail = (where, what) => fails.push(`${where}: ${what}`);

const decode = (s) =>
  s
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
    .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)));

const VOID = new Set(["area", "base", "br", "col", "embed", "hr", "img", "input", "link", "meta", "source", "track", "wbr"]);
const SHOWN_ATTRS = /\b(alt|aria-label|title|placeholder|aria-valuetext|content)="([^"]*)"/g;

// Walk the HTML once: visible text and announced attributes, and the text inside each data-feature / data-mockup element.
function parse(html) {
  const body = html.replace(/<script\b[\s\S]*?<\/script>/gi, "").replace(/<style\b[\s\S]*?<\/style>/gi, "");
  const stack = [];
  const blocks = [];
  let text = "";
  const tag = /<(\/?)([a-zA-Z][\w-]*)([^>]*?)(\/?)>|([^<]+)/g;
  for (let m; (m = tag.exec(body)); ) {
    if (m[5] !== undefined) {
      const t = decode(m[5]);
      text += t;
      for (const b of stack) if (b.block) b.block.text += t;
      continue;
    }
    const [, close, name, attrs, selfClose] = m;
    const lower = name.toLowerCase();
    if (close) {
      const i = stack.map((s) => s.name).lastIndexOf(lower);
      if (i >= 0) {
        for (const s of stack.splice(i)) if (s.block) blocks.push(s.block);
      }
      continue;
    }
    for (const a of attrs.matchAll(SHOWN_ATTRS)) {
      const t = ` ${decode(a[2])} `;
      text += t;
      for (const b of stack) if (b.block) b.block.text += t;
    }
    if (VOID.has(lower) || selfClose) continue;
    const kind = /\bdata-feature\b/.test(attrs) ? "feature" : /\bdata-mockup\b/.test(attrs) ? "mockup" : null;
    stack.push({ name: lower, block: kind ? { kind, text: "" } : null });
    text += " ";
  }
  return { text: text.replace(/\s+/g, " "), blocks };
}

function scan(where, text) {
  let t = text;
  for (const a of ALLOW) t = t.split(a).join(" ");
  for (const r of RULES) for (const m of t.matchAll(r.re)) fail(where, `${r.name} "${m[0]}" in "…${t.slice(Math.max(0, m.index - 40), m.index + 40).trim()}…"`);
}

// 1. Built pages
for (const [file, spec] of Object.entries(PAGES)) {
  const full = join(APP, file);
  if (!existsSync(full)) {
    (FINAL ? fail : (w, x) => pending.push(`${w}: ${x}`))(spec.path, "page not built");
    continue;
  }
  const html = readFileSync(full, "utf8");
  const { text, blocks } = parse(html);
  scan(spec.path, text);
  for (const m of text.matchAll(/\[[^\]]{1,80}\]/g)) fail(spec.path, `placeholder in brackets "${m[0]}"`);
  if (spec.title) {
    const title = decode(html.match(/<title>([^<]*)<\/title>/)?.[1] ?? "");
    if (title !== spec.title) fail(spec.path, `meta title is "${title}", PRD says "${spec.title}"`);
  }
  for (const s of spec.must ?? []) if (!text.includes(s)) fail(spec.path, `required text missing: "${s.slice(0, 60)}…"`);
  for (const b of blocks) {
    if (b.kind === "feature" && !/In development|Healthcare first/.test(b.text)) fail(spec.path, `feature without an "In development" badge: "${b.text.trim().slice(0, 60)}"`);
    if (b.kind === "mockup" && !b.text.includes(CAPTION)) fail(spec.path, `mockup without the caption: "${b.text.trim().slice(0, 60)}"`);
  }
  // header (PRD 6.1) and footer (PRD 6.2) on every page
  for (const href of ["/solutions", "/technology-security", "/about", "/contact", "/contact?type=interest", "/privacy", "/terms"]) {
    if (!html.includes(`href="${href}"`)) fail(spec.path, `missing link to ${href}`);
  }
  if (!text.includes("Register Interest")) fail(spec.path, `missing the "Register Interest" header button`);
  if (spec.legal) {
    const legalFinal = /export const LEGAL_FINAL = true/.test(readFileSync("content/site.ts", "utf8"));
    if (!legalFinal && !/<meta name="robots" content="noindex/.test(html)) fail(spec.path, "draft legal page is not noindex");
    if (!legalFinal && !text.includes("Draft, pending review by AZNEX’s legal adviser. Not final.")) fail(spec.path, "draft banner missing");
  }
}

// 2. Our source text (catches strings only rendered in the browser, such as the caller lines)
const walk = (dir) => readdirSync(dir).flatMap((f) => (statSync(join(dir, f)).isDirectory() ? walk(join(dir, f)) : [join(dir, f)]));
for (const dir of ["app", "components", "content", "lib"]) {
  if (!existsSync(dir)) continue;
  for (const f of walk(dir).filter((f) => /\.(tsx?|mdx?)$/.test(f))) scan(f, readFileSync(f, "utf8"));
}

// 3. The Arabic caller line: exact text in logical order (first letter U+0623), shown right to left.
// A terminal may display it reversed; the stored string must not be.
const AR_LINE = "أريد أن أرى طبيبًا بسبب طفح جلدي.";
const stage = readFileSync("components/VoiceStage.tsx", "utf8");
const ar = stage.match(/\bar: \{[^}]*\btext: "([^"]*)", dir: "([a-z]+)"/);
if (!ar || ar[1] !== AR_LINE) fail("components/VoiceStage.tsx", "the Arabic caller line is not the expected text in logical order");
else if (ar[2] !== "rtl") fail("components/VoiceStage.tsx", "the Arabic caller line is not marked dir rtl");
if (!/lang=\{lang\}/.test(stage) || !/dir=\{line\.dir\}/.test(stage)) fail("components/VoiceStage.tsx", "the caller line is missing its lang or dir attribute");

for (const p of pending) console.log(`pending  ${p}`);
if (fails.length) {
  for (const f of fails) console.log(`FAIL     ${f}`);
  console.log(`\n${fails.length} problem(s). The PRD acceptance check failed.`);
  process.exit(1);
}
console.log(`PASS     PRD acceptance check${FINAL ? " (final)" : ""}: ${Object.keys(PAGES).length - pending.length} page(s) checked, no problems.`);
