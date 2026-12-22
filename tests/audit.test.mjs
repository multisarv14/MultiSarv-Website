import test from "node:test";
import assert from "node:assert/strict";
import { buildEntry, describeChange } from "../functions/audit.js";

const action = (...args) => describeChange(...args)?.action ?? null;

test("audited changes map to an action", () => {
  assert.equal(action("leads", { status: "new" }, null), "lead.delete");
  assert.equal(action("contactForms", { name: "A" }, null), "lead.delete");
  assert.equal(action("users", { role: "user" }, { role: "admin" }), "permission.change");
  assert.equal(action("users", { role: "admin" }, null), "permission.change");
  assert.equal(action("siteSettings", { tagline: "a" }, { tagline: "b" }), "publish");
  assert.equal(action("navigation", null, { header: [] }), "publish");
  assert.equal(action("settings", { theme: "a" }, { theme: "b" }), "settings.change");
  assert.equal(action("blogs", { published: false }, { published: true }), "publish");
  assert.equal(action("blogs", { published: true }, { published: false }), "unpublish");
});

test("ordinary events are not logged", () => {
  assert.equal(action("contactForms", null, { name: "A" }), null);
  assert.equal(action("users", null, { role: "user" }), null);
  assert.equal(action("leads", { status: "new" }, { status: "new" }), null);
  assert.equal(action("blogs", null, { published: false }), null);
});

test("lead summaries hold no personal data", () => {
  const change = describeChange("leads", { name: "Asha", email: "a@b.in", status: "new" }, null);
  assert.equal(change.before, '{"status":"new"}');
  assert.equal(change.after, null);
});

test("settings summaries hold only changed fields", () => {
  const change = describeChange("siteSettings", { tagline: "a", phone: "1" }, { tagline: "b", phone: "1" });
  assert.equal(change.before, '{"tagline":"a"}');
  assert.equal(change.after, '{"tagline":"b"}');
});

test("entry records who, when, what, target and a one-year expiry", () => {
  const now = new Date("2026-01-01T00:00:00Z");
  const entry = buildEntry({
    eventId: "e1",
    collection: "leads",
    documentId: "L1",
    change: { action: "lead.delete", before: null, after: null },
    actor: { id: "u1", name: "Admin", role: "admin", authType: "unknown" },
    now,
  });
  assert.equal(entry.userId, "u1");
  assert.equal(entry.timestamp, now);
  assert.equal(entry.action, "lead.delete");
  assert.equal(entry.documentId, "L1");
  assert.equal(entry.expireAt.toISOString(), "2027-01-01T00:00:00.000Z");
});
