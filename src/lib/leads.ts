// Client side of the lead functions. Loaded lazily from the Contact page only.
export interface LeadInput {
  type: "contact" | "early_access";
  name: string;
  email: string;
  phone?: string;
  interest?: string;
  message?: string;
  consent?: boolean;
  website?: string; // honeypot, must stay empty
}

export interface FormOptions {
  domains: string[];
  contact: { email: string | null; phone: string | null; address: string | null } | null;
}

const FRIENDLY: Record<string, string> = {
  "functions/resource-exhausted": "You've sent a few requests already. Please wait a while before trying again.",
  "functions/already-exists": "We already have this on record. Our team will be in touch.",
  "functions/failed-precondition": "We couldn't verify this request. Please reload the page and try again.",
  "functions/unauthenticated": "We couldn't verify this request. Please reload the page and try again.",
  "functions/unavailable": "We couldn't reach our server. Please check your connection and try again.",
};
const GENERIC = "Sorry, we couldn't send your details. Please try again, or email contact@multisarv.com directly.";

export async function submitLead(input: LeadInput): Promise<void> {
  const [{ functions }, { httpsCallable }] = await Promise.all([import("./firebase"), import("firebase/functions")]);
  try {
    await httpsCallable(functions, "submitLead")(input);
  } catch (err: any) {
    const code = String(err?.code || "");
    // Validation messages written by the function are already human-friendly.
    if (code === "functions/invalid-argument" && typeof err?.message === "string") throw new Error(err.message);
    if (code === "functions/already-exists" && typeof err?.message === "string") throw new Error(err.message);
    throw new Error(FRIENDLY[code] || GENERIC);
  }
}

export async function getFormOptions(): Promise<FormOptions> {
  const [{ functions }, { httpsCallable }] = await Promise.all([import("./firebase"), import("firebase/functions")]);
  const res = await httpsCallable<unknown, FormOptions>(functions, "getFormOptions")({});
  return res.data;
}
