// Firestore rules for auditLogs. Needs the emulator:
//   firebase emulators:exec --only firestore --project demo-audit "node --test tests/rules.test.mjs"
import test, { before } from "node:test";
import assert from "node:assert/strict";

const host = process.env.FIRESTORE_EMULATOR_HOST;
const DATABASE = "ai-studio-1ea9ea92-0159-4611-b3c6-b1bf4de0d59e";
const root = `http://${host}/v1/projects/demo-audit/databases/${DATABASE}/documents`;

const b64 = (o) => Buffer.from(JSON.stringify(o)).toString("base64url");
// The emulator accepts unsigned tokens.
const token = (uid) => `${b64({ alg: "none" })}.${b64({ sub: uid, user_id: uid, aud: "demo-audit" })}.`;
const OWNER = "owner"; // emulator-only bearer that bypasses rules, used for seeding

async function call(method, path, bearer, fields) {
  const res = await fetch(`${root}/${path}`, {
    method,
    headers: bearer ? { Authorization: `Bearer ${bearer}` } : {},
    body: fields && JSON.stringify({
      fields: Object.fromEntries(Object.entries(fields).map(([k, v]) => [k, { stringValue: v }])),
    }),
  });
  return res.status;
}

before(async () => {
  assert.ok(host, "run through firebase emulators:exec");
  assert.equal(await call("PATCH", "users/boss", OWNER, { role: "admin" }), 200);
  assert.equal(await call("PATCH", "users/staff", OWNER, { role: "user" }), 200);
  assert.equal(await call("PATCH", "auditLogs/log1", OWNER, { action: "publish" }), 200);
});

test("admin can read the log", async () => {
  assert.equal(await call("GET", "auditLogs/log1", token("boss")), 200);
  assert.equal(await call("GET", "auditLogs", token("boss")), 200);
});

test("non-admin and signed-out users cannot read it", async () => {
  for (const bearer of [token("staff"), null]) {
    assert.equal(await call("GET", "auditLogs/log1", bearer), 403);
    assert.equal(await call("GET", "auditLogs", bearer), 403);
  }
});

test("nobody can create, edit or delete entries", async () => {
  for (const bearer of [token("boss"), token("staff"), null]) {
    assert.equal(await call("PATCH", "auditLogs/forged", bearer, { action: "publish" }), 403);
    assert.equal(await call("PATCH", "auditLogs/log1", bearer, { action: "changed" }), 403);
    assert.equal(await call("DELETE", "auditLogs/log1", bearer), 403);
  }
});
