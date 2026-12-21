import test from "node:test";
import assert from "node:assert/strict";
import { validateLead, clean } from "./validate.js";

const ok = { type: "contact", name: "Anand", email: "A@B.com", message: "hi" };

test("valid contact is normalised", () => {
  const r = validateLead(ok);
  assert.equal(r.ok, true);
  assert.equal(r.value.email, "a@b.com");
});
test("bad email rejected", () => assert.equal(validateLead({ ...ok, email: "nope" }).ok, false));
test("bad phone rejected", () => assert.equal(validateLead({ ...ok, phone: "abc" }).ok, false));
test("unknown type rejected", () => assert.equal(validateLead({ ...ok, type: "x" }).ok, false));
test("contact needs message", () => assert.equal(validateLead({ ...ok, message: "  " }).ok, false));
test("early access needs consent and interest", () => {
  const ea = { type: "early_access", name: "A", email: "a@b.com", interest: "Retail", consent: true };
  assert.equal(validateLead(ea).ok, true);
  assert.equal(validateLead({ ...ea, consent: false }).ok, false);
  assert.equal(validateLead({ ...ea, interest: "" }).ok, false);
});
test("clean strips angle brackets and truncates", () => {
  assert.equal(clean("<b>hi</b>", 100), "bhi/b");
  assert.equal(clean("abcdef", 3), "abc");
  assert.equal(clean(5, 3), "");
});
