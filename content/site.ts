// The one file founders edit. A null value hides its line or field until the real value exists
// (PRD rule 9: text in [square brackets] is a placeholder and is never published).
export const site = {
  name: "AZNEX",
  legalName: "AZNEX FZC LLC",
  url: "https://aznex.ae",
  email: "contact@aznex.ae",
  descriptor: "Enterprise AI agents and workflow automation, from the UAE.",
  location: "Ajman Free Zone, United Arab Emirates",
  phone: null as string | null, // "Phone or WhatsApp", e.g. "+971 ..."
  licenceNumber: null as string | null,
  registeredAddress: null as string | null, // street address inside Ajman Free Zone
  linkedin: null as string | null, // company page URL; the icon shows only when set
  replyTime: null as string | null, // e.g. "two business days" (PRD proposal, to be confirmed)
  year: 2026,
};

// Privacy Policy and Terms of Use: false shows the draft banner and keeps the pages out of search.
export const LEGAL_FINAL = false;
