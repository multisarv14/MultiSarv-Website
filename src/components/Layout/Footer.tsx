import React, { useState } from "react";
import { Link } from "react-router-dom";
import { ExternalLink, Mail, MapPin, Phone, Shield, X } from "lucide-react";
import logoMultiSarv from "../../assets/images/logo-multisarv.webp";
import { safeUrl, useIndustries, useServices, useSiteContent } from "../../hooks/useSiteContent";
import SiteLink from "../SiteLink";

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
            <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">Effective Date: June 2026</p>
          </div>
          <button onClick={onClose} aria-label="Close" className="p-1.5 hover:bg-slate-100 dark:hover:bg-slate-800/80 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors cursor-pointer">
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="flex-grow p-5 sm:p-6 overflow-y-auto text-xs sm:text-sm text-slate-600 dark:text-slate-300 space-y-4 leading-relaxed font-sans">
          <p className="font-medium text-slate-800 dark:text-slate-100 bg-slate-50 dark:bg-slate-950 p-3 rounded-lg border border-slate-100 dark:border-slate-800">
            Welcome to MultiSarv. By accessing or using our website, applications, products, and services, you agree to comply with these Terms of Use.
          </p>
          {[
            { title: "1. Acceptance of Terms", body: "By accessing our services, you acknowledge that you have read, understood, and agreed to these Terms of Use." },
            { title: "2. Services", body: "MultiSarv provides software products, SaaS platforms, mobile applications, websites, AI-powered solutions, CRM systems, and related technology services." },
            { title: "3. User Responsibilities", body: "Users agree to provide accurate information, maintain confidentiality of account credentials, use services lawfully, not attempt unauthorized access, not distribute malware, and not misuse AI-generated outputs." },
            { title: "4. Intellectual Property", body: "All content, software, logos, trademarks, designs, source code, and materials belong to MultiSarv unless otherwise stated." },
            { title: "5. AI Services Disclaimer", body: "AI-generated content may contain inaccuracies. Users should independently verify critical information before making decisions." },
            { title: "6. Security", body: "Users shall not attempt hacking or reverse engineering, circumvent security controls, access unauthorized data, or interfere with system operations." },
            { title: "7. Data Protection", body: "We implement industry-standard security measures to protect user information." },
            { title: "8. Third-Party Services", body: "Our services may integrate with Google Firebase, Google Analytics, WhatsApp, and payment gateways. We are not responsible for third-party service interruptions." },
            { title: "9. Limitation of Liability", body: "MultiSarv shall not be liable for indirect, incidental, or consequential damages arising from service usage." },
            { title: "10. Termination", body: "We reserve the right to suspend or terminate accounts violating these terms." },
            { title: "11. Governing Law", body: "These terms shall be governed by the laws of India." },
            { title: "12. Contact", body: "Email: support@multisarv.com" },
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
  const { settings, contact } = useSiteContent().content;
  const { footer } = settings;
  const services = useServices();
  const industries = useIndustries();
  const socials = settings.social.filter((l) => l.visible !== false && safeUrl(l.url));

  return (
    <>
      <footer id="corporate-footer" className="bg-slate-950 text-slate-300 pt-14 pb-8 border-t border-slate-800 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10">

            {/* Brand */}
            <div className="space-y-4 sm:col-span-2 lg:col-span-4">
              <div className="flex items-center gap-3">
                <img src={safeUrl(settings.logoUrl) || logoMultiSarv} alt="" width={64} height={64} loading="lazy" className="w-16 h-16 rounded-xl object-cover bg-white" />
                <span className="font-display font-bold text-white text-2xl">{settings.siteName}</span>
              </div>
              <p className="text-sm text-slate-300 max-w-sm leading-relaxed font-sans">
                {footer.description}
              </p>
              <div className="text-sm text-slate-300 font-display">{footer.tagline}</div>
              {socials.length > 0 && (
                <ul className="flex flex-wrap gap-2 pt-1" aria-label="Social media">
                  {socials.map((l) => (
                    <li key={l.label + l.url}>
                      <SiteLink to={l.url} aria-label={l.label} className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-700 text-xs text-slate-200 hover:text-cyan-400 hover:border-cyan-500/60 transition-colors">
                        <ExternalLink className="w-3.5 h-3.5" />{l.label}
                      </SiteLink>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Industries */}
            <div className="lg:col-span-3">
              <h4 className="font-mono text-xs uppercase font-bold text-white tracking-widest mb-4">{footer.industriesHeading}</h4>
              <ul className="space-y-2 text-sm text-slate-300">
                {industries.map((ind) => (
                  <li key={ind.id}><Link to="/#industries" className="hover:text-cyan-400 hover:underline">{ind.name}</Link></li>
                ))}
              </ul>
            </div>

            {/* Services */}
            <div className="lg:col-span-2">
              <h4 className="font-mono text-xs uppercase font-bold text-white tracking-widest mb-4">{footer.servicesHeading}</h4>
              <ul className="space-y-2 text-sm text-slate-300">
                {services.slice(0, 6).map((s) => (
                  <li key={s.id}><Link to={`/services/${s.id}`} className="hover:text-cyan-400 hover:underline">{s.name}</Link></li>
                ))}
                <li><Link to="/services" className="text-cyan-400 hover:underline">All services →</Link></li>
              </ul>
            </div>

            {/* Company + Contact */}
            <div className="lg:col-span-3 space-y-8">
              <div>
                <h4 className="font-mono text-xs uppercase font-bold text-white tracking-widest mb-4">Company</h4>
                <ul className="space-y-2 text-sm text-slate-300">
                  {footer.companyLinks.map((l) => (
                    <li key={l.path + l.label}><SiteLink to={l.path} className="hover:text-cyan-400 hover:underline">{l.label}</SiteLink></li>
                  ))}
                </ul>
              </div>
            <div>
              <h4 className="font-mono text-xs uppercase font-bold text-white tracking-widest mb-4">Contact</h4>
              <ul className="space-y-3 text-sm text-slate-300">
                {contact.email && <li className="flex items-start gap-2"><Mail className="w-4 h-4 mt-0.5 shrink-0 text-slate-300" /><a href={`mailto:${contact.email}`} className="hover:text-cyan-400 break-all">{contact.email}</a></li>}
                {contact.phone && <li className="flex items-start gap-2"><Phone className="w-4 h-4 mt-0.5 shrink-0 text-slate-300" /><a href={`tel:${contact.phone.replace(/[^+\d]/g, "")}`} className="hover:text-cyan-400">{contact.phone}</a></li>}
                <li className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 mt-0.5 shrink-0 text-slate-300" />
                  <address className="not-italic leading-relaxed">{contact.addressLines.join(", ")}</address>
                </li>
              </ul>
            </div>
            </div>

          </div>

          <div className="pt-8 border-t border-slate-800 text-xs text-slate-300 flex flex-col sm:flex-row justify-between items-center gap-4">
            <div>
              <span>© {new Date().getFullYear()} {settings.footer.copyright}</span>
            </div>
            <div className="flex gap-4">
              <button
                onClick={() => setShowTerms(true)}
                className="hover:underline cursor-pointer focus:outline-none"
              >
                Terms of Use
              </button>
              <Link to="/privacy" className="hover:underline cursor-pointer">
                Privacy & Cookies Policies
              </Link>
            </div>
          </div>

        </div>
      </footer>

      {showTerms && <TermsModal onClose={() => setShowTerms(false)} />}
    </>
  );
}
