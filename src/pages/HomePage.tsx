import React from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight, Globe, Smartphone, Cloud, Bot, Database, BarChart3, Users,
  Search, PenTool, Hammer, Rocket, LifeBuoy, Home, Car, UtensilsCrossed, Landmark, GraduationCap, HeartPulse, ShoppingBag
} from "lucide-react";

const INDUSTRY_ICONS = { Home, Car, UtensilsCrossed, Landmark, Users, GraduationCap, HeartPulse, ShoppingBag };
import { INDUSTRIES } from "../data/industries";
import { useSEO } from "../hooks/useSEO";
import { PAGE_META } from "../seo";

const CAPABILITIES = [
  { title: "Web Applications", desc: "Fast, secure web platforms and portals for customers, partners and teams.", icon: Globe, to: "/services/soft-dev" },
  { title: "Mobile Apps", desc: "Android and iOS apps that work reliably, even on weak connections.", icon: Smartphone, to: "/services/mobile-apps" },
  { title: "Cloud", desc: "Scalable cloud hosting with backups, monitoring and access control.", icon: Cloud, to: "/services/cloud-solutions" },
  { title: "AI", desc: "Practical AI features such as smart search and assistants for your workflows.", icon: Bot, to: "/services/ai-integrate" },
  { title: "CRM and ERP", desc: "Sales, operations, billing and HR systems built around how you work.", icon: Database, to: "/services/crm-custom" },
];

const PROCESS = [
  { title: "Discover", desc: "We learn your business, users and goals.", icon: Search },
  { title: "Design", desc: "We plan the solution, screens and data.", icon: PenTool },
  { title: "Build", desc: "We develop in short cycles with regular demos.", icon: Hammer },
  { title: "Launch", desc: "We test, deploy and train your team.", icon: Rocket },
  { title: "Support", desc: "We monitor, fix and keep improving.", icon: LifeBuoy },
];

const TECH = [
  { group: "Front end", items: ["React", "TypeScript", "Tailwind CSS"] },
  { group: "Mobile", items: ["Flutter", "Dart"] },
  { group: "Back end", items: ["Node.js", "Firebase", "Cloud Functions"] },
  { group: "Cloud and data", items: ["Google Cloud", "Firestore", "Cloud Run"] },
  { group: "AI", items: ["Google Gemini", "Vertex AI"] },
];

// Decorative hero illustration: an abstract app dashboard with a phone preview.
function HeroVisual() {
  return (
    <div className="relative mx-auto w-full max-w-md lg:max-w-none" aria-hidden="true">
      <div className="absolute -inset-6 bg-gradient-to-tr from-blue-600/30 via-cyan-500/10 to-orange-500/20 blur-3xl rounded-full" />
      <div className="relative rounded-2xl border border-slate-700 bg-slate-900/90 shadow-2xl shadow-blue-900/30 overflow-hidden">
        <div className="flex items-center gap-1.5 px-4 py-3 border-b border-slate-800 bg-slate-900">
          <span className="w-2.5 h-2.5 rounded-full bg-red-400/80" />
          <span className="w-2.5 h-2.5 rounded-full bg-amber-400/80" />
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/80" />
          <span className="ms-3 h-2 w-32 rounded bg-slate-700" />
        </div>
        <div className="p-5 grid grid-cols-3 gap-3">
          {[
            { icon: BarChart3, tone: "text-cyan-400" },
            { icon: Users, tone: "text-orange-400" },
            { icon: Cloud, tone: "text-blue-400" },
          ].map(({ icon: Icon, tone }, i) => (
            <div key={i} className="rounded-xl bg-slate-800/70 border border-slate-700/60 p-3 space-y-3">
              <Icon className={`w-5 h-5 ${tone}`} />
              <div className="h-2 w-3/4 rounded bg-slate-600" />
              <div className="h-2 w-1/2 rounded bg-slate-700" />
            </div>
          ))}
          <div className="col-span-3 rounded-xl bg-slate-800/70 border border-slate-700/60 p-4">
            <div className="flex items-end gap-2 h-28">
              {[40, 62, 48, 80, 58, 92, 70, 100].map((h, i) => (
                <div key={i} style={{ height: `${h}%` }} className="flex-1 rounded-t bg-gradient-to-t from-blue-600 via-cyan-500 to-cyan-300" />
              ))}
            </div>
          </div>
        </div>
      </div>
      <div className="absolute -bottom-6 -end-2 sm:-end-6 w-24 sm:w-28 rounded-2xl border border-slate-700 bg-slate-900 shadow-xl p-3 space-y-2">
        <Smartphone className="w-5 h-5 text-orange-400" />
        <div className="h-2 w-full rounded bg-slate-600" />
        <div className="h-2 w-2/3 rounded bg-slate-700" />
        <div className="h-8 rounded-lg bg-gradient-to-r from-blue-600 to-cyan-500" />
      </div>
    </div>
  );
}

function SectionHeading({ kicker, title, intro, tone = "blue" }: { kicker: string; title: string; intro?: string; tone?: "blue" | "orange" }) {
  return (
    <div className="text-center space-y-3 mb-12">
      <h2 className={`text-sm font-bold tracking-widest uppercase font-mono ${tone === "orange" ? "text-orange-700 dark:text-orange-400" : "text-blue-700 dark:text-cyan-400"}`}>{kicker}</h2>
      <h3 className="text-2xl sm:text-3xl lg:text-4xl font-display font-bold text-slate-950 dark:text-white">{title}</h3>
      {intro && <p className="max-w-2xl mx-auto text-base text-slate-600 dark:text-slate-300">{intro}</p>}
    </div>
  );
}

export default function HomePage() {
  useSEO(PAGE_META["/"]);

  return (
    <div>
      {/* HERO */}
      <section id="hero-banner" className="relative overflow-hidden bg-slate-950 text-white py-16 sm:py-20 lg:py-28 px-4 sm:px-6 lg:px-8">
        <div className="absolute top-0 start-0 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 end-0 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="max-w-7xl mx-auto relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-12 items-center">
          <div className="space-y-6 text-center lg:text-start">
            <span className="inline-block bg-slate-900 border border-slate-700 px-4 py-1.5 rounded-full text-sm font-semibold text-cyan-300">
              Technology company · Pune, India
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-extrabold tracking-tight leading-tight">
              Technology that powers{" "}
              <span className="bg-gradient-to-r from-blue-400 via-cyan-400 to-orange-400 bg-clip-text text-transparent">modern business</span>
            </h1>
            <p className="max-w-xl mx-auto lg:mx-0 text-base sm:text-lg text-slate-300 leading-relaxed font-sans">
              MultiSarv designs and builds web, mobile, cloud and AI solutions for organisations across industries in India.
            </p>
            <div className="flex flex-col sm:flex-row justify-center lg:justify-start items-center gap-4 pt-2">
              <Link
                to="/contact"
                className="w-full sm:w-auto bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 px-8 py-4 rounded-xl font-bold uppercase tracking-wider text-sm flex items-center justify-center gap-2 shadow-lg shadow-blue-500/25 transition-all text-white"
              >
                <span>Talk to Our Team</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/services"
                className="w-full sm:w-auto bg-slate-900/80 border border-slate-600 hover:border-slate-400 px-8 py-4 rounded-xl font-bold uppercase tracking-wider text-sm flex items-center justify-center transition-all text-slate-100"
              >
                Our Services
              </Link>
            </div>
          </div>
          <HeroVisual />
        </div>
      </section>

      {/* STATS STRIP */}
      <section aria-label="At a glance" className="bg-slate-900 border-y border-slate-800 text-white">
        <div className="max-w-5xl mx-auto px-4 py-8 grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-0 sm:divide-x divide-slate-700 text-center">
          {[
            { val: "15+", label: "solutions in development" },
            { val: "8", label: "industries" },
          ].map((s) => (
            <div key={s.label} className="px-4">
              <div className="text-4xl sm:text-5xl font-display font-extrabold bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">{s.val}</div>
              <div className="text-base text-slate-200 mt-1">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* CAPABILITIES */}
      <section className="py-16 sm:py-20 bg-white dark:bg-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading kicker="Capabilities" title="End-to-end technology capabilities" intro="Everything needed to take a business idea from concept to a live, supported system." />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {CAPABILITIES.map(({ title, desc, icon: Icon, to }) => (
              <Link key={title} to={to} className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 hover:border-blue-400 hover:shadow-md transition-all block">
                <div className="p-3 bg-blue-50 dark:bg-sky-950/40 text-blue-700 dark:text-cyan-400 rounded-xl w-fit">
                  <Icon className="w-6 h-6" />
                </div>
                <h4 className="font-display font-semibold text-lg text-slate-900 dark:text-slate-100 mt-4">{title}</h4>
                <p className="text-sm text-slate-600 dark:text-slate-300 mt-2 leading-relaxed">{desc}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* INDUSTRIES */}
      <section id="industries" className="py-16 sm:py-20 bg-slate-100 dark:bg-slate-900/40 scroll-mt-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading tone="orange" kicker="Industries" title="Industries we serve" intro="Technology for organisations across a wide range of sectors." />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {INDUSTRIES.map((ind) => {
              const Icon = INDUSTRY_ICONS[ind.icon];
              return (
                <div key={ind.id} className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-3">
                  <div className="p-3 bg-orange-50 dark:bg-orange-950/20 text-orange-700 dark:text-orange-400 rounded-xl w-fit">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h4 className="font-display font-semibold text-lg text-slate-900 dark:text-slate-100">{ind.name}</h4>
                  <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{ind.line}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* HOW WE WORK */}
      <section className="py-16 sm:py-20 bg-white dark:bg-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading kicker="How we work" title="A clear process from idea to launch" />
          <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {PROCESS.map(({ title, desc, icon: Icon }, i) => (
              <li key={title} className="relative bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 space-y-3">
                <div className="flex items-center justify-between">
                  <div className="p-3 bg-blue-50 dark:bg-sky-950/40 text-blue-700 dark:text-cyan-400 rounded-xl">
                    <Icon className="w-6 h-6" />
                  </div>
                  <span className="text-3xl font-display font-extrabold text-slate-300 dark:text-slate-700" aria-hidden="true">0{i + 1}</span>
                </div>
                <h4 className="font-display font-semibold text-lg text-slate-900 dark:text-slate-100">{title}</h4>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{desc}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* TECHNOLOGY STACK */}
      <section className="py-16 sm:py-20 bg-slate-950 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-3 mb-12">
            <h2 className="text-sm font-bold tracking-widest uppercase font-mono text-cyan-300">Technology stack</h2>
            <h3 className="text-2xl sm:text-3xl lg:text-4xl font-display font-bold">Modern, proven technology</h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {TECH.map((t) => (
              <div key={t.group} className="bg-slate-900 border border-slate-700 rounded-2xl p-5 space-y-3">
                <div className="text-xs font-mono font-bold uppercase tracking-widest text-slate-300">{t.group}</div>
                <div className="flex flex-wrap gap-2">
                  {t.items.map((item) => (
                    <span key={item} className="bg-slate-800 text-slate-100 text-sm font-semibold px-3 py-1.5 rounded-lg">{item}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-gradient-to-r from-blue-700 to-cyan-600 text-white py-14 px-4">
        <div className="max-w-3xl mx-auto text-center space-y-5">
          <h3 className="text-2xl sm:text-3xl font-display font-bold">Have a project in mind?</h3>
          <p className="text-blue-50 text-base">Tell us what you need and our team will get back to you.</p>
          <Link to="/contact" className="inline-flex items-center gap-2 bg-white text-slate-950 hover:bg-slate-100 font-bold text-sm uppercase tracking-wider px-8 py-4 rounded-xl transition-colors">
            <span>Contact Us</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
