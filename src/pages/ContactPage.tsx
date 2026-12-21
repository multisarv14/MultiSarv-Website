import React, { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { Send, Mail, MapPin, Phone, CheckCircle, AlertCircle, RefreshCw } from "lucide-react";
import { useSEO } from "../hooks/useSEO";
import { PAGE_META, ADDRESS_LINES } from "../seo";
import { INDUSTRIES } from "../data/industries";
import { submitLead, getFormOptions, type FormOptions } from "../lib/leads";

type Mode = "contact" | "early_access";
const EMPTY = { name: "", email: "", phone: "", interest: "", message: "", consent: false, website: "" };
const INPUT = "w-full bg-slate-50 dark:bg-slate-950 border border-slate-100 dark:border-slate-800 rounded-xl px-4 py-3 placeholder:text-slate-400 text-sm outline-none focus:border-cyan-500 text-slate-900 dark:text-white transition-all";
const LABEL = "text-xs font-mono tracking-wider text-slate-600 dark:text-slate-400 block font-bold uppercase";

export default function ContactPage() {
  useSEO(PAGE_META["/contact"]);

  const [searchParams] = useSearchParams();
  const interestParam = searchParams.get("product") || searchParams.get("service");
  const initialMessage = interestParam ? `I'm interested in ${interestParam.slice(0, 100)}. ` : "";

  const [mode, setMode] = useState<Mode>(searchParams.get("early") ? "early_access" : "contact");
  const [form, setForm] = useState({ ...EMPTY, message: initialMessage });
  const [options, setOptions] = useState<FormOptions | null>(null);
  const [status, setStatus] = useState<{ loading: boolean; success: boolean; error: string | null }>({
    loading: false, success: false, error: null
  });

  // Domains (dropdown) and contact details come from the backend; built-in values are the fallback.
  useEffect(() => {
    getFormOptions().then(setOptions).catch(() => setOptions(null));
  }, []);
  const domains = options?.domains?.length ? options.domains : INDUSTRIES.map((i) => i.name);
  const email = options?.contact?.email || "contact@multisarv.com";
  const phone = options?.contact?.phone || null;
  const address = options?.contact?.address || ADDRESS_LINES.join(", ");

  const fail = (error: string) => setStatus({ loading: false, success: false, error });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim()) return fail("Please tell us your name.");
    if (!form.email.trim()) return fail("Please enter your email address.");
    if (mode === "contact" && !form.message.trim()) return fail("Please write a short message so we know how to help.");
    if (mode === "early_access" && !form.interest) return fail("Please choose the area you are interested in.");
    if (mode === "early_access" && !form.consent) return fail("Please tick the consent box so we can contact you.");

    setStatus({ loading: true, success: false, error: null });
    try {
      await submitLead({
        type: mode,
        name: form.name.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
        interest: form.interest,
        message: mode === "contact" ? form.message.trim() : "",
        consent: form.consent,
        website: form.website,
      });
      setForm({ ...EMPTY });
      setStatus({ loading: false, success: true, error: null });
    } catch (err) {
      fail(err instanceof Error ? err.message : "Sorry, we couldn't send your details. Please try again.");
    }
  };

  return (
    <div id="contact-tab-pane" className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">

      {/* Header */}
      <div className="text-center space-y-4">
        <span className="text-blue-600 dark:text-cyan-400 font-mono font-bold text-xs uppercase tracking-widest">Get in Touch</span>
        <h1 className="text-3xl sm:text-4xl font-display font-bold text-slate-950 dark:text-white">Contact MultiSarv</h1>
        <p className="max-w-lg mx-auto text-sm text-slate-500 dark:text-slate-400">Have a question or a custom software project in mind? Send us a message and our team will get back to you.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">

        {/* Form */}
        <div className="lg:col-span-2 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6 shadow-sm">
          <div role="tablist" aria-label="Form type" className="grid grid-cols-2 gap-1 bg-slate-100 dark:bg-slate-800 p-1 rounded-xl">
            {([["contact", "Contact us"], ["early_access", "Early access"]] as const).map(([m, label]) => (
              <button key={m} type="button" role="tab" aria-selected={mode === m} onClick={() => { setMode(m); setStatus({ loading: false, success: false, error: null }); }}
                className={`text-xs font-semibold py-2.5 rounded-lg transition-all cursor-pointer ${mode === m ? "bg-white dark:bg-slate-900 text-slate-950 dark:text-white shadow-sm" : "text-slate-500 dark:text-slate-400"}`}>
                {label}
              </button>
            ))}
          </div>
          <div className="border-b border-slate-50 dark:border-slate-800/80 pb-4">
            <h3 className="font-display font-semibold text-lg text-slate-950 dark:text-white flex items-center gap-2">
              <Send className="w-5 h-5 text-cyan-500" />
              <span>{mode === "early_access" ? "Join the early access list" : "Send us a message"}</span>
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">Fields marked * are required.</p>
          </div>

          {status.success ? (
            <div className="bg-emerald-50/20 dark:bg-emerald-950/10 border border-emerald-500/20 p-6 rounded-2xl text-center space-y-4">
              <div className="w-12 h-12 bg-emerald-50/10 dark:bg-emerald-900/20 text-emerald-500 rounded-full flex items-center justify-center mx-auto border border-emerald-100/20">
                <CheckCircle className="w-6 h-6" />
              </div>
              <div className="space-y-1">
                <h4 className="font-display font-bold text-slate-950 dark:text-white text-base">{mode === "early_access" ? "You're on the list" : "Message sent"}</h4>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed max-w-sm mx-auto">
                  Thank you. We have emailed you a confirmation and our team will get back to you shortly.
                </p>
              </div>
              <button
                onClick={() => setStatus({ loading: false, success: false, error: null })}
                className="bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 text-slate-800 dark:text-slate-200 text-xs font-semibold px-4 py-2.5 rounded-xl transition-all cursor-pointer inline-flex items-center gap-1.5"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>Send another message</span>
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              {status.error && (
                <div className="bg-red-50/20 border border-red-500/20 text-red-500 text-xs p-3.5 rounded-xl flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 flex-shrink-0" />
                  <span>{status.error}</span>
                </div>
              )}
              {/* Honeypot: hidden from people, bots fill it in */}
              <div aria-hidden="true" style={{ position: "absolute", left: "-10000px", width: 1, height: 1, overflow: "hidden" }}>
                <label htmlFor="contact-website">Website</label>
                <input id="contact-website" name="website" type="text" tabIndex={-1} autoComplete="off" value={form.website} onChange={(e) => setForm({ ...form, website: e.target.value })} />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label htmlFor="contact-name" className={LABEL}>Your Full Name <span className="text-red-500">*</span></label>
                  <input id="contact-name" name="name" autoComplete="name" type="text" required maxLength={100} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="e.g. Anand Sharma" className={INPUT} />
                </div>
                <div className="space-y-1.5">
                  <label htmlFor="contact-email" className={LABEL}>Email <span className="text-red-500">*</span></label>
                  <input id="contact-email" name="email" autoComplete="email" type="email" required maxLength={100} value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="e.g. anand@company.com" className={INPUT} />
                </div>
              </div>
              {mode === "contact" && (
                <div className="space-y-1.5">
                  <label htmlFor="contact-phone" className={LABEL}>Phone (optional)</label>
                  <input id="contact-phone" name="phone" autoComplete="tel" type="tel" inputMode="tel" maxLength={30} value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="e.g. +91 98765 43210" className={INPUT} />
                </div>
              )}
              <div className="space-y-1.5">
                <label htmlFor="contact-interest" className={LABEL}>Area of interest {mode === "early_access" && <span className="text-red-500">*</span>}</label>
                <select id="contact-interest" name="interest" required={mode === "early_access"} value={form.interest} onChange={(e) => setForm({ ...form, interest: e.target.value })} className={INPUT}>
                  <option value="">{mode === "early_access" ? "Choose one" : "Not sure yet"}</option>
                  {domains.map((d) => <option key={d} value={d}>{d}</option>)}
                </select>
              </div>
              {mode === "contact" ? (
                <div className="space-y-1.5">
                  <div className="flex justify-between items-center">
                    <label htmlFor="contact-message" className={LABEL}>Your Requirements <span className="text-red-500">*</span></label>
                    <span className="text-xs font-mono text-slate-600 dark:text-slate-400">{form.message.length} / 2000</span>
                  </div>
                  <textarea id="contact-message" name="message" required maxLength={2000} rows={5} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} placeholder="Tell us which service you are interested in and what you need..." className={`${INPUT} resize-none`} />
                </div>
              ) : (
                <label htmlFor="contact-consent" className="flex items-start gap-3 text-xs text-slate-600 dark:text-slate-400 leading-relaxed cursor-pointer">
                  <input id="contact-consent" name="consent" type="checkbox" checked={form.consent} onChange={(e) => setForm({ ...form, consent: e.target.checked })} className="mt-0.5 w-4 h-4 shrink-0 accent-cyan-500" />
                  <span>I agree that MultiSarv may contact me about early access. See our <Link to="/privacy" className="underline text-cyan-600 dark:text-cyan-400">Privacy Policy</Link>.</span>
                </label>
              )}
              <button
                type="submit"
                disabled={status.loading}
                className="w-full sm:w-auto bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs uppercase tracking-wider px-6 py-4 rounded-xl flex items-center justify-center gap-2 transition-all cursor-pointer shadow-lg shadow-cyan-500/10 hover:scale-101"
              >
                {status.loading ? (
                  <><RefreshCw className="w-4 h-4 animate-spin" /><span>Sending...</span></>
                ) : (
                  <><Send className="w-4 h-4" /><span>{mode === "early_access" ? "Join Early Access" : "Send Message"}</span></>
                )}
              </button>
            </form>
          )}
        </div>

        {/* Sidebar */}
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-slate-900 text-slate-300 p-6 rounded-3xl border border-slate-800 space-y-5">
            <div className="border-b border-slate-800 pb-3 flex items-center gap-2 text-cyan-400 font-semibold font-display">
              <Mail className="w-5 h-5 text-orange-400" />
              <span>Reach us directly</span>
            </div>
            <div className="space-y-4">
              <div className="space-y-1">
                <span className="text-xs font-mono text-slate-300 uppercase block font-bold">EMAIL</span>
                <a href={`mailto:${email}`} className="text-sm font-semibold text-white hover:text-cyan-400 transition-colors flex items-center gap-1.5">
                  <Mail className="w-4 h-4 text-slate-300" /><span>{email}</span>
                </a>
              </div>
              {phone && (
                <div className="space-y-1">
                  <span className="text-xs font-mono text-slate-300 uppercase block font-bold">PHONE</span>
                  <a href={`tel:${phone.replace(/[^0-9+]/g, "")}`} className="text-sm font-semibold text-white hover:text-cyan-400 transition-colors flex items-center gap-1.5">
                    <Phone className="w-4 h-4 text-slate-300" /><span>{phone}</span>
                  </a>
                </div>
              )}
              <div className="space-y-1">
                <span className="text-xs font-mono text-slate-300 uppercase block font-bold">OFFICE</span>
                <div className="text-sm text-slate-200 leading-relaxed flex items-start gap-1.5 font-sans">
                  <MapPin className="w-4 h-4 text-slate-300 mt-0.5 flex-shrink-0" />
                  <address className="not-italic">{address}</address>
                </div>
              </div>
            </div>
          </div>
          <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-6 rounded-3xl space-y-4 font-sans">
            <h4 className="font-display font-semibold text-sm text-slate-950 dark:text-white">FAQ</h4>
            <div className="space-y-3 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
              <div className="space-y-1">
                <h5 className="font-medium text-slate-800 dark:text-slate-200">Is my data secure?</h5>
                <p>Yes. Your message is stored securely and is visible only to the MultiSarv team.</p>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
