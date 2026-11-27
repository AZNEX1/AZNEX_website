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

// Principles: Home shows the first six (PRD Home section 6), Technology & Security shows all seven (PRD page 4).
export const PRINCIPLES = [
  { id: "human-oversight", icon: "oversight", title: "Human oversight", text: "Clear rules decide when a conversation passes to a person." },
  { id: "access-control", icon: "lock", title: "Access control", text: "Role-based permissions and strong authentication." },
  { id: "encryption", icon: "shield", title: "Encryption", text: "Data is designed to be encrypted in transit and at rest." },
  { id: "audit-trails", icon: "audit", title: "Audit trails", text: "Key actions are logged for review." },
  {
    id: "data-residency",
    icon: "pin",
    title: "Data residency",
    homeTitle: "Data-residency awareness",
    text: "Sensitive deployments planned around UAE-hosted infrastructure, subject to each client’s requirements and regulations.",
  },
  { id: "privacy-by-design", icon: "eye", title: "Privacy by design", text: "Only the information a task needs; fictional data for development, testing and demonstrations." },
  { id: "responsible-ai", icon: "check", title: "Responsible AI", text: "AI behaviour is tested before release, monitored in use, and each product’s limits are stated clearly." },
] as const;

// PRD rule 8: the healthcare safety line, shown exactly.
export const SAFETY_LINE =
  "AZNEX Healthcare AI supports clinic staff with reception and communication tasks. It does not diagnose, give medical advice or replace clinical judgement.";
export const HANDOVER_LINE = "At any point, the patient can reach a member of staff.";
