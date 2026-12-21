// Run: cd functions && npm install && npx firebase emulators:exec --only firestore "npm test"
// Proves that anonymous and signed-in (non-admin) clients cannot touch leads or the server-only collections.
import test, { before, after } from "node:test";
import { readFileSync } from "node:fs";
import { initializeTestEnvironment, assertFails } from "@firebase/rules-unit-testing";

let env;
before(async () => {
  env = await initializeTestEnvironment({
    projectId: "rules-test",
    firestore: { rules: readFileSync(new URL("../../firestore.rules", import.meta.url), "utf8") },
  });
});
after(async () => env?.cleanup());

const lead = { type: "contact", status: "new", name: "A", email: "a@b.com", message: "hi" };

test("anonymous client cannot create a lead", async () => {
  const db = env.unauthenticatedContext().firestore();
  await assertFails(db.collection("leads").doc("x").set(lead));
});
test("anonymous client cannot read leads", async () => {
  const db = env.unauthenticatedContext().firestore();
  await assertFails(db.collection("leads").get());
});
test("signed-in non-admin cannot write or read leads", async () => {
  const db = env.authenticatedContext("u1", { email: "u@example.com", email_verified: true }).firestore();
  await assertFails(db.collection("leads").doc("x").set(lead));
  await assertFails(db.collection("leads").get());
});
test("anonymous client cannot write contactForms any more", async () => {
  const db = env.unauthenticatedContext().firestore();
  await assertFails(db.collection("contactForms").doc("CF-1").set({ name: "A", email: "a@b.com", message: "hi" }));
});
test("client cannot touch mail or rateLimits", async () => {
  const db = env.unauthenticatedContext().firestore();
  await assertFails(db.collection("mail").add({ to: ["x@y.com"] }));
  await assertFails(db.collection("rateLimits").doc("k").set({ count: 0 }));
});
