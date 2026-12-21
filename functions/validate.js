// Pure validation / sanitising helpers for the lead form. No Firebase imports, so they are unit-testable.

export const LIMITS = { name: 100, email: 100, phone: 30, interest: 100, message: 2000 };
export const TYPES = ["early_access", "contact"];

// Strip control characters and angle brackets (emails are rendered as HTML), then trim and truncate.
export function clean(value, max) {
  if (typeof value !== "string") return "";
  return value
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "")
    .replace(/[<>]/g, "")
    .trim()
    .slice(0, max);
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_RE = /^[0-9+()\-.\s]{6,30}$/;
const FORM_ERROR = "Something went wrong with the form. Please reload the page and try again.";

// Returns { ok: true, value } or { ok: false, message } with a human-friendly message.
export function validateLead(data) {
  if (!data || typeof data !== "object") return { ok: false, message: FORM_ERROR };
  const type = data.type;
  if (!TYPES.includes(type)) return { ok: false, message: FORM_ERROR };

  const name = clean(data.name, LIMITS.name);
  const email = clean(data.email, LIMITS.email).toLowerCase();
  const phone = clean(data.phone, LIMITS.phone);
  const interest = clean(data.interest, LIMITS.interest);
  const message = clean(data.message, LIMITS.message);

  if (!name) return { ok: false, message: "Please tell us your name." };
  if (!EMAIL_RE.test(email)) return { ok: false, message: "That email address doesn't look right. Please check it and try again." };
  if (phone && !PHONE_RE.test(phone)) return { ok: false, message: "That phone number doesn't look right. Use digits only, or leave it empty." };

  if (type === "early_access") {
    if (!interest) return { ok: false, message: "Please choose the area you are interested in." };
    if (data.consent !== true) return { ok: false, message: "Please tick the consent box so we can contact you." };
  } else if (!message) {
    return { ok: false, message: "Please write a short message so we know how to help." };
  }

  return { ok: true, value: { type, name, email, phone, interest, message, consent: data.consent === true } };
}

export function escapeHtml(s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
