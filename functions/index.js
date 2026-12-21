// Lead intake for multisarv.com. The browser never writes to Firestore: it calls submitLead.
// Never log personal data here (name, email, phone, message, IP).
import { createHash } from "node:crypto";
import { initializeApp } from "firebase-admin/app";
import { getFirestore, FieldValue, Timestamp } from "firebase-admin/firestore";
import { onCall, HttpsError } from "firebase-functions/v2/https";
import { validateLead, escapeHtml } from "./validate.js";

initializeApp();
const db = getFirestore("ai-studio-1ea9ea92-0159-4611-b3c6-b1bf4de0d59e");

const NOTIFY_TO = "contact@multisarv.com";
const WINDOW_MS = 60 * 60 * 1000;
const MAX_PER_IP = 5;    // submissions per IP per hour
const MAX_PER_EMAIL = 3; // submissions per email per hour

const sha = (s) => createHash("sha256").update(s).digest("hex");

// Fixed-window counter in rateLimits/{hash}. Only hashes are stored, never the raw IP/email.
async function hit(key, max) {
  const ref = db.collection("rateLimits").doc(key);
  const now = Date.now();
  return db.runTransaction(async (tx) => {
    const snap = await tx.get(ref);
    const d = snap.exists ? snap.data() : null;
    if (d && now - d.windowStart < WINDOW_MS) {
      if (d.count >= max) return false;
      tx.update(ref, { count: d.count + 1 });
    } else {
      tx.set(ref, { count: 1, windowStart: now, expireAt: Timestamp.fromMillis(now + 2 * WINDOW_MS) });
    }
    return true;
  });
}

const GENERIC = "Sorry, something went wrong on our side. Please try again in a few minutes, or email contact@multisarv.com.";

export const submitLead = onCall(
  { enforceAppCheck: true, region: "asia-south1", maxInstances: 10 },
  async (request) => {
    const data = request.data || {};

    // Honeypot: real users never see this field. Pretend success, store nothing.
    if (typeof data.website === "string" && data.website.trim() !== "") return { ok: true };

    const result = validateLead(data);
    if (!result.ok) throw new HttpsError("invalid-argument", result.message);
    const lead = result.value;

    const ip = request.rawRequest?.ip || "unknown";
    const tooMany = new HttpsError("resource-exhausted", "You've sent a few requests already. Please wait a while before trying again.");
    if (!(await hit(`ip_${sha(ip)}`, MAX_PER_IP))) throw tooMany;
    if (!(await hit(`em_${sha(lead.email)}`, MAX_PER_EMAIL))) throw tooMany;

    // Duplicate check: early access once per email; contact once per identical email + message.
    const dedupeKey = lead.type === "early_access" ? sha(`ea:${lead.email}`) : sha(`ct:${lead.email}:${lead.message}`);
    const leadRef = db.collection("leads").doc(`${lead.type}_${dedupeKey.slice(0, 40)}`);

    try {
      await leadRef.create({
        // Legacy fields keep the existing admin Leads view working.
        id: leadRef.id,
        company: "",
        product: lead.interest,
        requirements: lead.message,
        budget: "",
        timeline: "",
        assignedTo: "",
        date: new Date().toISOString(),
        // Lead fields.
        type: lead.type,
        status: "new",
        name: lead.name,
        email: lead.email,
        phone: lead.phone,
        interest: lead.interest,
        message: lead.message,
        consent: lead.consent,
        source: "website",
        createdAt: FieldValue.serverTimestamp(),
      });
    } catch (err) {
      if (err?.code === 6 || err?.code === "already-exists") {
        throw new HttpsError(
          "already-exists",
          lead.type === "early_access"
            ? "This email is already on our early access list. We'll be in touch."
            : "We already received this exact message. Our team will reply soon."
        );
      }
      console.error("lead_store_failed", err?.code || "unknown");
      throw new HttpsError("internal", GENERIC);
    }

    // Emails go through the Firebase "Trigger Email" extension (collection: mail).
    const label = lead.type === "early_access" ? "Early access request" : "Contact message";
    const rows = [
      ["Type", label], ["Name", lead.name], ["Email", lead.email], ["Phone", lead.phone || "-"],
      ["Interest", lead.interest || "-"], ["Message", lead.message || "-"],
    ].map(([k, v]) => `<p><b>${k}:</b> ${escapeHtml(v)}</p>`).join("");
    try {
      await db.collection("mail").add({
        to: [NOTIFY_TO],
        replyTo: lead.email,
        message: { subject: `New ${label.toLowerCase()} - MultiSarv website`, html: rows },
      });
      await db.collection("mail").add({
        to: [lead.email],
        message: {
          subject: "We received your message - MultiSarv",
          html: `<p>Hi ${escapeHtml(lead.name)},</p><p>Thank you for ${lead.type === "early_access" ? "joining our early access list" : "contacting MultiSarv"}. We have received your details and our team will get back to you shortly.</p><p>- Team MultiSarv<br>https://multisarv.com</p>`,
        },
      });
    } catch {
      // The lead is already saved; don't tell the visitor it failed.
      console.error("lead_mail_queue_failed");
    }
    return { ok: true };
  }
);

// Public, non-sensitive data for the forms: active domains and contact details from siteSettings.
export const getFormOptions = onCall(
  { enforceAppCheck: true, region: "asia-south1", maxInstances: 10 },
  async () => {
    let domains = [];
    let contact = null;
    try {
      const snap = await db.collection("domains").get();
      domains = snap.docs
        .map((d) => d.data())
        .filter((d) => d && typeof d.name === "string" && d.active !== false && d.published !== false)
        .map((d) => ({ name: String(d.name).slice(0, 100), order: Number(d.order) || 0 }))
        .sort((a, b) => a.order - b.order)
        .map((d) => d.name);
    } catch { /* client falls back to its built-in list */ }
    try {
      const s = await db.collection("siteSettings").doc("main").get();
      if (s.exists) {
        const d = s.data();
        contact = {
          email: typeof d.contactEmail === "string" ? d.contactEmail : null,
          phone: typeof d.contactPhone === "string" ? d.contactPhone : null,
          address: typeof d.address === "string" ? d.address : null,
        };
      }
    } catch { /* client falls back to its built-in details */ }
    return { domains, contact };
  }
);
