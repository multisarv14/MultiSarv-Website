import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Mail, MapPin, Phone, Shield, X } from "lucide-react";
import logoMultiSarv from "../../assets/images/logo-emblem.png";
import { useSiteConfig } from "../../hooks/useSiteConfig";
import { openConsentPreferences } from "../../lib/consent";
import SmartLink from "../SmartLink";

// Terms modal embedded in footer
function TermsModal({ onClose }: { onClose: () => void }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl w-full max-w-2xl max-h-[85vh] flex flex-col shadow-2xl overflow-hidden">
        <div className="flex justify-between items-center sm:px-6 px-4 py-4 border-b border-slate-100 dark:border-slate-800 shrink-0">
          <div>
            <h3 className="font-display font-bold text-base sm:text-lg text-slate-950 dark:text-white flex items-center gap-2">
              <Shield className="w-5 h-5 text-blue-500" />
              <span>Terms of Use – MultiSarv</span>
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">Effective Date: 26 December 2026</p>
          </div>
          <button onClick={onClose} aria-label="Close" className="p-1.5 hover:bg-slate-100 dark:hover:bg-slate-800/80 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors cursor-pointer">
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="flex-grow p-5 sm:p-6 overflow-y-auto text-xs sm:text-sm text-slate-600 dark:text-slate-300 space-y-4 leading-relaxed font-sans">
          <p className="font-medium text-slate-800 dark:text-slate-100 bg-slate-50 dark:bg-slate-950 p-3 rounded-lg border border-slate-100 dark:border-slate-800">
            Welcome to MultiSarv Technologies Private Limited ("MultiSarv"). By accessing or using our website, applications, products, and services, you agree to comply with these Terms of Use.
          </p>
          {[
            { title: "1. Acceptance of Terms", body: "By accessing our services, you acknowledge that you have read, understood, and agreed to these Terms of Use." },
            { title: "2. Services", body: "MultiSarv provides software products, SaaS platforms, mobile applications, websites, AI-powered solutions, and related technology services." },
            { title: "3. User Responsibilities", body: "Users agree to provide accurate information, maintain confidentiality of account credentials, use services lawfully, not attempt unauthorized access, not distribute malware, and not misuse AI-generated outputs." },
            { title: "4. Intellectual Property", body: "All content, software, logos, trademarks, designs, source code, and materials belong to MultiSarv unless otherwise stated." },
            { title: "5. AI Services Disclaimer", body: "AI-generated content may contain inaccuracies. Users should independently verify critical information before making decisions." },
            { title: "6. Security", body: "Users shall not attempt hacking or reverse engineering, circumvent security controls, access unauthorized data, or interfere with system operations." },
            { title: "7. Data Protection", body: "We implement industry-standard security measures to protect user information." },
            { title: "8. Third-Party Services", body: "Our services may integrate with Google Firebase, Google Analytics, WhatsApp, and payment gateways. We are not responsible for third-party service interruptions." },
            { title: "9. Limitation of Liability", body: "MultiSarv shall not be liable for indirect, incidental, or consequential damages arising from service usage." },
            { title: "10. Termination", body: "We reserve the right to suspend or terminate accounts violating these terms." },
            { title: "11. Governing Law", body: "These terms shall be governed by the laws of India." },
            {
              title: "12. Contact / Grievance",
              body: (
                <>
                  Email: support@multisarv.com
                  <br />
                  Grievance Contact: Mukesh Bhandarge, <a href="mailto:contact@multisarv.com" className="underline">contact@multisarv.com</a>
                  <br />
                  <Link to="/company" onClick={onClose} className="underline">Company Information</Link>
                </>
              ),
            },
          ].map((s, i) => (
            <div key={i} className="space-y-1">
              <h4 className="font-bold text-slate-900 dark:text-white">{s.title}</h4>
              <p>{s.body}</p>
            </div>
          ))}
        </div>
        <div className="bg-slate-50 dark:bg-slate-950/40 px-6 py-4 border-t border-slate-100 dark:border-slate-800 flex justify-end shrink-0">
          <button onClick={onClose} className="bg-blue-600 hover:bg-blue-500 text-white font-semibold text-xs tracking-wider uppercase px-6 py-3 rounded-xl cursor-pointer shadow-md transition-transform active:scale-95">
            I Accept & Understand
          </button>
        </div>
      </div>
    </div>
  );
}

export default function Footer() {
  const [showTerms, setShowTerms] = useState(false);
  const cfg = useSiteConfig();

  return (
    <>
      <footer id="corporate-footer" className="bg-slate-950 text-slate-300 pt-14 pb-8 border-t border-slate-800 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10">

            {/* Brand */}
            <div className="space-y-4 sm:col-span-2 lg:col-span-4">
              <div className="flex items-center gap-3">
                <img src={cfg.logoUrl ?? logoMultiSarv} alt="" width={64} height={64} loading="lazy" className="w-16 h-16 rounded-xl object-cover bg-white" />
                <span className="font-display font-bold text-white text-2xl">{cfg.siteName}</span>
              </div>
              <p className="text-sm text-slate-300 max-w-sm leading-relaxed font-sans">{cfg.description}</p>
              <div className="text-sm text-slate-300 font-display">{cfg.tagline}</div>
              {cfg.social.length > 0 && (
                <ul className="flex flex-wrap gap-x-4 gap-y-2 text-sm" aria-label="Social links">
                  {cfg.social.map((s) => (
                    <li key={s.path}><SmartLink to={s.path} className="hover:text-cyan-400 underline">{s.label}</SmartLink></li>
                  ))}
                </ul>
              )}
            </div>

            {/* Link columns (from navigation/main, never products) */}
            {cfg.footer.map((col) => (
              <div key={col.title} className="lg:col-span-2 min-w-0">
                <h4 className="font-mono text-xs uppercase font-bold text-white tracking-widest mb-4">{col.title}</h4>
                <ul className="space-y-2 text-sm text-slate-300">
                  {col.links.map((l, i) => (
                    <li key={l.path + l.label + i}><SmartLink to={l.path} className="hover:text-cyan-400 hover:underline">{l.label}</SmartLink></li>
                  ))}
                </ul>
              </div>
            ))}

            {/* Contact */}
            <div className="lg:col-span-2 min-w-0">
              <h4 className="font-mono text-xs uppercase font-bold text-white tracking-widest mb-4">Contact</h4>
              <ul className="space-y-3 text-sm text-slate-300">
                <li className="flex items-start gap-2"><Mail className="w-4 h-4 mt-0.5 shrink-0 text-slate-300" aria-hidden="true" /><a href={`mailto:${cfg.email}`} className="hover:text-cyan-400 break-all">{cfg.email}</a></li>
                {cfg.phone && (
                  <li className="flex items-start gap-2"><Phone className="w-4 h-4 mt-0.5 shrink-0 text-slate-300" aria-hidden="true" /><a href={`tel:${cfg.phone.replace(/[^\d+]/g, "")}`} className="hover:text-cyan-400 break-words">{cfg.phone}</a></li>
                )}
                <li className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 mt-0.5 shrink-0 text-slate-300" aria-hidden="true" />
                  <address className="not-italic leading-relaxed">{cfg.address}</address>
                </li>
              </ul>
            </div>

          </div>

          <div className="pt-8 border-t border-slate-800 text-xs text-slate-300 flex flex-col sm:flex-row justify-between items-center gap-4">
            <div>
              <span>© {new Date().getFullYear()} {cfg.siteName} Technologies Pvt. Ltd. All rights reserved.</span>
            </div>
            <div className="flex flex-wrap justify-center gap-x-4 gap-y-2">
              <button
                type="button"
                onClick={() => setShowTerms(true)}
                className="hover:underline cursor-pointer"
              >
                Terms of Use
              </button>
              <Link to="/privacy" className="hover:underline cursor-pointer">
                Privacy & Cookies Policies
              </Link>
              <Link to="/company" className="hover:underline cursor-pointer">
                Company Information
              </Link>
              <button type="button" onClick={openConsentPreferences} className="hover:underline cursor-pointer">
                Cookie settings
              </button>
            </div>
          </div>

        </div>
      </footer>

      {showTerms && <TermsModal onClose={() => setShowTerms(false)} />}
    </>
  );
}
