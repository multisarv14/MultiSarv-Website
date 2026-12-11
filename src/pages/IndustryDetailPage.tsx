import React from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowRight, Check, ChevronRight, Smartphone } from "lucide-react";
import { StatusBadge, WorkIconBadge } from "../components/WorkCard";
import { WORK, industryMeta } from "../data/work";
import { useSEO } from "../hooks/useSEO";
import { NOT_FOUND_META } from "../seo";

export default function IndustryDetailPage() {
  const { id } = useParams();
  const item = WORK.find((w) => w.id === id);

  useSEO(item ? industryMeta(item) : NOT_FOUND_META);

  if (!item) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center space-y-4">
        <h1 className="text-2xl font-display font-bold text-slate-950 dark:text-white">Industry not found</h1>
        <Link to="/work" className="inline-flex items-center gap-2 text-sm font-bold text-blue-700 dark:text-cyan-400 hover:underline">
          View all our work <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    );
  }

  const others = WORK.filter((w) => w.id !== item.id).slice(0, 3);

  return (
    <div>
      <section className="bg-slate-950 text-white py-14 sm:py-20 px-4">
        <div className="max-w-5xl mx-auto space-y-5">
          <nav className="flex items-center flex-wrap gap-2 text-sm text-slate-300" aria-label="Breadcrumb">
            <Link to="/" className="hover:text-cyan-400">Home</Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <Link to="/work" className="hover:text-cyan-400">Our Work</Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-white font-semibold">{item.industry}</span>
          </nav>
          <div className="flex flex-col sm:flex-row sm:items-center gap-4">
            <div className="p-4 bg-slate-900 border border-slate-700 text-cyan-400 rounded-2xl w-fit">
              <WorkIconBadge icon={item.icon} className="w-9 h-9" />
            </div>
            <div className="space-y-2">
              <div className="text-sm font-mono font-bold uppercase tracking-widest text-orange-400">{item.industry}</div>
              <h1 className="text-3xl sm:text-5xl font-display font-bold leading-tight">{item.title}</h1>
            </div>
          </div>
          <p className="text-base sm:text-lg text-slate-300 max-w-2xl">{item.summary}</p>
          <StatusBadge />
        </div>
      </section>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-8 space-y-3">
            <h2 className="text-xs font-mono font-bold uppercase tracking-widest text-slate-600 dark:text-slate-400">The problem</h2>
            <p className="text-base text-slate-700 dark:text-slate-300 leading-relaxed">{item.problem}</p>
          </div>
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-8 space-y-3">
            <h2 className="text-xs font-mono font-bold uppercase tracking-widest text-slate-600 dark:text-slate-400">What we are building</h2>
            <p className="text-base text-slate-700 dark:text-slate-300 leading-relaxed">{item.building}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <h2 className="text-xl font-display font-bold text-slate-950 dark:text-white">Planned capabilities</h2>
            <ul className="space-y-3">
              {item.modules.map((m) => (
                <li key={m} className="flex items-start gap-3 text-base text-slate-700 dark:text-slate-300">
                  <span className="w-6 h-6 bg-emerald-50 dark:bg-emerald-950/30 text-emerald-700 dark:text-emerald-400 rounded-lg flex items-center justify-center shrink-0">
                    <Check className="w-3.5 h-3.5" />
                  </span>
                  {m}
                </li>
              ))}
            </ul>
          </div>
          <div className="space-y-4">
            <h2 className="text-xl font-display font-bold text-slate-950 dark:text-white">Platforms</h2>
            <div className="flex flex-wrap gap-2">
              {item.platforms.map((p) => (
                <span key={p} className="inline-flex items-center gap-2 bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 text-sm font-semibold px-4 py-2 rounded-lg">
                  <Smartphone className="w-4 h-4" />{p}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="bg-slate-950 text-white rounded-3xl p-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h2 className="text-xl font-display font-bold">Interested in this area?</h2>
            <p className="text-slate-300 mt-1 text-sm sm:text-base">Talk to us about your requirements.</p>
          </div>
          <Link to={`/contact?service=${encodeURIComponent(`${item.industry}: ${item.title}`)}`} className="shrink-0 inline-flex items-center gap-2 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-sm uppercase tracking-wider px-7 py-3.5 rounded-xl">
            <span>Contact Us</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="space-y-4">
          <h2 className="text-xl font-display font-bold text-slate-950 dark:text-white">More of our work</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {others.map((o) => (
              <Link key={o.id} to={`/industries/${o.id}`} className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-blue-400 rounded-2xl p-5 space-y-1 transition-all">
                <div className="text-xs font-mono font-bold uppercase tracking-widest text-orange-700 dark:text-orange-400">{o.industry}</div>
                <div className="font-display font-semibold text-slate-950 dark:text-white">{o.title}</div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
