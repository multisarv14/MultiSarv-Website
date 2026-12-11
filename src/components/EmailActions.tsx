import React, { useState } from "react";
import { Mail, Copy, Check } from "lucide-react";

interface Props {
  to: string;
  subject: string;
  body: string;
  primaryLabel: string;
}

// Email buttons that work with or without a desktop mail app:
// Gmail compose (web), the default mail app (mailto:), and a manual fallback box.
export default function EmailActions({ to, subject, body, primaryLabel }: Props) {
  const [copied, setCopied] = useState(false);
  const s = encodeURIComponent(subject);
  const b = encodeURIComponent(body);
  const gmailHref = `https://mail.google.com/mail/?view=cm&fs=1&to=${to}&su=${s}&body=${b}`;
  const mailtoHref = `mailto:${to}?subject=${s}&body=${b}`;

  return (
    <>
      <div className="flex flex-col sm:flex-row gap-3">
        <a
          href={gmailHref}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white font-bold text-sm uppercase tracking-wider px-8 py-4 rounded-xl transition-all"
        >
          <Mail className="w-4 h-4" />
          <span>{primaryLabel}</span>
        </a>
        <a
          href={mailtoHref}
          className="inline-flex items-center justify-center gap-2 border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-200 font-semibold text-sm px-6 py-4 rounded-xl hover:border-blue-400 transition-all"
        >
          Open in my email app
        </a>
      </div>
      <div className="text-sm text-slate-700 dark:text-slate-300 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl p-4 space-y-2">
        <p>If the buttons do not work, send an email manually:</p>
        <p><span className="font-semibold">To:</span> {to}</p>
        <p><span className="font-semibold">Subject:</span> {subject}</p>
        <button
          type="button"
          onClick={async () => {
            try {
              await navigator.clipboard.writeText(to);
              setCopied(true);
              setTimeout(() => setCopied(false), 2000);
            } catch {
              // Clipboard unavailable; the address is shown above for manual copy.
            }
          }}
          className="inline-flex items-center gap-1.5 font-semibold text-blue-700 dark:text-cyan-400 hover:underline"
        >
          {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
          <span>{copied ? "Email copied" : "Copy email address"}</span>
        </button>
      </div>
    </>
  );
}
