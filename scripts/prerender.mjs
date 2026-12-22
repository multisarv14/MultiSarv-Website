// Post-build step: writes one HTML file per route with the right <title>,
// description, canonical and Open Graph tags, plus sitemap.xml and 404.html.
// Firebase Hosting (cleanUrls) serves dist/services/soft-dev.html at
// /services/soft-dev, and 404.html (with a real 404 status) for anything else.
import { build } from "esbuild";
import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dist = path.join(root, "dist");

// Bundle the route data (seo.ts + master-data.ts) so Node can import it.
const result = await build({
  stdin: {
    contents: `
      export * from "./src/seo";
      export { ALL_PRODUCTS } from "./src/data/master-data";
      export { SERVICES } from "./src/data/services";
      export { fetchRemoteSeo, fetchPublishedBlogs, pageSeoKey } from "./src/lib/seoRemote";
    `,
    resolveDir: root,
    loader: "ts",
  },
  bundle: true,
  platform: "node",
  format: "esm",
  write: false,
  loader: { ".webp": "empty", ".png": "empty", ".jpg": "empty", ".jpeg": "empty" },
  logLevel: "silent",
});
const tmpFile = path.join(dist, ".route-data.mjs");
await writeFile(tmpFile, result.outputFiles[0].text);
const data = await import(pathToFileURL(tmpFile).href);
await rm(tmpFile);

const { SITE_URL, PAGE_META, NOT_FOUND_META, formatTitle, serviceMeta, privacyMeta, ALL_PRODUCTS, SERVICES,
  fetchRemoteSeo, fetchPublishedBlogs, pageSeoKey } = data;

// Published SEO data (siteSettings/main.indexingEnabled, pageSeo/*, blogs/*).
// Any failure means indexing OFF and built-in titles. FIRESTORE_REST_ROOT is only for tests.
const restRoot = process.env.FIRESTORE_REST_ROOT || undefined;
const remote = await fetchRemoteSeo(restRoot);
const blogs = await fetchPublishedBlogs(restRoot);
const indexing = remote.indexingEnabled === true;

const routes = [
  ...Object.entries(PAGE_META).map(([route, meta]) => ({ route, meta })),
  ...SERVICES.map((s) => ({ route: `/services/${s.id}`, meta: serviceMeta(s) })),
  ...ALL_PRODUCTS.map((p) => ({ route: `/privacy/${p.id}`, meta: privacyMeta(p) })),
  ...blogs.map((b) => ({ route: `/blogs/${b.id}`, meta: { title: b.title, description: b.description || PAGE_META["/blogs"].description } })),
].map(({ route, meta }) => {
  // CMS (pageSeo/{key}) overrides the built-in title, description and noindex.
  const o = remote.pages[pageSeoKey(route)] || {};
  return { route, meta: { ...meta, title: o.title || meta.title, description: o.description || meta.description, noindex: meta.noindex || o.noindex === true } };
});

const template = await readFile(path.join(dist, "index.html"), "utf8");

const escape = (s) =>
  s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

function replaceOnce(html, pattern, replacement) {
  if (!pattern.test(html)) throw new Error(`prerender: pattern not found in index.html: ${pattern}`);
  return html.replace(pattern, replacement);
}

function render({ title, description, noindex: pageNoindex }, url) {
  const noindex = pageNoindex || !indexing;
  const t = escape(formatTitle(title));
  const d = escape(description);
  let html = template;
  html = replaceOnce(html, /<title>[^<]*<\/title>/, `<title>${t}</title>`);
  html = replaceOnce(html, /<meta name="description" content="[^"]*" \/>/, `<meta name="description" content="${d}" />`);
  html = replaceOnce(html, /<meta name="robots" content="[^"]*" \/>/, `<meta name="robots" content="${noindex ? "noindex, nofollow" : "index, follow"}" />`);
  html = replaceOnce(html, /<meta property="og:title" content="[^"]*" \/>/, `<meta property="og:title" content="${t}" />`);
  html = replaceOnce(html, /<meta property="og:description" content="[^"]*" \/>/, `<meta property="og:description" content="${d}" />`);
  html = replaceOnce(html, /<meta name="twitter:title" content="[^"]*" \/>/, `<meta name="twitter:title" content="${t}" />`);
  html = replaceOnce(html, /<meta name="twitter:description" content="[^"]*" \/>/, `<meta name="twitter:description" content="${d}" />`);
  if (url) {
    html = replaceOnce(html, /<link rel="canonical" href="[^"]*" \/>/, `<link rel="canonical" href="${url}" />`);
    html = replaceOnce(html, /<meta property="og:url" content="[^"]*" \/>/, `<meta property="og:url" content="${url}" />`);
  } else {
    html = replaceOnce(html, /\s*<link rel="canonical" href="[^"]*" \/>/, "");
  }
  return html;
}

for (const { route, meta } of routes) {
  const url = route === "/" ? `${SITE_URL}/` : `${SITE_URL}${route}`;
  const file = route === "/" ? "index.html" : `${route.slice(1)}.html`;
  const out = path.join(dist, file);
  await mkdir(path.dirname(out), { recursive: true });
  await writeFile(out, render(meta, url));
}

await writeFile(path.join(dist, "404.html"), render(NOT_FOUND_META, null));

// robots.txt and sitemap.xml are NOT static files: Firebase Hosting rewrites them to the
// `seo` Cloud Function (functions/index.js), which reads siteSettings/main on every
// request. This list is the function's set of built-in indexable routes.
await writeFile(
  path.join(root, "functions", "routes.json"),
  JSON.stringify(routes.filter(({ meta, route }) => !meta.noindex && !route.startsWith("/blogs/")).map(({ route }) => route), null, 2) + "\n",
);

// X-Robots-Tag response header for every file: present while indexing is OFF, removed
// while ON. firebase.json is committed in the OFF state (fail-safe).
const fbPath = path.join(root, "firebase.json");
const robotsHeader = /,\s*\{ "key": "X-Robots-Tag", "value": "[^"]*" \}/;
const frameHeader = /(\{ "key": "X-Frame-Options", "value": "[^"]*" \})/;
let fbText = (await readFile(fbPath, "utf8")).replace(robotsHeader, "");
if (!indexing) fbText = fbText.replace(frameHeader, '$1,\n          { "key": "X-Robots-Tag", "value": "noindex, nofollow" }');
JSON.parse(fbText); // never write an invalid firebase.json
await writeFile(fbPath, fbText);

console.log(`prerender: wrote ${routes.length} pages (${blogs.length} blog posts) and 404.html; indexing ${indexing ? "ON (X-Robots-Tag removed)" : "OFF (noindex meta + X-Robots-Tag)"}`);
