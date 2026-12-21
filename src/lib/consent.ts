// Cookie consent. Essential cookies only until the visitor accepts analytics.
// The choice is kept in localStorage and can be changed from the footer.
// Nothing from Google Analytics is imported or loaded before "granted".
import firebaseConfig from "../../firebase-applet-config.json";

export type Consent = "granted" | "denied" | null;

const KEY = "ms_consent_v1";
const CHANGE = "ms:consent-change";
export const OPEN_PREFS = "ms:consent-open";

export function getConsent(): Consent {
  try {
    const v = localStorage.getItem(KEY);
    return v === "granted" || v === "denied" ? v : null;
  } catch {
    return null; // storage blocked: behave as "not chosen" and never load analytics
  }
}

export function setConsent(value: "granted" | "denied") {
  try { localStorage.setItem(KEY, value); } catch { /* ignore */ }
  window.dispatchEvent(new Event(CHANGE));
}

export function onConsentChange(cb: () => void) {
  window.addEventListener(CHANGE, cb);
  return () => window.removeEventListener(CHANGE, cb);
}

export function openConsentPreferences() {
  window.dispatchEvent(new Event(OPEN_PREFS));
}

let analyticsLoaded = false;
const measurementId: string | undefined = (firebaseConfig as { measurementId?: string }).measurementId;

// Applies the saved choice: loads analytics after "granted", switches it off after "denied".
export async function applyConsent() {
  const consent = getConsent();
  if (!measurementId) return;
  if (consent === "granted") {
    const { app } = await import("./firebase");
    const { getAnalytics, isSupported, setAnalyticsCollectionEnabled } = await import("firebase/analytics");
    if (!(await isSupported())) return;
    (window as any)[`ga-disable-${measurementId}`] = false;
    const analytics = getAnalytics(app);
    setAnalyticsCollectionEnabled(analytics, true);
    analyticsLoaded = true;
  } else if (analyticsLoaded) {
    (window as any)[`ga-disable-${measurementId}`] = true;
    const { app } = await import("./firebase");
    const { getAnalytics, setAnalyticsCollectionEnabled } = await import("firebase/analytics");
    setAnalyticsCollectionEnabled(getAnalytics(app), false);
  }
}
