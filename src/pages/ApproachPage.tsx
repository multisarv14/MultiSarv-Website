import React from "react";
import { Link } from "react-router-dom";
import { Circle, KeyRound, Languages, ShieldCheck, Smile, Lock, Globe, Users, Zap, Heart, CheckCircle, Cloud } from "lucide-react";
import { useSEO } from "../hooks/useSEO";
import { useApproach } from "../hooks/useApproach";

// Icon names editable in core map to these lucide icons; unknown names show a plain circle.
const ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  KeyRound, Languages, ShieldCheck, Smile, Lock, Globe, Users, Zap, Heart, CheckCircle, Cloud, Circle,
};

export default function ApproachPage() {
  const page = useApproach();
  useSEO({ title: page.metaTitle, description: page.metaDescription });

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      <div className="text-center space-y-4">
        <span className="text-blue-700 dark:text-cyan-400 font-mono font-bold text-xs uppercase tracking-widest">{page.eyebrow}</span>
        <h1 className="text-3xl sm:text-4xl font-display font-bold text-slate-950 dark:text-white">{page.title}</h1>
        <p className="max-w-lg mx-auto text-base text-slate-600 dark:text-slate-300 font-sans">{page.intro}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {page.sections.map((s) => {
          const Icon = ICONS[s.icon] ?? Circle;
          return (
            <section key={s.id} className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 px-6 py-8 rounded-3xl space-y-4 shadow-sm">
              <div className="p-3 bg-slate-50 dark:bg-slate-800 w-fit rounded-2xl text-blue-700 dark:text-cyan-400">
                <Icon className="w-6 h-6" />
              </div>
              <h2 className="text-lg font-display font-bold text-slate-950 dark:text-white">{s.title}</h2>
              <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">{s.body}</p>
            </section>
          );
        })}
      </div>

      {page.ctaLabel && (
        <div className="text-center">
          <Link to={page.ctaLink.startsWith("/") ? page.ctaLink : "/contact"} className="inline-block bg-blue-700 hover:bg-blue-800 text-white font-semibold text-sm px-6 py-3 rounded-xl">{page.ctaLabel}</Link>
        </div>
      )}
    </div>
  );
}
