// Shared SEO constants. Also imported by scripts/prerender.mjs at build time,
// so keep this file free of browser-only code.
export const SITE_NAME = "MultiSarv";
export const SITE_URL = "https://multisarv.com";
// Search indexing is OFF until the owner approves launch in writing. To switch it
// on, set this to true and remove the X-Robots-Tag header in firebase.json.
export const ALLOW_SEARCH_ENGINES: boolean = false;
export const robotsContent = (noindex?: boolean) =>
  ALLOW_SEARCH_ENGINES && !noindex ? "index, follow" : "noindex, nofollow";
export const TAGLINE = "Innovate. Integrate. Inspire.";
export const DEFAULT_TITLE = `${SITE_NAME} | ${TAGLINE}`;
export const DEFAULT_DESCRIPTION =
  "MultiSarv builds custom software, mobile apps and cloud solutions for businesses in India. Based in Pune, Maharashtra.";

// Registered office. Keep in sync with the JSON-LD block in index.html.
export const ADDRESS_LINES = [
  "3rd Floor, Above Rohit Coffee",
  "182 Kasba Peth, Near Shanivarwada",
  "Chhatrapati Shivaji Road",
  "Pune 411011",
];

export function formatTitle(title: string) {
  return title.includes(SITE_NAME) ? title : `${title} | ${SITE_NAME}`;
}

export interface PageMeta {
  title: string;
  description: string;
  noindex?: boolean;
}

// Static route metadata. The keys are route paths.
export const PAGE_META: Record<string, PageMeta> = {
  "/": {
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
  },
  "/services": {
    title: "Services — Custom Software, Mobile Apps & Cloud",
    description: "MultiSarv offers custom software development, mobile apps, CRM development, AI integration, business automation, SaaS development, digital transformation and cloud solutions.",
  },
  "/about": {
    title: "About MultiSarv — Mission & Vision",
    description: "Learn about MultiSarv's mission to bring reliable, affordable software to businesses in India.",
  },
  "/careers": {
    title: "Careers — Internships at MultiSarv",
    description: "Internship openings are available at MultiSarv. Apply by email to hr@multisarv.com.",
  },
  "/investors": {
    title: "Investors — MultiSarv",
    description: "For investor enquiries, contact MultiSarv at investor@multisarv.com.",
  },
  "/blogs": {
    title: "Blogs — MultiSarv Knowledge Base",
    description: "Articles from MultiSarv on cloud technology, business automation, security and software strategy.",
  },
  "/contact": {
    title: "Contact Us — MultiSarv",
    description: "Contact MultiSarv about a custom software project. Email contact@multisarv.com or visit our office in Kasba Peth, Pune.",
  },
  "/privacy": {
    title: "Privacy & Cookies Policies",
    description: "Review MultiSarv's privacy practices and cookies policy.",
  },
  "/admin": {
    title: "Admin Dashboard",
    description: "MultiSarv administration.",
    noindex: true,
  },
};

export const NOT_FOUND_META: PageMeta = {
  title: "Page Not Found",
  description: "The page you are looking for does not exist.",
  noindex: true,
};

export function serviceMeta(s: { name: string; shortDesc: string }): PageMeta {
  return { title: `${s.name} — MultiSarv Services`, description: s.shortDesc };
}

// Per-app privacy policies stay reachable (published apps link to them) but are
// kept out of search results and the sitemap.
export function privacyMeta(p: { name: string }): PageMeta {
  return {
    title: `${p.name} — Privacy Policy`,
    description: `Read the privacy policy for ${p.name} by MultiSarv.`,
    noindex: true,
  };
}
