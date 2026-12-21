import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { OPEN_PREFS, applyConsent, getConsent, setConsent } from "../lib/consent";

export default function ConsentBanner() {
  const [open, setOpen] = useState(false);
  const firstBtn = useRef<HTMLButtonElement>(null);
  const reopened = useRef(false);

  useEffect(() => {
    applyConsent().catch(() => {});
    if (getConsent() === null) setOpen(true);
    const reopen = () => { reopened.current = true; setOpen(true); };
    window.addEventListener(OPEN_PREFS, reopen);
    return () => window.removeEventListener(OPEN_PREFS, reopen);
  }, []);

  useEffect(() => {
    if (open && reopened.current) firstBtn.current?.focus();
  }, [open]);

  if (!open) return null;

  const choose = (v: "granted" | "denied") => {
    setConsent(v);
    applyConsent().catch(() => {});
    setOpen(false);
  };

  return (
    <div
      role="dialog"
      aria-modal="false"
      aria-labelledby="consent-title"
      className="fixed inset-x-0 bottom-0 z-[60] p-3 sm:p-4"
      onKeyDown={(e) => { if (e.key === "Escape" && getConsent() !== null) setOpen(false); }}
    >
      <div className="max-w-3xl mx-auto bg-slate-900 text-slate-100 border border-slate-700 rounded-2xl shadow-2xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center gap-4">
        <div className="text-sm leading-relaxed">
          <p id="consent-title" className="font-display font-bold text-white mb-1">Cookies</p>
          <p>
            We use essential cookies to run this site. With your permission we also use analytics to understand how it is used.
            You can change your choice at any time from the footer.{" "}
            <Link to="/privacy" className="text-cyan-300 underline">Privacy &amp; Cookies Policies</Link>
          </p>
        </div>
        <div className="flex flex-col-reverse min-[400px]:flex-row gap-2 shrink-0">
          <button
            ref={firstBtn}
            type="button"
            onClick={() => choose("denied")}
            className="px-4 py-2.5 rounded-lg border border-slate-500 text-sm font-semibold hover:bg-slate-800"
          >
            Essential only
          </button>
          <button
            type="button"
            onClick={() => choose("granted")}
            className="px-4 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-sm font-bold"
          >
            Accept analytics
          </button>
        </div>
      </div>
    </div>
  );
}
