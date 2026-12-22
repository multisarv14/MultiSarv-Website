// Runs the prerender step against a mock Firestore REST server, once with indexing ON
// and once with it OFF, and checks meta tags, X-Robots-Tag in firebase.json, blog
// pages and CMS title overrides. Run after `npm run build`: node scripts/test-prerender.mjs
import http from "node:http";
import { spawn } from "node:child_process";
import { readFile } from "node:fs/promises";
import assert from "node:assert/strict";

const s = (v) => ({ stringValue: v });
const docs = (indexing) => ({
  "/siteSettings/main": { fields: { indexingEnabled: { booleanValue: indexing } } },
});
const lists = {
  "/pageSeo": { documents: [
    { name: "x/pageSeo/about", fields: { title: s("About us (CMS)"), description: s("CMS about description") } },
    { name: "x/pageSeo/careers", fields: { noindex: { booleanValue: true } } },
  ] },
  "/blogs": { documents: [
    { name: "x/blogs/B-201", fields: { title: s("Published post"), metaDescription: s("Post meta"), published: { booleanValue: true } } },
    { name: "x/blogs/B-202", fields: { title: s("Draft post"), published: { booleanValue: false } } },
  ] },
};

async function run(indexing) {
  const server = http.createServer((req, res) => {
    const p = req.url.split("?")[0].replace(/^.*\/documents/, "");
    const body = docs(indexing)[p] ?? lists[p];
    res.writeHead(body ? 200 : 404, { "content-type": "application/json" });
    res.end(JSON.stringify(body ?? {}));
  });
  await new Promise((r) => server.listen(0, r));
  const root = `http://127.0.0.1:${server.address().port}`;
  // Async spawn: spawnSync would block this process and the mock server with it.
  const out = await new Promise((resolve) => {
    const c = spawn("node", ["scripts/prerender.mjs"], { env: { ...process.env, FIRESTORE_REST_ROOT: root } });
    let stdout = "", stderr = "";
    c.stdout.on("data", (d) => (stdout += d));
    c.stderr.on("data", (d) => (stderr += d));
    c.on("close", (status) => resolve({ status, stdout, stderr }));
  });
  server.close();
  assert.equal(out.status, 0, out.stderr);
  console.log(`[indexing ${indexing ? "ON" : "OFF"}]`, out.stdout.trim());
  const html = (f) => readFile(`dist/${f}`, "utf8");
  const fb = await readFile("firebase.json", "utf8");
  JSON.parse(fb);
  const home = await html("index.html");
  const about = await html("about.html");
  const careers = await html("careers.html");
  const post = await html("blogs/B-201.html");
  assert.match(about, /<title>About us \(CMS\) \| MultiSarv<\/title>/);
  assert.match(about, /content="CMS about description"/);
  assert.match(post, /<title>Published post \| MultiSarv<\/title>/);
  await assert.rejects(html("blogs/B-202.html"));
  assert.match(careers, /noindex, nofollow/); // pageSeo noindex
  if (indexing) {
    assert.match(home, /<meta name="robots" content="index, follow" \/>/);
    assert.match(about, /<meta name="robots" content="index, follow" \/>/);
    assert.doesNotMatch(fb, /X-Robots-Tag/);
  } else {
    assert.match(home, /<meta name="robots" content="noindex, nofollow" \/>/);
    assert.match(post, /<meta name="robots" content="noindex, nofollow" \/>/);
    assert.match(fb, /"X-Robots-Tag", "value": "noindex, nofollow"/);
  }
}

await run(true);
await run(false);
console.log("test-prerender: all assertions passed");
