import React, { useState } from "react";
import { Mail, Copy, Check } from "lucide-react";
import { useSEO } from "../hooks/useSEO";
import { PAGE_META } from "../seo";

const SUBJECT = "Internship application";
const BODY = [
  "Hello MultiSarv team,",
  "",
  "I would like to apply for an internship.",
  "",
  "Name:",
  "Course:",
  "Skills:",
  "",
  "I have attached my resume.",
].join("\n");

const APPLY_HREF = `mailto:contact@multisarv.com?subject=${encodeURIComponent(SUBJECT)}&body=${encodeURIComponent(BODY)}`;

const GMAIL_HREF = `https://mail.google.com/mail/?view=cm&fs=1&to=contact@multisarv.com&su=${encodeURIComponent(SUBJECT)}&body=${encodeURIComponent(BODY)}`;

export default function CareersPage() {
  useSEO(PAGE_META["/careers"]);
  const [copied, setCopied] = useState(false);

  return (
    <div>
      <section className="bg-slate-950 text-white py-16 sm:py-20 px-4">
        <div className="max-w-3xl mx-auto text-center space-y-4">
          <span className="text-cyan-300 font-mono font-bold text-xs uppercase tracking-widest">Careers</span>
          <h1 className="text-3xl sm:text-5xl font-display font-bold leading-tight">Join MultiSarv</h1>
          <p className="text-base sm:text-lg text-slate-300">Internship openings are available.</p>
        </div>
      </section>

      <section className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-10 space-y-6">
          <h2 className="text-2xl font-display font-bold text-slate-950 dark:text-white">How to apply</h2>
          <p className="text-base text-slate-700 dark:text-slate-300 leading-relaxed">
            Click Apply to send us an email at contact@multisarv.com with the subject "{SUBJECT}". Please include:
          </p>
          <ul className="list-disc ps-6 space-y-1 text-base text-slate-700 dark:text-slate-300">
            <li>Your name</li>
            <li>Your course</li>
            <li>Your skills</li>
            <li>Your resume (attached)</li>
          </ul>
          <div className="flex flex-col sm:flex-row gap-3">
            <a
              href={GMAIL_HREF}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white font-bold text-sm uppercase tracking-wider px-8 py-4 rounded-xl transition-all"
            >
              <Mail className="w-4 h-4" />
              <span>Apply</span>
            </a>
            <a
              href={APPLY_HREF}
              className="inline-flex items-center justify-center gap-2 border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-200 font-semibold text-sm px-6 py-4 rounded-xl hover:border-blue-400 transition-all"
            >
              Open in my email app
            </a>
          </div>
          <div className="text-sm text-slate-700 dark:text-slate-300 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl p-4 space-y-2">
            <p>If the buttons do not work, send an email manually:</p>
            <p><span className="font-semibold">To:</span> contact@multisarv.com</p>
            <p><span className="font-semibold">Subject:</span> {SUBJECT}</p>
            <button
              type="button"
              onClick={async () => {
                try {
                  await navigator.clipboard.writeText("contact@multisarv.com");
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
        </div>
      </section>
    </div>
  );
}
