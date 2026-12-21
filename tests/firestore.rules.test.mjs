// Firestore rules tests. Run: npm run test:rules (starts the Firestore emulator).
import { readFileSync } from "node:fs";
import { before, after, beforeEach, describe, it } from "node:test";
import {
  initializeTestEnvironment,
  assertFails,
  assertSucceeds,
} from "@firebase/rules-unit-testing";
import { doc, getDoc, setDoc, updateDoc, deleteDoc, getDocs, collection } from "firebase/firestore";

let env;

before(async () => {
  env = await initializeTestEnvironment({
    projectId: "demo-multisarv-rules",
    firestore: { rules: readFileSync("firestore.rules", "utf8") },
  });
});
after(async () => env?.cleanup());

beforeEach(async () => {
  await env.clearFirestore();
  await env.withSecurityRulesDisabled(async (ctx) => {
    const db = ctx.firestore();
    await setDoc(doc(db, "publicContent/home"), { title: "Home" });
    await setDoc(doc(db, "pages/home"), { title: "Home", status: "draft", draftSections: [] });
    await setDoc(doc(db, "pageVersions/v1"), { slug: "home", version: 1 });
    await setDoc(doc(db, "siteSettings/main"), { companyName: "MultiSarv", indexingEnabled: false });
    await setDoc(doc(db, "navigation/main"), { header: [] });
    await setDoc(doc(db, "domains/d1"), { name: "Health", order: 1, visible: true });
    await setDoc(doc(db, "team/t1"), { name: "A", role: "B", order: 1, visible: true });
    await setDoc(doc(db, "media/m1"), { url: "x" });
    await setDoc(doc(db, "leads/l1"), {
      type: "contact", name: "N", email: "n@x.com", interest: "", message: "hi",
      status: "new", source: "web", createdAt: 1, deleted: false,
    });
    await setDoc(doc(db, "auditLogs/a1"), { userId: "u", action: "publish", target: "pages/home", at: 1 });
  });
});

const anon = () => env.unauthenticatedContext().firestore();
const user = () => env.authenticatedContext("user1", { email: "u@x.com", email_verified: true }).firestore();
const admin = () => env.authenticatedContext("admin1", { coreAdmin: true }).firestore();

const PRIVATE = [
  "pages/home", "pageVersions/v1", "siteSettings/main", "navigation/main",
  "domains/d1", "team/t1", "media/m1", "leads/l1", "auditLogs/a1",
];

describe("anonymous", () => {
  it("can read publicContent", () => assertSucceeds(getDoc(doc(anon(), "publicContent/home"))));
  it("cannot write publicContent", () => assertFails(setDoc(doc(anon(), "publicContent/home"), { x: 1 })));
  for (const p of PRIVATE) {
    it(`cannot read ${p}`, () => assertFails(getDoc(doc(anon(), p))));
  }
  it("cannot create a lead directly", () =>
    assertFails(setDoc(doc(anon(), "leads/new1"), { type: "contact", name: "x", email: "x@x.com" })));
  it("cannot read an unknown collection (default deny)", () => assertFails(getDoc(doc(anon(), "random/x"))));
});

describe("signed-in non-admin", () => {
  for (const p of PRIVATE) {
    it(`cannot read ${p}`, () => assertFails(getDoc(doc(user(), p))));
  }
  it("cannot list leads", () => assertFails(getDocs(collection(user(), "leads"))));
  it("cannot write a draft page", () =>
    assertFails(setDoc(doc(user(), "pages/home"), { title: "x", status: "draft" })));
  it("cannot write publicContent", () => assertFails(setDoc(doc(user(), "publicContent/home"), { x: 1 })));
  it("cannot self-claim coreAdmin via users doc", () =>
    assertFails(setDoc(doc(user(), "users/user1"), { uid: "user1", name: "n", email: "u@x.com", role: "admin" })));
});

describe("core admin", () => {
  for (const p of PRIVATE) {
    it(`can read ${p}`, () => assertSucceeds(getDoc(doc(admin(), p))));
  }
  it("can list leads", () => assertSucceeds(getDocs(collection(admin(), "leads"))));
  it("can save a draft page", () =>
    assertSucceeds(setDoc(doc(admin(), "pages/about"), { title: "About", status: "draft", draftSections: [] })));
  it("cannot save a page with invalid status", () =>
    assertFails(setDoc(doc(admin(), "pages/about"), { title: "About", status: "weird" })));
  it("can write siteSettings", () =>
    assertSucceeds(setDoc(doc(admin(), "siteSettings/main"), { companyName: "MultiSarv", indexingEnabled: false })));
  it("cannot write publicContent directly (function only)", () =>
    assertFails(setDoc(doc(admin(), "publicContent/home"), { x: 1 })));
  it("cannot write pageVersions from client", () =>
    assertFails(setDoc(doc(admin(), "pageVersions/v2"), { slug: "home", version: 2 })));
  it("cannot create a lead directly", () =>
    assertFails(setDoc(doc(admin(), "leads/l2"), { type: "contact", name: "x", email: "x@x.com" })));
  it("can update lead status", () => assertSucceeds(updateDoc(doc(admin(), "leads/l1"), { status: "contacted" })));
  it("can soft-delete a lead", () => assertSucceeds(updateDoc(doc(admin(), "leads/l1"), { deleted: true })));
  it("cannot set an invalid lead status", () => assertFails(updateDoc(doc(admin(), "leads/l1"), { status: "bogus" })));
  it("cannot edit other lead fields", () => assertFails(updateDoc(doc(admin(), "leads/l1"), { email: "evil@x.com" })));
  it("cannot hard-delete a lead", () => assertFails(deleteDoc(doc(admin(), "leads/l1"))));
  it("cannot write auditLogs from client", () =>
    assertFails(setDoc(doc(admin(), "auditLogs/a2"), { userId: "admin1", action: "x", target: "y", at: 1 })));
  it("cannot update auditLogs", () => assertFails(updateDoc(doc(admin(), "auditLogs/a1"), { action: "erased" })));
});
