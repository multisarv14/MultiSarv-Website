// Server-side audit log for the website database. Clients cannot write auditLogs
// (see firestore.rules); only these functions do, through the Admin SDK.
import { initializeApp } from "firebase-admin/app";
import { getFirestore } from "firebase-admin/firestore";
import { onDocumentWrittenWithAuthContext } from "firebase-functions/v2/firestore";
import { onSchedule } from "firebase-functions/v2/scheduler";
import { buildEntry, describeChange } from "./audit.js";

const DATABASE = "ai-studio-1ea9ea92-0159-4611-b3c6-b1bf4de0d59e";
// Must match the database location, or the deploy fails.
const REGION = "us-central1";

initializeApp();
const db = getFirestore(DATABASE);

// The signed-in user behind the write. Writes made with a service account carry
// no person, so authType is stored to keep that visible.
async function actorFor({ authId, authType }) {
  const id = authId || "unknown";
  const profile = id.includes("/") ? undefined : (await db.doc(`users/${id}`).get()).data();
  return { id, authType: authType || "unknown", name: profile?.name ?? id, role: profile?.role ?? "unknown" };
}

function audit(collection) {
  return onDocumentWrittenWithAuthContext(
    { document: `${collection}/{documentId}`, database: DATABASE, region: REGION, retry: true },
    async (event) => {
      const change = describeChange(collection, event.data?.before.data() ?? null, event.data?.after.data() ?? null);
      if (!change) return;
      const entry = buildEntry({
        eventId: event.id,
        collection,
        documentId: event.params.documentId,
        change,
        actor: await actorFor(event),
        now: new Date(event.time),
      });
      try {
        await db.doc(`auditLogs/${event.id}`).create(entry);
      } catch (error) {
        if (error.code !== 6) throw error; // 6 = already written by an earlier attempt
      }
    }
  );
}

export const auditUsers = audit("users");
export const auditLeads = audit("leads");
export const auditContactForms = audit("contactForms");
export const auditSiteSettings = audit("siteSettings");
export const auditNavigation = audit("navigation");
export const auditSettings = audit("settings");
export const auditBlogs = audit("blogs");

// One-year retention.
export const purgeAuditLogs = onSchedule({ schedule: "every 24 hours", region: REGION }, async () => {
  for (;;) {
    const expired = await db.collection("auditLogs").where("expireAt", "<=", new Date()).limit(400).get();
    if (expired.empty) return;
    const batch = db.batch();
    expired.forEach((d) => batch.delete(d.ref));
    await batch.commit();
  }
});
