import React from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight, Smartphone, Cloud, BarChart3, Users,
  Home, Car, UtensilsCrossed, Landmark, GraduationCap, HeartPulse, ShoppingBag, Layers
} from "lucide-react";
import { INDUSTRIES } from "../data/industries";
import { useSEO } from "../hooks/useSEO";
import { useHomeContent } from "../hooks/useHomeContent";
import EarlyAccessForm from "../components/EarlyAccessForm";
import { PAGE_META } from "../seo";

const ICONS = { Home, Car, UtensilsCrossed, Landmark, Users, GraduationCap, HeartPulse, ShoppingBag };
// Domain icons are looked up by domain id; unknown (newly added) domains get a generic icon.
const ICON_BY_ID: Record<string, React.ElementType> = Object.fromEntries(INDUSTRIES.map((i) => [i.id, ICONS[i.icon]]));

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
      {kicker && <p className={`text-sm font-bold tracking-widest uppercase font-mono ${tone === "orange" ? "text-orange-700 dark:text-orange-400" : "text-blue-700 dark:text-cyan-400"}`}>{kicker}</p>}
      <h2 className="text-2xl sm:text-3xl lg:text-4xl font-display font-bold text-slate-950 dark:text-white">{title}</h2>
      {intro && <p className="max-w-2xl mx-auto text-base text-slate-600 dark:text-slate-300">{intro}</p>}
    </div>
  );
}

export default function HomePage() {
  useSEO(PAGE_META["/"]);
  const { home, domains } = useHomeContent();
  const { hero } = home;

  return (
    <div>
      {/* HERO */}
      <section id="hero-banner" className="relative overflow-hidden bg-slate-950 text-white py-16 sm:py-20 lg:py-28 px-4 sm:px-6 lg:px-8">
        <div className="absolute top-0 start-0 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 end-0 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="max-w-7xl mx-auto relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-12 items-center">
          <div className="space-y-6 text-center lg:text-start">
            {hero.eyebrow && (
              <p className="inline-block bg-slate-900 border border-slate-700 px-4 py-1.5 rounded-full text-sm font-semibold text-cyan-300">{hero.eyebrow}</p>
            )}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-extrabold tracking-tight leading-tight">{hero.headline}</h1>
            {hero.subtext && <p className="max-w-xl mx-auto lg:mx-0 text-base sm:text-lg text-slate-300 leading-relaxed font-sans">{hero.subtext}</p>}
            <div className="flex flex-col sm:flex-row justify-center lg:justify-start items-center gap-4 pt-2">
              <a
                href="#early-access"
                className="w-full sm:w-auto bg-gradient-to-r from-blue-700 to-cyan-700 hover:from-blue-600 hover:to-cyan-600 px-8 py-4 rounded-xl font-bold uppercase tracking-wider text-sm flex items-center justify-center gap-2 shadow-lg shadow-blue-500/25 transition-all text-white"
              >
                <span>{hero.primaryLabel}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
              <Link
                to="/contact"
                className="w-full sm:w-auto bg-slate-900/80 border border-slate-600 hover:border-slate-400 px-8 py-4 rounded-xl font-bold uppercase tracking-wider text-sm flex items-center justify-center transition-all text-slate-100"
              >
                {hero.secondaryLabel}
              </Link>
            </div>
          </div>
          {hero.imageUrl ? (
            <img
              src={hero.imageUrl}
              alt={hero.imageAlt}
              width={800}
              height={600}
              fetchPriority="high"
              className="w-full h-auto rounded-2xl border border-slate-700 shadow-2xl object-cover"
            />
          ) : (
            <HeroVisual />
          )}
        </div>
      </section>

      {/* WHAT WE BUILD */}
      <section id="what-we-build" className="py-16 sm:py-20 bg-slate-100 dark:bg-slate-900/40 scroll-mt-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading tone="orange" kicker={home.domains.kicker} title={home.domains.title} intro={home.domains.intro} />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {domains.map((d) => {
              const Icon = ICON_BY_ID[d.id] ?? Layers;
              return (
                <div key={d.id} className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-3">
                  <div className="p-3 bg-orange-50 dark:bg-orange-950/20 text-orange-700 dark:text-orange-400 rounded-xl w-fit">
                    <Icon className="w-6 h-6" aria-hidden="true" />
                  </div>
                  <h3 className="font-display font-semibold text-lg text-slate-900 dark:text-slate-100">{d.name}</h3>
                  {d.line && <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{d.line}</p>}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* OUR APPROACH */}
      <section id="our-approach" className="py-16 sm:py-20 bg-white dark:bg-slate-950 scroll-mt-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading kicker={home.approach.kicker} title={home.approach.title} />
          <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {home.approach.points.map((p, i) => (
              <li key={i} className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 space-y-3">
                <span className="text-3xl font-display font-extrabold text-slate-500 dark:text-slate-400" aria-hidden="true">0{i + 1}</span>
                <h3 className="font-display font-semibold text-lg text-slate-900 dark:text-slate-100">{p.title}</h3>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{p.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* CLOSING CTA + EARLY ACCESS FORM */}
      <section id="early-access" className="bg-gradient-to-r from-blue-800 to-cyan-800 text-white py-14 px-4 scroll-mt-24">
        <div className="max-w-3xl mx-auto text-center space-y-6">
          <h2 className="text-2xl sm:text-3xl font-display font-bold">{home.cta.title}</h2>
          {home.cta.text && <p className="text-blue-50 text-base">{home.cta.text}</p>}
          <EarlyAccessForm />
        </div>
      </section>
    </div>
  );
}
