import React from "react";
import EmailActions from "../components/EmailActions";
import { useSEO } from "../hooks/useSEO";
import { PAGE_META } from "../seo";

const TO = "investor@multisarv.com";
const SUBJECT = "Investor enquiry";
const BODY = [
  "Hello MultiSarv team,",
  "",
  "I would like to get in touch regarding an investor enquiry.",
  "",
  "Name:",
  "Organisation:",
  "Message:",
].join("\n");

export default function InvestorsPage() {
  useSEO(PAGE_META["/investors"]);

  return (
    <div>
      <section className="bg-slate-950 text-white py-16 sm:py-20 px-4">
        <div className="max-w-3xl mx-auto text-center space-y-4">
          <span className="text-cyan-300 font-mono font-bold text-xs uppercase tracking-widest">Investors</span>
          <h1 className="text-3xl sm:text-5xl font-display font-bold leading-tight">Investor relations</h1>
          <p className="text-base sm:text-lg text-slate-300">For investor enquiries, please get in touch with us.</p>
        </div>
      </section>

      <section className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-10 space-y-6">
          <h2 className="text-2xl font-display font-bold text-slate-950 dark:text-white">Contact our investor team</h2>
          <p className="text-base text-slate-700 dark:text-slate-300 leading-relaxed">
            Write to <a href={`mailto:${TO}`} className="font-semibold text-blue-700 dark:text-cyan-400 hover:underline">{TO}</a> and we will respond to your enquiry.
          </p>
          <EmailActions to={TO} subject={SUBJECT} body={BODY} primaryLabel="Email investor team" />
        </div>
      </section>
    </div>
  );
}
