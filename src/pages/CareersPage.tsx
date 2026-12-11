import React from "react";
import { Mail } from "lucide-react";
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

export default function CareersPage() {
  useSEO(PAGE_META["/careers"]);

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
          <a
            href={APPLY_HREF}
            className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white font-bold text-sm uppercase tracking-wider px-8 py-4 rounded-xl transition-all"
          >
            <Mail className="w-4 h-4" />
            <span>Apply</span>
          </a>
        </div>
      </section>
    </div>
  );
}
