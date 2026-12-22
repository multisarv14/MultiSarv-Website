import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { SITE_NAME, SITE_URL, DEFAULT_TITLE, DEFAULT_DESCRIPTION, formatTitle } from "../seo";
import { fetchRemoteSeo, pageSeoKey, RemoteSeo } from "../lib/seoRemote";

interface SEOProps {
  title: string;
  description?: string;
  noindex?: boolean;
}

function setMeta(attr: "name" | "property", key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

function setCanonical(href: string) {
  let el = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!el) {
    el = document.createElement("link");
    el.setAttribute("rel", "canonical");
    document.head.appendChild(el);
  }
  el.setAttribute("href", href);
}

// Published SEO settings from the core admin panel, fetched once per visit.
// Indexing is ON only when siteSettings/main.indexingEnabled is true.
let remote: RemoteSeo | null = null;
let remoteLoad: Promise<RemoteSeo> | null = null;
function loadRemote() {
  remoteLoad ??= fetchRemoteSeo().then((r) => (remote = r));
  return remoteLoad;
}

export function useSEO({ title, description, noindex }: SEOProps) {
  const { pathname } = useLocation();

  useEffect(() => {
    let cancelled = false;
    const clean = pathname === "/" ? "/" : pathname.replace(/\/+$/, "");
    const url = `${SITE_URL}${clean}`;

    const apply = (r: RemoteSeo | null) => {
      const o = r?.pages[pageSeoKey(clean)];
      const fullTitle = o?.title ? formatTitle(o.title) : title ? formatTitle(title) : DEFAULT_TITLE;
      const desc = o?.description || description || DEFAULT_DESCRIPTION;
      document.title = fullTitle;
      setMeta("name", "description", desc);
      // Until the setting is known the prerendered robots tag stays; once known it decides.
      if (r) {
        const blocked = noindex || o?.noindex || !r.indexingEnabled;
        setMeta("name", "robots", blocked ? "noindex, nofollow" : "index, follow");
      } else if (noindex) {
        setMeta("name", "robots", "noindex, nofollow");
      }
      setMeta("property", "og:title", fullTitle);
      setMeta("property", "og:description", desc);
      setMeta("property", "og:url", url);
      setMeta("property", "og:site_name", SITE_NAME);
      setMeta("name", "twitter:title", fullTitle);
      setMeta("name", "twitter:description", desc);
      setCanonical(url);
    };

    apply(remote);
    if (!remote) loadRemote().then((r) => { if (!cancelled) apply(r); });
    return () => { cancelled = true; };
  }, [title, description, noindex, pathname]);
}
