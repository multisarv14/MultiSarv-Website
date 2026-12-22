import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { analyticsConfigured, getConsent, loadAnalytics, setConsent, trackEvent, trackPageView } from "../lib/analytics";

// Asks for analytics consent; tracks page views and CTA clicks only once granted.
export default function ConsentBanner() {
  const [choice, setChoice] = useState(getConsent());
  const { pathname } = useLocation();

  useEffect(() => { loadAnalytics(); }, []);

  useEffect(() => {
    if (choice === "granted") trackPageView(pathname);
  }, [pathname, choice]);

  // CTA clicks: any element marked data-cta="name", or a link to /contact.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const el = (e.target as HTMLElement | null)?.closest<HTMLElement>("[data-cta], a[href^='/contact']");
      if (!el) return;
      trackEvent("cta_click", { cta: el.dataset.cta || "contact_link", page_path: location.pathname });
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  if (!analyticsConfigured || choice) return null;

  const decide = (v: "granted" | "denied") => { setConsent(v); setChoice(v); };

  return (
    <div role="dialog" aria-label="Analytics consent" className="fixed bottom-4 left-4 right-4 sm:left-auto sm:max-w-md z-50 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-4 shadow-xl text-sm text-slate-700 dark:text-slate-200">
      <p>
        We use anonymous analytics to understand how the site is used. It is switched on only if you accept.{" "}
        <Link to="/privacy" className="underline">Privacy &amp; Cookies</Link>
      </p>
      <div className="mt-3 flex gap-2 justify-end">
        <button type="button" onClick={() => decide("denied")} className="px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-600">Decline</button>
        <button type="button" onClick={() => decide("granted")} className="px-4 py-2 rounded-lg bg-blue-600 text-white font-semibold">Accept</button>
      </div>
    </div>
  );
}
