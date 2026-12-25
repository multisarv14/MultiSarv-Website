// Site-wide settings and menus. Defaults ship with the site; when Firestore has
// published `siteSettings/main` and `navigation/main` documents (written by the
// core admin panel), they override the defaults field by field. Bad or missing
// data always falls back to the defaults, so the shell never renders empty.
import { SERVICES } from "../data/services";
import { INDUSTRIES } from "../data/industries";
import { ADDRESS_LINES, SITE_NAME, TAGLINE } from "../seo";

export interface NavLink { label: string; path: string }
export interface NavItem extends NavLink { children?: NavLink[]; allLabel?: string }
export interface FooterColumn { title: string; links: NavLink[] }
export interface SiteConfig {
  siteName: string;
  logoUrl: string | null; // null = bundled logo
  tagline: string;
  description: string;
  email: string;
  phone: string;
  address: string;
  social: NavLink[];
  announcement: { enabled: boolean; text: string; link: NavLink | null };
  header: NavItem[];
  footer: FooterColumn[];
}

const serviceLinks: NavLink[] = SERVICES.map((s) => ({ path: `/services/${s.id}`, label: s.name }));

export const DEFAULT_CONFIG: SiteConfig = {
  siteName: SITE_NAME,
  logoUrl: null,
  tagline: TAGLINE,
  description: "Custom software, mobile apps and cloud solutions for businesses in India.",
  email: "contact@multisarv.com",
  phone: "",
  address: ADDRESS_LINES.join(", "),
  social: [],
  announcement: { enabled: false, text: "", link: null },
  header: [
    { label: "Home", path: "/" },
    { label: "Industries", path: "/#industries" },
    { label: "Services", path: "/services", children: serviceLinks, allLabel: "All services" },
    {
      label: "Company", path: "/about",
      children: [{ path: "/about", label: "About Us" }, { path: "/investors", label: "Investors" }, { path: "/blogs", label: "Blogs" }],
    },
    { label: "Careers", path: "/careers" },
  ],
  footer: [
    { title: "Industries", links: INDUSTRIES.map((i) => ({ label: i.name, path: "/#industries" })) },
    {
      title: "Services",
      links: [...serviceLinks.slice(0, 6), { label: "All services →", path: "/services" }],
    },
    {
      title: "Company",
      links: [
        { label: "About Us", path: "/about" },
        { label: "Careers", path: "/careers" },
        { label: "Investors", path: "/investors" },
        { label: "Blogs", path: "/blogs" },
        { label: "Contact Us", path: "/contact" },
      ],
    },
  ],
};

// ---- sanitising (the data comes from an editor UI, never trust its shape) ----

const str = (v: unknown, max = 300): string | null =>
  typeof v === "string" && v.trim() ? v.trim().slice(0, max) : null;

export function safeHref(v: unknown, allowMail = true): string | null {
  const s = str(v, 500);
  if (!s) return null;
  if (s.startsWith("/") && !s.startsWith("//")) return s;
  if (/^https:\/\//i.test(s)) return s;
  if (allowMail && /^mailto:[^\s]+$/i.test(s)) return s;
  return null;
}

// Products and removed services must never show in the public menus or footer.
const FORBIDDEN_PATH = /^\/(products?|pricing|case-studies|services\/crm-custom)(\/|$)/i;

function link(v: any, allowMail = true): NavLink | null {
  const label = str(v?.label, 80);
  const path = safeHref(v?.path ?? v?.url ?? v?.href, allowMail);
  if (!label || !path || FORBIDDEN_PATH.test(path)) return null;
  return { label, path };
}

function links(v: unknown): NavLink[] {
  return Array.isArray(v) ? (v.map((x) => link(x)).filter(Boolean) as NavLink[]) : [];
}

export function stripLegalSuffix(s: string): string {
  return s.replace(/\s*Pvt\.?\s*Ltd\.?/gi, "").trim();
}

export function mergeConfig(settings: any, nav: any): SiteConfig {
  const c: SiteConfig = { ...DEFAULT_CONFIG };
  if (settings && typeof settings === "object") {
    c.siteName = stripLegalSuffix(str(settings.siteName, 60) ?? c.siteName) || c.siteName;
    const logo = safeHref(settings.logoUrl, false);
    if (logo) c.logoUrl = logo;
    c.tagline = str(settings.tagline, 120) ?? c.tagline;
    c.description = str(settings.description, 300) ?? c.description;
    const contact = settings.contact && typeof settings.contact === "object" ? settings.contact : settings;
    c.email = str(contact.email, 120) ?? c.email;
    c.phone = str(contact.phone, 40) ?? c.phone;
    c.address = str(contact.address, 300) ?? c.address;
    if (Array.isArray(settings.social)) {
      c.social = settings.social
        .map((x: any) => link(x, false))
        .filter((x: NavLink | null): x is NavLink => !!x && /^https:\/\//i.test(x.path));
    }
    const a = settings.announcement;
    if (a && typeof a === "object") {
      const text = str(a.text, 200);
      c.announcement = {
        enabled: a.enabled === true && !!text,
        text: text ?? "",
        link: link({ label: str(a.linkLabel, 40) ?? "Learn more", path: a.link ?? a.linkUrl }),
      };
    }
  }
  if (nav && typeof nav === "object") {
    const header = (Array.isArray(nav.header) ? nav.header : [])
      .map((x: any): NavItem | null => {
        const l = link(x);
        if (!l) return null;
        const children = links(x.children);
        return children.length ? { ...l, children, allLabel: str(x.allLabel, 40) ?? undefined } : l;
      })
      .filter(Boolean) as NavItem[];
    if (header.length) c.header = header;
    const footer = (Array.isArray(nav.footer) ? nav.footer : [])
      .map((x: any): FooterColumn | null => {
        const title = str(x?.title, 60);
        const l = links(x?.links);
        return title && l.length ? { title, links: l } : null;
      })
      .filter(Boolean) as FooterColumn[];
    if (footer.length) c.footer = footer;
  }
  return c;
}

// Loads the published documents. Firebase is imported lazily so it stays out of
// the main bundle; any failure (offline, rules, missing docs) keeps the defaults.
export async function fetchSiteConfig(): Promise<SiteConfig> {
  const [{ db }, { doc, getDoc }] = await Promise.all([import("./firebase"), import("firebase/firestore")]);
  const [s, n] = await Promise.all([getDoc(doc(db, "siteSettings", "main")), getDoc(doc(db, "navigation", "main"))]);
  return mergeConfig(s.exists() ? s.data() : null, n.exists() ? n.data() : null);
}
