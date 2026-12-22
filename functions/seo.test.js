// Run: node functions/seo.test.js
"use strict";
const assert = require("node:assert/strict");
const { handleSeoRequest } = require("./seo");
const routes = require("./routes.json");

const store = (over) => ({
  getIndexingEnabled: async () => false,
  getPublishedBlogIds: async () => ["B-101", "B-102"],
  getNoindexKeys: async () => new Set(["about"]),
  ...over,
});

(async () => {
  // OFF
  let r = await handleSeoRequest("/robots.txt", store(), routes);
  assert.equal(r.body, "User-agent: *\nDisallow: /\n");
  assert.equal(r.headers["X-Robots-Tag"], "noindex, nofollow");
  r = await handleSeoRequest("/sitemap.xml", store(), routes);
  assert.equal(r.status, 404);
  assert.equal(r.headers["X-Robots-Tag"], "noindex, nofollow");
  // Store failure => OFF
  r = await handleSeoRequest("/robots.txt", store({ getIndexingEnabled: async () => { throw new Error("down"); } }), routes);
  assert.equal(r.body, "User-agent: *\nDisallow: /\n");
  // Non-boolean-true => OFF
  r = await handleSeoRequest("/robots.txt", store({ getIndexingEnabled: async () => "true" }), routes);
  assert.match(r.body, /Disallow: \/\n$/);

  // ON
  const on = store({ getIndexingEnabled: async () => true });
  r = await handleSeoRequest("/robots.txt", on, routes);
  assert.match(r.body, /Allow: \/\n/);
  assert.match(r.body, /Sitemap: https:\/\/multisarv.com\/sitemap.xml/);
  assert.equal(r.headers["X-Robots-Tag"], undefined);
  r = await handleSeoRequest("/sitemap.xml", on, routes);
  assert.equal(r.status, 200);
  assert.match(r.body, /<loc>https:\/\/multisarv.com\/blogs\/B-101<\/loc>/);
  assert.match(r.body, /<loc>https:\/\/multisarv.com\/blogs\/B-102<\/loc>/);
  assert.doesNotMatch(r.body, /\/about</); // pageSeo noindex excluded
  assert.doesNotMatch(r.body, /\/admin|\/privacy\//);
  // Unpublished blogs are never returned by the store, so never listed.
  console.log("seo.test.js: all assertions passed; sitemap URLs:", (r.body.match(/<loc>/g) || []).length);
})().catch((e) => { console.error(e); process.exit(1); });
