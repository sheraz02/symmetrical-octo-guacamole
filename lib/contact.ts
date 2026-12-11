// "contact.ts"

/** Shared by the browser form and the API route, so both apply the same rules. */
import { services } from "@/lib/content/services";

export const serviceOptions: string[] = [...services.map((s) => s.title), "Something else"];

export const budgetOptions = [
  "Under $1,000",
  "$1,000 – $5,000",
  "$5,000 – $15,000",
  "$15,000 or more",
  "Not sure yet",
];

export const limits = { name: 100, email: 254, company: 120, detailsMin: 20, details: 5000 };

export const HONEYPOT_FIELD = "rx_extra_field";

export interface ContactValues {
  name: string;
  email: string;
  company: string;
  service: string;
  budget: string;
  details: string;
}

export type ContactErrors = Partial<Record<keyof ContactValues, string>>;

export const emptyContact: ContactValues = {
  name: "",
  email: "",
  company: "",
  service: "",
  budget: "",
  details: "",
};

const EMAIL_PATTERN = /^[^\s@<>(),;:"]+@[^\s@<>(),;:"]+\.[^\s@<>(),;:"]{2,}$/;

const oneLine = (value: unknown) =>
  typeof value === "string" ? value.replace(/[\u0000-\u001f\u007f]+/g, " ").trim() : "";

export function parseContact(input: unknown): { values: ContactValues; errors: ContactErrors } {
  const raw = (typeof input === "object" && input !== null ? input : {}) as Record<string, unknown>;

  const values: ContactValues = {
    name: oneLine(raw.name),
    email: oneLine(raw.email),
    company: oneLine(raw.company),
    service: oneLine(raw.service),
    budget: oneLine(raw.budget),
    details: typeof raw.details === "string" ? raw.details.replace(/\r\n?/g, "\n").trim() : "",
  };
  const errors: ContactErrors = {};

  if (values.name.length < 2) errors.name = "Enter your full name.";
  else if (values.name.length > limits.name) errors.name = `Use ${limits.name} characters or fewer.`;

  if (!EMAIL_PATTERN.test(values.email) || values.email.length > limits.email)
    errors.email = "Enter an email address like name@company.com.";

  if (values.company.length > limits.company)
    errors.company = `Use ${limits.company} characters or fewer.`;

  if (!serviceOptions.includes(values.service)) errors.service = "Choose a service.";

  if (values.budget && !budgetOptions.includes(values.budget))
    errors.budget = "Choose a budget from the list.";

  if (values.details.length < limits.detailsMin)
    errors.details = `Tell us a little more (at least ${limits.detailsMin} characters).`;
  else if (values.details.length > limits.details)
    errors.details = `Use ${limits.details} characters or fewer.`;

  return { values, errors };
}
