// Site theme: accent / primary / background / text colours live in Firestore
// siteSettings/theme (written by the core admin panel) and are exposed as CSS variables
// (see :root in index.css). This file avoids the Firebase SDK on purpose: it reads the
// document through the Firestore REST API so the main bundle stays small.
import firebaseConfig from "../../firebase-applet-config.json";

export interface ThemeSettings {
  accent: string;
  primary: string;
  background: string;
  text: string;
}

export const DEFAULT_THEME: ThemeSettings = {
  accent: "#1d4ed8",
  primary: "#0b1b3a",
  background: "#ffffff",
  text: "#0b1b3a",
};

const CACHE_KEY = "ms-theme-v1";
const HEX = /^#[0-9a-fA-F]{6}$/;

function luminance(hex: string) {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

export function contrastRatio(a: string, b: string) {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

/** Keeps only valid #rrggbb values (also stops CSS injection); anything else falls back to the default. */
export function sanitizeTheme(input: unknown): ThemeSettings {
  const src = (input && typeof input === "object" ? input : {}) as Record<string, unknown>;
  const pick = (k: keyof ThemeSettings) =>
    typeof src[k] === "string" && HEX.test(src[k] as string) ? (src[k] as string).toLowerCase() : DEFAULT_THEME[k];
  return { accent: pick("accent"), primary: pick("primary"), background: pick("background"), text: pick("text") };
}

export function applyTheme(theme: ThemeSettings) {
  const root = document.documentElement.style;
  root.setProperty("--accent", theme.accent);
  // Text on top of the accent: white or navy, whichever has more contrast.
  root.setProperty("--accent-contrast", contrastRatio(theme.accent, "#ffffff") >= contrastRatio(theme.accent, "#0b1b3a") ? "#ffffff" : "#0b1b3a");
  root.setProperty("--primary", theme.primary);
  root.setProperty("--background", theme.background);
  root.setProperty("--text", theme.text);
}

/** Apply the last known theme synchronously (no flash), then refresh it from Firestore. */
export function initTheme() {
  try {
    const cached = localStorage.getItem(CACHE_KEY);
    if (cached) applyTheme(sanitizeTheme(JSON.parse(cached)));
  } catch { /* ignore broken cache */ }

  const { projectId, apiKey, firestoreDatabaseId } = firebaseConfig as { projectId: string; apiKey: string; firestoreDatabaseId?: string };
  const db = firestoreDatabaseId || "(default)";
  const url = `https://firestore.googleapis.com/v1/projects/${projectId}/databases/${encodeURIComponent(db)}/documents/siteSettings/theme?key=${encodeURIComponent(apiKey)}`;
  fetch(url)
    .then((r) => (r.ok ? r.json() : null))
    .then((doc) => {
      if (!doc?.fields) return; // doc missing: keep defaults
      // The doc is either { theme: { mapValue } } or the colours at top level.
      const f = doc.fields.theme?.mapValue?.fields ?? doc.fields;
      const raw: Record<string, string> = {};
      for (const k of ["accent", "primary", "background", "text"]) raw[k] = f[k]?.stringValue;
      const theme = sanitizeTheme(raw);
      applyTheme(theme);
      try { localStorage.setItem(CACHE_KEY, JSON.stringify(theme)); } catch { /* storage full/blocked */ }
    })
    .catch(() => { /* offline or rules not deployed: defaults stay */ });
}
