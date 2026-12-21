import React from "react";
import { Link } from "react-router-dom";
import { Check, ChevronRight, Shield } from "lucide-react";
import { useSEO } from "../hooks/useSEO";
import { PAGE_META } from "../seo";

export default function PrivacyPage() {
  useSEO(PAGE_META["/privacy"]);

  return (
    <div id="privacy-tab-pane" className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8 animate-fade-in font-sans">
      <div className="space-y-3">
        <nav className="flex items-center gap-2 text-xs text-slate-500 font-mono">
          <Link to="/" className="hover:text-cyan-400 transition-colors">Home</Link>
          <ChevronRight className="w-3 h-3" />
          <span className="text-slate-800 dark:text-slate-200 font-semibold">Privacy</span>
        </nav>

        <div className="text-center space-y-4">
          <span className="text-blue-600 dark:text-cyan-400 font-mono font-bold text-xs uppercase tracking-widest">
            YOUR DATA, PROTECTED
          </span>
          <h1 className="text-3xl sm:text-4xl font-display font-bold text-slate-950 dark:text-white">
            Privacy & Cookies Policies
          </h1>
          <p className="max-w-lg mx-auto text-sm text-slate-500 dark:text-slate-400">
            MultiSarv respects your privacy and is committed to protecting your personal data in accordance with modern digital protection standards.
          </p>
          <p className="text-xs text-slate-400 dark:text-slate-500">
            Effective Date: June 2026
          </p>
        </div>
      </div>

      <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6 shadow-sm">
        <div className="p-4 bg-emerald-50/50 dark:bg-emerald-950/25 border border-emerald-100 dark:border-emerald-900/40 rounded-2xl flex gap-3 items-start">
          <Shield className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
          <div>
            <h4 className="font-semibold text-slate-900 dark:text-white text-sm">Introduction & Core Promise</h4>
            <p className="text-slate-600 dark:text-slate-300 text-xs sm:text-sm mt-1">
              MultiSarv is built on the foundation of transparency, integrity, and client trust. We never sell or rent your data, and our systems are protected with industry-standard security controls.
            </p>
          </div>
        </div>

        <div className="space-y-3">
          <h4 className="font-bold text-slate-900 dark:text-white text-base border-b border-slate-100 dark:border-slate-800/50 pb-1.5">
            Information We Collect
          </h4>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
            Depending on how you engage with our website, apps and services, we collect:
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="p-4 bg-slate-50 dark:bg-slate-950 rounded-2xl border border-slate-100/50 dark:border-slate-800">
              <span className="font-semibold text-slate-900 dark:text-white text-xs sm:text-sm block mb-1.5">Personal Information</span>
              <ul className="space-y-1 text-xs list-disc pl-4 text-slate-500 dark:text-slate-400">
                <li>Full Name</li>
                <li>Corporate Email Address</li>
                <li>Mobile Number</li>
                <li>Company Name / Organization</li>
                <li>Job Title / Designation</li>
              </ul>
            </div>

            <div className="p-4 bg-slate-50 dark:bg-slate-950 rounded-2xl border border-slate-100/50 dark:border-slate-800">
              <span className="font-semibold text-slate-900 dark:text-white text-xs sm:text-sm block mb-1.5">Technical Data</span>
              <ul className="space-y-1 text-xs list-disc pl-4 text-slate-500 dark:text-slate-400">
                <li>Browser Metadata & Agents</li>
                <li>Device Identifiers & Models</li>
                <li>IP Address Location Ranges</li>
                <li>Operating System Specifications</li>
                <li>Application Usage Logs</li>
              </ul>
            </div>

            <div className="p-4 bg-slate-50 dark:bg-slate-950 rounded-2xl border border-slate-100/50 dark:border-slate-800">
              <span className="font-semibold text-slate-900 dark:text-white text-xs sm:text-sm block mb-1.5">Firestore Records</span>
              <ul className="space-y-1 text-xs list-disc pl-4 text-slate-500 dark:text-slate-400">
                <li>Secure Authentication Sessions</li>
                <li>Database Collections Documents</li>
                <li>Public Request Envelopes</li>
                <li>Platform Preference Fields</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="space-y-3">
          <h4 className="font-bold text-slate-900 dark:text-white text-base border-b border-slate-100 dark:border-slate-800/50 pb-1.5">
            How We Use Information
          </h4>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
            Your details are compiled and referenced strictly to perform essential operational tasks:
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-1 text-xs sm:text-sm">
            {[
              "Deliver services & process user requests",
              "Optimize page responsiveness & interface flows",
              "Review, catalog, and reply to client inquiries",
              "Audit billing trails and manage secure licensing",
              "Analyze website parameters & server load",
            ].map((item, idx) => (
              <div key={idx} className="flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-500 shrink-0" />
                <span className="text-slate-600 dark:text-slate-300">{item}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-3">
          <h4 className="font-bold text-slate-900 dark:text-white text-base border-b border-slate-100 dark:border-slate-800/50 pb-1.5">
            Cookies Policy
          </h4>

          <div className="space-y-3 text-xs sm:text-sm">
            <div className="bg-slate-50 dark:bg-slate-950/60 p-4 rounded-2xl border border-slate-100 dark:border-slate-800/70">
              <span className="font-semibold text-slate-900 dark:text-white block font-sans">Essential Cookies</span>
              <p className="text-slate-500 mt-1 leading-relaxed">Used for maintaining user authentication sessions, validating secure anti-CSRF tokens, and verifying active administrative access.</p>
            </div>

            <div className="bg-slate-50 dark:bg-slate-950/60 p-4 rounded-2xl border border-slate-100 dark:border-slate-800/70">
              <span className="font-semibold text-slate-900 dark:text-white block font-sans">Analytics Cookies</span>
              <p className="text-slate-500 mt-1 leading-relaxed">Used to log session duration, tracking high-frequency landing zones, and measuring search performance across catalogs.</p>
            </div>

            <div className="bg-slate-50 dark:bg-slate-950/60 p-4 rounded-2xl border border-slate-100 dark:border-slate-800/70">
              <span className="font-semibold text-slate-900 dark:text-white block font-sans">Preference Cookies</span>
              <p className="text-slate-500 mt-1 leading-relaxed">Used to capture local variables, chosen UI language, theme selections, and product filtering parameters.</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2 text-xs sm:text-sm">
          <div className="space-y-2">
            <h4 className="font-bold text-slate-900 dark:text-white border-b border-slate-100 dark:border-slate-800/50 pb-1.5">Third-Party Platforms</h4>
            <p className="text-slate-500 leading-relaxed">
              We use industry-trusted cloud services: Google Firebase (Hosting, Authentication and Firestore) and Google Analytics.
            </p>
          </div>
          <div className="space-y-2">
            <h4 className="font-bold text-slate-900 dark:text-white border-b border-slate-100 dark:border-slate-800/50 pb-1.5">Data Retention & Rights</h4>
            <p className="text-slate-500 leading-relaxed">
              We retain billing and inquiry details strictly to provide continued support. You have the full right to request data access, correction, or permanent purge by submitting a request to our directors.
            </p>
          </div>
        </div>

        <div className="space-y-3 pt-2">
          <h4 className="font-bold text-slate-900 dark:text-white text-base">Integrated Security Guardrails</h4>
          <div className="flex flex-wrap gap-2">
            {["SSL/TLS Encryption", "Firestore Rules Isolation", "Google Cloud Authentication", "Role-Based Access Control", "Encrypted Form Pipelines"].map((s, i) => (
              <span key={i} className="bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-mono text-xs font-semibold px-2.5 py-1 rounded">
                {s}
              </span>
            ))}
          </div>
        </div>

        <div className="p-6 bg-slate-50 dark:bg-slate-950 rounded-2xl border border-slate-100 dark:border-slate-800 text-center space-y-3">
          <h4 className="font-display font-semibold text-slate-900 dark:text-white text-sm sm:text-base">Have Privacy Inquiries?</h4>
          <p className="text-xs text-slate-500 dark:text-slate-400 max-w-md mx-auto">
            To raise a data access or deletion query, please contact our general helpdesk or use our secure Inquiry Transmission Deck.
          </p>
          <div className="flex flex-wrap gap-3 justify-center pt-2">
            <Link to="/contact" className="bg-blue-600 hover:bg-blue-500 text-white font-semibold text-xs tracking-wider uppercase px-4 py-2 rounded-xl cursor-pointer">
              Transmit Inquiry
            </Link>
            <a
              href="mailto:contact@multisarv.com"
              className="bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-850 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 font-semibold text-xs tracking-wider uppercase px-4 py-2 rounded-xl"
            >
              Email Helpdesk
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
