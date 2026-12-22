// Consent-based GA4. Nothing is loaded or sent until the visitor accepts.
// Set VITE_GA_MEASUREMENT_ID at build time; without it analytics stays off.
const CONSENT_KEY = "msv-analytics-consent";
const GA_ID = (import.meta.env.VITE_GA_MEASUREMENT_ID as string | undefined)?.trim();

type Gtag = (...args: unknown[]) => void;
declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: Gtag;
  }
}

let loaded = false;

export const analyticsConfigured = Boolean(GA_ID);

export function getConsent(): "granted" | "denied" | null {
  try {
    const v = localStorage.getItem(CONSENT_KEY);
    return v === "granted" || v === "denied" ? v : null;
  } catch {
    return null;
  }
}

export function setConsent(value: "granted" | "denied") {
  try {
    localStorage.setItem(CONSENT_KEY, value);
  } catch {
    /* storage blocked: consent applies to this visit only */
  }
  if (value === "granted") loadAnalytics(true);
}

export function loadAnalytics(force = false) {
  if (loaded || !GA_ID) return;
  if (!force && getConsent() !== "granted") return;
  loaded = true;
  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag(..._args: unknown[]) {
    // gtag.js requires the real arguments object to be pushed.
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer!.push(arguments);
  };
  window.gtag("js", new Date());
  // Page views are sent manually on route change; no ad features or signals.
  window.gtag("config", GA_ID, {
    send_page_view: false,
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
    anonymize_ip: true,
  });
  const s = document.createElement("script");
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA_ID)}`;
  document.head.appendChild(s);
}

// Events never carry personal data: only fixed names and page paths.
export function trackEvent(name: string, params: Record<string, string> = {}) {
  if (!loaded || !window.gtag) return;
  window.gtag("event", name, params);
}

export function trackPageView(path: string) {
  trackEvent("page_view", { page_path: path, page_location: `${location.origin}${path}` });
}
