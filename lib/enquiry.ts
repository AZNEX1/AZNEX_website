// The contact form's fields and rules (PRD page 5). The same validate() runs in the browser and on the server.

export type FormKind = "interest" | "enquiry" | "home";

export const ORGANISATION_TYPES = ["Medical clinic", "Other healthcare organisation", "Other business"];
export const PRACTITIONERS = ["1–5", "6–15", "16–50", "50+"];
export const CALL_LANGUAGES = ["English", "Arabic", "Hindi", "Malayalam"];
export const AREAS = ["AI Reception Automation for medical clinics", "AI agents", "Workflow automation", "Partnership", "Other"];
// UAE first, then the region, then others. ponytail: short list plus "Other"; swap for a full list if enquiries need it.
export const COUNTRIES = [
  "United Arab Emirates",
  "Saudi Arabia",
  "Qatar",
  "Kuwait",
  "Bahrain",
  "Oman",
  "Egypt",
  "Jordan",
  "Lebanon",
  "India",
  "Pakistan",
  "United Kingdom",
  "United States",
  "Other",
];
export const MESSAGE_MAX = 1000;

export type Enquiry = {
  fullName: string;
  email: string;
  phone: string;
  organisation: string;
  country: string;
  organisationType: string;
  practitioners: string;
  callLanguage: string;
  areaOfInterest: string;
  message: string;
  consent: boolean;
  marketing: boolean;
};

export const EMPTY: Enquiry = {
  fullName: "",
  email: "",
  phone: "",
  organisation: "",
  country: "United Arab Emirates",
  organisationType: "",
  practitioners: "",
  callLanguage: "",
  areaOfInterest: "",
  message: "",
  consent: false,
  marketing: false,
};

const EMAIL = /^[^\s@<>()",;:]+@[^\s@<>()",;:]+\.[a-z]{2,}$/i;
const PHONE = /^\+[1-9][\d\s()-]{6,20}$/;
const oneOf = (list: string[], v: string) => list.includes(v);

// Returns a message per field that fails; an empty object means valid.
export function validate(e: Enquiry, form: FormKind): Partial<Record<keyof Enquiry, string>> {
  const err: Partial<Record<keyof Enquiry, string>> = {};
  const page = form !== "home";
  if (!e.fullName.trim()) err.fullName = "Please enter your full name.";
  else if (e.fullName.length > 120) err.fullName = "Please use up to 120 characters.";
  if (!e.email.trim()) err.email = "Please enter your work email.";
  else if (!EMAIL.test(e.email.trim()) || e.email.length > 200) err.email = "Please enter a valid email address.";
  if (form === "interest" && !e.phone.trim()) err.phone = "Please enter a phone or WhatsApp number.";
  else if (e.phone.trim() && (!PHONE.test(e.phone.trim()) || e.phone.replace(/\D/g, "").length < 8 || e.phone.replace(/\D/g, "").length > 15))
    err.phone = "Please include the country code, for example +971 50 123 4567.";
  if (!e.organisation.trim()) err.organisation = "Please enter your organisation’s name.";
  else if (e.organisation.length > 160) err.organisation = "Please use up to 160 characters.";
  if (page && !oneOf(COUNTRIES, e.country)) err.country = "Please choose a country.";
  if (page && !oneOf(ORGANISATION_TYPES, e.organisationType)) err.organisationType = "Please choose an organisation type.";
  if (form === "interest" && e.practitioners && !oneOf(PRACTITIONERS, e.practitioners)) err.practitioners = "Please choose an option.";
  if (form === "interest" && e.callLanguage && !oneOf(CALL_LANGUAGES, e.callLanguage)) err.callLanguage = "Please choose an option.";
  if (form === "enquiry" && !oneOf(AREAS, e.areaOfInterest)) err.areaOfInterest = "Please choose an area of interest.";
  if (e.message.length > MESSAGE_MAX) err.message = `Please keep your message under ${MESSAGE_MAX} characters.`;
  if (!e.consent) err.consent = "Please agree so that we can respond to you.";
  return err;
}
