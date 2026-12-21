import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import {
  DEFAULT_SITE_CONTENT, SITE_DOC_KEYS, type SiteContent, type SiteDocKey,
  type ServiceItem, type IndustryItem,
} from "../data/siteContent";

const CACHE_KEY = "ms-site-content-v1";

type RawDocs = Partial<Record<SiteDocKey, unknown>>;

const isPlain = (v: unknown): v is Record<string, unknown> =>
  typeof v === "object" && v !== null && !Array.isArray(v);

// Overlay saved values on the defaults. Objects merge key by key; arrays and
// primitives from Firestore replace the default when their type matches.
export function mergeDefaults<T>(def: T, val: unknown): T {
  if (val === undefined || val === null) return def;
  if (Array.isArray(def)) return (Array.isArray(val) ? val : def) as T;
  if (isPlain(def)) {
    if (!isPlain(val)) return def;
    const out: Record<string, unknown> = { ...def };
    for (const k of Object.keys(val)) out[k] = k in def ? mergeDefaults((def as Record<string, unknown>)[k], val[k]) : val[k];
    return out as T;
  }
  return (typeof val === typeof def ? val : def) as T;
}

// Only allow http(s), mailto, tel and site-relative links from admin-entered URLs.
export function safeUrl(url: string | undefined): string {
  const u = (url ?? "").trim();
  if (!u) return "";
  if (u.startsWith("/") && !u.startsWith("//")) return u;
  return /^(https?:\/\/|mailto:|tel:)/i.test(u) ? u : "";
}

export const isExternal = (url: string) => /^(https?:)?\/\//i.test(url);

function build(raw: RawDocs): SiteContent {
  const out = { ...DEFAULT_SITE_CONTENT } as Record<string, unknown>;
  for (const k of SITE_DOC_KEYS) out[k] = mergeDefaults(DEFAULT_SITE_CONTENT[k], raw[k]);
  const c = out as unknown as SiteContent;
  // Sections added in a later release still show up for admins who saved an older order.
  const known = new Set(c.home.sections.map((s) => s.id));
  const missing = DEFAULT_SITE_CONTENT.home.sections.filter((s) => !known.has(s.id));
  if (missing.length) c.home = { ...c.home, sections: [...c.home.sections, ...missing] };
  return c;
}

function readCache(): RawDocs {
  try {
    if (typeof window === "undefined") return {};
    return JSON.parse(window.localStorage.getItem(CACHE_KEY) || "{}") as RawDocs;
  } catch {
    return {};
  }
}

interface Ctx { content: SiteContent; loaded: boolean }
const SiteContentContext = createContext<Ctx>({ content: DEFAULT_SITE_CONTENT, loaded: false });

export function SiteContentProvider({ children }: { children: React.ReactNode }) {
  const [raw, setRaw] = useState<RawDocs>(readCache);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    let unsub: (() => void) | undefined;
    let cancelled = false;
    // Firebase is loaded on demand so it stays out of the first-paint bundle.
    Promise.all([import("../lib/firebase"), import("firebase/firestore")]).then(([{ db }, { collection, onSnapshot }]) => {
      if (cancelled) return;
      unsub = onSnapshot(
        collection(db, "siteContent"),
        (snap) => {
          const next: RawDocs = {};
          snap.forEach((d) => {
            if ((SITE_DOC_KEYS as string[]).includes(d.id)) next[d.id as SiteDocKey] = d.data().data;
          });
          setRaw(next);
          setLoaded(true);
          try { window.localStorage.setItem(CACHE_KEY, JSON.stringify(next)); } catch { /* storage full or blocked */ }
        },
        (err) => { console.error("Site content sync failed:", err); setLoaded(true); },
      );
    }).catch((err) => console.error("Site content load failed:", err));
    return () => { cancelled = true; unsub?.(); };
  }, []);

  const content = useMemo(() => build(raw), [raw]);

  // Favicon from admin settings; the bundled one stays when empty.
  const favicon = safeUrl(content.settings.faviconUrl);
  useEffect(() => {
    if (!favicon) return;
    let el = document.head.querySelector<HTMLLinkElement>('link[data-site-favicon]');
    if (!el) {
      el = document.createElement("link");
      el.rel = "icon";
      el.setAttribute("data-site-favicon", "1");
      document.head.appendChild(el);
    }
    el.href = favicon;
  }, [favicon]);

  return <SiteContentContext.Provider value={{ content, loaded }}>{children}</SiteContentContext.Provider>;
}

export function useSiteContent() {
  return useContext(SiteContentContext);
}

const byOrder = <T extends { order: number }>(a: T, b: T) => (a.order ?? 0) - (b.order ?? 0);

// Active (visible) items only, in display order.
export function useServices(): ServiceItem[] {
  const { content } = useSiteContent();
  return useMemo(() => content.services.items.filter((s) => s.active !== false).sort(byOrder), [content.services]);
}

export function useIndustries(): IndustryItem[] {
  const { content } = useSiteContent();
  return useMemo(() => content.industries.items.filter((s) => s.active !== false).sort(byOrder), [content.industries]);
}
