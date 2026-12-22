// Pure request handler for /robots.txt and /sitemap.xml (no Firebase imports, so it can be
// tested with plain Node). `store` supplies the live data:
//   getIndexingEnabled(): Promise<boolean>   siteSettings/main.indexingEnabled
//   getPublishedBlogIds(): Promise<string[]> blogs where published !== false
//   getNoindexKeys(): Promise<Set<string>>   pageSeo/{key} documents with noindex = true
"use strict";

const SITE_URL = "https://multisarv.com";

const pageSeoKey = (route) => (route === "/" ? "home" : route.replace(/^\/+|\/+$/g, "").replace(/\//g, "__"));
const xmlEscape = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

async function handleSeoRequest(pathname, store, routes) {
  let enabled = false;
  try {
    enabled = (await store.getIndexingEnabled()) === true;
  } catch {
    enabled = false; // fail safe: unknown means OFF
  }
  const base = { "Cache-Control": "public, max-age=0, s-maxage=300" };

  if (pathname === "/robots.txt") {
    const body = enabled
      ? `User-agent: *\nAllow: /\nDisallow: /admin\n\nSitemap: ${SITE_URL}/sitemap.xml\n`
      : "User-agent: *\nDisallow: /\n";
    const headers = { ...base, "Content-Type": "text/plain; charset=utf-8" };
    if (!enabled) headers["X-Robots-Tag"] = "noindex, nofollow";
    return { status: 200, headers, body };
  }

  if (pathname === "/sitemap.xml") {
    if (!enabled) {
      // Indexing OFF: nothing to list.
      return { status: 404, headers: { ...base, "Content-Type": "text/plain; charset=utf-8", "X-Robots-Tag": "noindex, nofollow" }, body: "Not found\n" };
    }
    const noindex = await store.getNoindexKeys().catch(() => new Set());
    let blogIds = [];
    try { blogIds = await store.getPublishedBlogIds(); } catch { /* sitemap still lists static pages */ }
    const urls = [
      ...routes.filter((r) => !noindex.has(pageSeoKey(r))),
      ...blogIds.map((id) => `/blogs/${id}`).filter((r) => !noindex.has(pageSeoKey(r))),
    ];
    const today = new Date().toISOString().slice(0, 10);
    const body =
      `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
      urls.map((r) => `  <url><loc>${xmlEscape(SITE_URL + r)}</loc><lastmod>${today}</lastmod></url>`).join("\n") +
      `\n</urlset>\n`;
    return { status: 200, headers: { ...base, "Content-Type": "application/xml; charset=utf-8" }, body };
  }

  return { status: 404, headers: { "Content-Type": "text/plain; charset=utf-8" }, body: "Not found\n" };
}

module.exports = { handleSeoRequest, pageSeoKey };
