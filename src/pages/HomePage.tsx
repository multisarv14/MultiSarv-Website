import React from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight, Building, Users, HeartPulse, GraduationCap, ShoppingBag, Landmark,
  Code, Activity, Layers, ShieldCheck, Headphones, Rocket, Cloud, Smartphone, BarChart3
} from "lucide-react";
import { SERVICES } from "../data/services";
import { useSEO } from "../hooks/useSEO";
import { PAGE_META } from "../seo";

const INDUSTRIES = [
  { name: "Real Estate", desc: "Property, broker and customer management.", icon: Building },
  { name: "Housing Societies", desc: "Billing, notices and resident communication.", icon: Users },
  { name: "Healthcare", desc: "Appointments, records and billing workflows.", icon: HeartPulse },
  { name: "Education", desc: "Admissions, fees and parent communication.", icon: GraduationCap },
  { name: "Retail & Services", desc: "Orders, inventory and customer follow-up.", icon: ShoppingBag },
  { name: "Finance & Accounting", desc: "Invoicing, ledgers and compliance reports.", icon: Landmark },
];

const STRENGTHS = [
  { title: "Built around your process", desc: "We start from how your team works today, then design software that fits it.", icon: Rocket },
  { title: "Secure by design", desc: "Access control and data protection are part of every project from day one.", icon: ShieldCheck },
  { title: "Reliable cloud hosting", desc: "Modern cloud infrastructure with backups and monitoring.", icon: Cloud },
  { title: "Clear communication", desc: "A named contact, regular updates and a practical plan at every step.", icon: Headphones },
];

function ServiceIconComp({ icon }: { icon: string }) {
  const map: Record<string, React.ReactNode> = {
    Code: <Code className="w-6 h-6" />,
    Activity: <Activity className="w-6 h-6" />,
    Layers: <Layers className="w-6 h-6" />,
  };
  return <>{map[icon] || <Code className="w-6 h-6" />}</>;
}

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
                <div
                  key={i}
                  style={{ height: `${h}%` }}
                  className="flex-1 rounded-t bg-gradient-to-t from-blue-600 via-cyan-500 to-cyan-300"
                />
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

export default function HomePage() {
  useSEO(PAGE_META["/"]);

  return (
    <div>
      {/* HERO */}
      <section id="hero-banner" className="relative overflow-hidden bg-slate-950 text-white py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8">
        <div className="absolute top-0 start-0 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 end-0 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="max-w-7xl mx-auto relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-12 items-center">
          <div className="space-y-6 text-center lg:text-start">
            <span className="inline-block bg-slate-900 border border-slate-700 px-4 py-1.5 rounded-full text-sm font-semibold text-cyan-300">
              Software company · Pune, India
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-extrabold tracking-tight leading-tight">
              Software that helps your business{" "}
              <span className="bg-gradient-to-r from-blue-400 via-cyan-400 to-orange-400 bg-clip-text text-transparent">run better</span>
            </h1>
            <p className="max-w-xl mx-auto lg:mx-0 text-base sm:text-lg text-slate-300 leading-relaxed font-sans">
              MultiSarv designs and builds custom software, mobile apps and cloud solutions for growing businesses across India.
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
                className="w-full sm:w-auto bg-slate-900/80 border border-slate-600 hover:border-slate-400 px-8 py-4 rounded-xl font-bold uppercase tracking-wider text-sm flex items-center justify-center gap-2 transition-all text-slate-100"
              >
                <span>Our Services</span>
              </Link>
            </div>
            <p className="text-sm text-slate-300 font-display tracking-wide">Innovate. Integrate. Inspire.</p>
          </div>
          <HeroVisual />
        </div>
      </section>

      {/* SERVICES PREVIEW */}
      <section className="py-16 sm:py-20 bg-white dark:bg-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-3 mb-12">
            <h2 className="text-sm font-bold tracking-widest text-blue-700 dark:text-cyan-400 uppercase font-mono">What we do</h2>
            <h3 className="text-2xl sm:text-3xl font-display font-bold text-slate-950 dark:text-white">Software services for every stage of your business</h3>
            <p className="max-w-xl mx-auto text-sm sm:text-base text-slate-600 dark:text-slate-300">Custom software, mobile apps and cloud solutions built around your business.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {SERVICES.slice(0, 3).map((serv) => (
              <Link key={serv.id} to={`/services/${serv.id}`} className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 hover:border-blue-400 hover:shadow-md transition-all block">
                <div className="p-3 bg-blue-50 dark:bg-sky-950/40 text-blue-700 dark:text-cyan-400 rounded-xl w-fit">
                  <ServiceIconComp icon={serv.icon} />
                </div>
                <h4 className="font-display font-semibold text-lg text-slate-900 dark:text-slate-100 mt-4">{serv.name}</h4>
                <p className="text-sm text-slate-600 dark:text-slate-300 mt-2 leading-relaxed">{serv.shortDesc}</p>
              </Link>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link to="/services" className="text-sm font-bold text-blue-700 dark:text-cyan-400 hover:underline inline-flex items-center gap-1.5">
              <span>View all services</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* INDUSTRIES */}
      <section className="py-16 sm:py-20 bg-slate-100 dark:bg-slate-900/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-3 mb-12">
            <h2 className="text-sm font-bold tracking-widest text-orange-700 dark:text-orange-400 uppercase font-mono">Industries we serve</h2>
            <h3 className="text-2xl sm:text-3xl font-display font-bold text-slate-950 dark:text-white">Experience across business sectors</h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {INDUSTRIES.map(({ name, desc, icon: Icon }) => (
              <div key={name} className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 flex items-start gap-4">
                <div className="p-3 bg-orange-50 dark:bg-orange-950/20 text-orange-700 dark:text-orange-400 rounded-xl shrink-0">
                  <Icon className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-display font-semibold text-base text-slate-900 dark:text-slate-100">{name}</h4>
                  <p className="text-sm text-slate-600 dark:text-slate-300 mt-1 leading-relaxed">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY MULTISARV */}
      <section className="py-16 sm:py-20 bg-white dark:bg-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-3 mb-12">
            <h2 className="text-sm font-bold tracking-widest text-blue-700 dark:text-cyan-400 uppercase font-mono">Why MultiSarv</h2>
            <h3 className="text-2xl sm:text-3xl font-display font-bold text-slate-950 dark:text-white">A practical technology partner</h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {STRENGTHS.map(({ title, desc, icon: Icon }) => (
              <div key={title} className="space-y-3">
                <div className="p-3 bg-blue-50 dark:bg-sky-950/40 text-blue-700 dark:text-cyan-400 rounded-xl w-fit">
                  <Icon className="w-6 h-6" />
                </div>
                <h4 className="font-display font-semibold text-base text-slate-900 dark:text-slate-100">{title}</h4>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-slate-950 text-white py-14 px-4">
        <div className="max-w-3xl mx-auto text-center space-y-5">
          <h3 className="text-2xl sm:text-3xl font-display font-bold">Have a project in mind?</h3>
          <p className="text-slate-300 text-base">Tell us what you need and our team will get back to you.</p>
          <Link to="/contact" className="inline-flex items-center gap-2 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-sm uppercase tracking-wider px-8 py-4 rounded-xl transition-colors">
            <span>Contact Us</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
