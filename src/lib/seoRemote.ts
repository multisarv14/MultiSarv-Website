// Reads the published SEO data written by the core admin panel, over the public
// Firestore REST API (no SDK, so it is cheap to load on every page and also works
// in Node at build time). Public read rules cover these documents:
//   siteSettings/main  { indexingEnabled: boolean }          <- the owner's switch in core
//   pageSeo/{key}      { title, description, noindex }       <- per-page CMS fields (W16)
//                      key = route without the leading slash, "/" inside it replaced
//                      by "__", home = "home" (e.g. "services", "services__soft-dev")
//   blogs/{id}         { title, metaDescription, published, ... }
// Any failure falls back to the safe default: indexing OFF, built-in titles.
import firebaseConfig from "../../firebase-applet-config.json";

export interface RemotePageSeo { title?: string; description?: string; noindex?: boolean }
export interface RemoteBlog { id: string; title: string; description: string }
export interface RemoteSeo {
  indexingEnabled: boolean;
  pages: Record<string, RemotePageSeo>;
}

export const pageSeoKey = (route: string) =>
  route === "/" ? "home" : route.replace(/^\/+|\/+$/g, "").replace(/\//g, "__");

type FsValue = Record<string, any>;

function decode(v: FsValue): any {
  if ("stringValue" in v) return v.stringValue;
  if ("booleanValue" in v) return v.booleanValue;
  if ("integerValue" in v) return Number(v.integerValue);
  if ("doubleValue" in v) return v.doubleValue;
  if ("nullValue" in v) return null;
  if ("arrayValue" in v) return (v.arrayValue.values ?? []).map(decode);
  if ("mapValue" in v) return decodeFields(v.mapValue.fields ?? {});
  return undefined;
}
function decodeFields(f: Record<string, FsValue>): Record<string, any> {
  return Object.fromEntries(Object.entries(f).map(([k, v]) => [k, decode(v)]));
}

const str = (v: unknown, max: number) => (typeof v === "string" && v.trim() ? v.trim().slice(0, max) : undefined);

function base(root?: string) {
  const { projectId, firestoreDatabaseId } = firebaseConfig as { projectId: string; firestoreDatabaseId: string };
  return `${root ?? "https://firestore.googleapis.com"}/v1/projects/${projectId}/databases/${firestoreDatabaseId}/documents`;
}

async function listAll(collection: string, root?: string): Promise<{ id: string; data: Record<string, any> }[]> {
  const out: { id: string; data: Record<string, any> }[] = [];
  let token = "";
  do {
    const res = await fetch(`${base(root)}/${collection}?pageSize=300${token ? `&pageToken=${encodeURIComponent(token)}` : ""}`);
    if (!res.ok) throw new Error(`${collection}: HTTP ${res.status}`);
    const json = await res.json();
    for (const d of json.documents ?? []) out.push({ id: String(d.name).split("/").pop()!, data: decodeFields(d.fields ?? {}) });
    token = json.nextPageToken ?? "";
  } while (token);
  return out;
}

// Indexing is ON only when siteSettings/main.indexingEnabled is exactly true.
export async function fetchRemoteSeo(root?: string): Promise<RemoteSeo> {
  let indexingEnabled = false;
  try {
    const res = await fetch(`${base(root)}/siteSettings/main`);
    if (res.ok) indexingEnabled = decodeFields((await res.json()).fields ?? {}).indexingEnabled === true;
  } catch { /* stay OFF */ }
  const pages: Record<string, RemotePageSeo> = {};
  try {
    for (const { id, data } of await listAll("pageSeo", root)) {
      pages[id] = { title: str(data.title, 120), description: str(data.description, 300), noindex: data.noindex === true };
    }
  } catch { /* built-in titles */ }
  return { indexingEnabled, pages };
}

export async function fetchPublishedBlogs(root?: string): Promise<RemoteBlog[]> {
  try {
    return (await listAll("blogs", root))
      .filter(({ data }) => data.published !== false)
      .map(({ id, data }) => ({ id, title: str(data.title, 120) ?? id, description: str(data.metaDescription, 300) ?? str(data.snippet, 300) ?? "" }))
      .filter((b) => /^[A-Za-z0-9_-]{1,64}$/.test(b.id));
  } catch {
    return [];
  }
}
