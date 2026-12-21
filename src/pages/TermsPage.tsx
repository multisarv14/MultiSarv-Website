import React from "react";
import { Link } from "react-router-dom";
import { ChevronRight, Shield } from "lucide-react";
import { useSEO } from "../hooks/useSEO";
import { PAGE_META } from "../seo";

const SECTIONS = [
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
];

export default function TermsPage() {
  useSEO(PAGE_META["/terms"]);

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8 animate-fade-in font-sans">
      <nav className="flex items-center gap-2 text-xs text-slate-500 font-mono">
        <Link to="/" className="hover:text-cyan-400 transition-colors">Home</Link>
        <ChevronRight className="w-3 h-3" />
        <span className="text-slate-800 dark:text-slate-200 font-semibold">Terms of Use</span>
      </nav>

      <div className="text-center space-y-3">
        <h1 className="text-3xl sm:text-4xl font-display font-bold text-slate-950 dark:text-white flex items-center justify-center gap-2">
          <Shield className="w-6 h-6 text-blue-500" />
          <span>Terms of Use – MultiSarv</span>
        </h1>
        <p className="text-xs text-slate-500 dark:text-slate-400">Effective Date: June 2026</p>
      </div>

      <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-3xl p-6 sm:p-8 space-y-4 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed shadow-sm">
        <p className="font-medium text-slate-800 dark:text-slate-100 bg-slate-50 dark:bg-slate-950 p-3 rounded-lg border border-slate-100 dark:border-slate-800">
          Welcome to MultiSarv. By accessing or using our website, applications, products, and services, you agree to comply with these Terms of Use.
        </p>
        {SECTIONS.map((s) => (
          <div key={s.title} className="space-y-1">
            <h2 className="font-bold text-slate-900 dark:text-white">{s.title}</h2>
            <p>{s.body}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
