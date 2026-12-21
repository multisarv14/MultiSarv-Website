import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import Icon from "../components/Icon";
import { useSEO } from "../hooks/useSEO";
import { safeUrl, useSiteContent } from "../hooks/useSiteContent";
import { PAGE_META } from "../seo";

const CARD_COLORS = [
  "border-blue-100 hover:border-blue-400 text-blue-600 dark:text-cyan-400",
  "border-cyan-100 hover:border-cyan-400 text-cyan-600 dark:text-cyan-400",
  "border-orange-100 hover:border-orange-400 text-orange-500",
];

export default function AboutPage() {
  useSEO(PAGE_META["/about"]);
  const { about } = useSiteContent().content;
  const storyImage = safeUrl(about.imageUrl);
  const founderImage = safeUrl(about.founder.imageUrl);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">

      {/* Header */}
      <div className="text-center space-y-4">
        <span className="text-blue-600 dark:text-cyan-400 font-mono font-bold text-xs uppercase tracking-widest">{about.kicker}</span>
        <h1 className="text-3xl sm:text-4xl font-display font-bold text-slate-950 dark:text-white">{about.title}</h1>
        <p className="max-w-lg mx-auto text-base text-slate-600 dark:text-slate-300 font-sans">{about.intro}</p>
      </div>

      {/* Company Story */}
      <div className="bg-gradient-to-tr from-slate-900 to-slate-950 text-white rounded-3xl p-8 sm:p-12 border border-slate-800">
        <div className={storyImage ? "grid grid-cols-1 lg:grid-cols-2 gap-8 items-center" : ""}>
          <div className="max-w-3xl">
            <span className="text-cyan-400 font-mono font-bold text-xs uppercase tracking-widest">{about.storyKicker}</span>
            <h2 className="text-2xl sm:text-3xl font-display font-bold mt-2 mb-4">{about.storyTitle}</h2>
            {about.storyParagraphs.map((p, i) => (
              <p key={i} className={`text-slate-300 text-sm leading-relaxed ${i > 0 ? "mt-4" : ""}`}>{p}</p>
            ))}
          </div>
          {storyImage && <img src={storyImage} alt="" loading="lazy" className="w-full rounded-2xl border border-slate-700 object-cover max-h-80" />}
        </div>
      </div>

      {/* Vision, mission and strategy */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6">
        {about.cards.map((val, idx) => {
          const color = CARD_COLORS[idx % CARD_COLORS.length];
          return (
            <div key={idx} className={`bg-white dark:bg-slate-900 border dark:border-slate-800 ${color} px-6 py-8 rounded-3xl space-y-4 transition-all shadow-sm hover:-translate-y-0.5`}>
              <div className={`p-3 bg-slate-50 dark:bg-slate-800 w-fit rounded-2xl ${color}`}>
                <Icon name={val.icon} className="w-6 h-6" />
              </div>
              <h4 className="font-display font-bold text-lg text-slate-950 dark:text-white">{val.title}</h4>
              <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 leading-relaxed font-sans">{val.desc}</p>
            </div>
          );
        })}
      </div>

      {/* Leadership */}
      {about.founder.name && (
        <div className="space-y-6 pt-4 border-t border-slate-200 dark:border-slate-800">
          <div className="text-center md:text-left space-y-1">
            <span className="text-xs font-mono tracking-widest uppercase font-bold text-slate-600 dark:text-slate-400">{about.founder.heading}</span>
            <h3 className="text-xl sm:text-2xl font-display font-bold text-slate-950 dark:text-white">{about.founder.title}</h3>
          </div>
          <div id="leadership-grid" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800">
              {founderImage ? (
                <img src={founderImage} alt="" loading="lazy" className="w-14 h-14 rounded-xl object-cover mb-4" />
              ) : (
                <div className="w-14 h-14 rounded-xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center font-bold text-slate-700 dark:text-slate-300 font-mono text-xl mb-4" aria-hidden="true">
                  {about.founder.name.replace(/^(Mr|Mrs|Ms|Dr)\.?\s+/i, "").charAt(0).toUpperCase()}
                </div>
              )}
              <div className="font-bold text-base text-slate-950 dark:text-white font-display">{about.founder.name}</div>
              <div className="text-sm text-blue-700 dark:text-cyan-400 mt-0.5">{about.founder.role}</div>
            </div>
          </div>
        </div>
      )}

      {/* Tech Stack */}
      {about.tech.length > 0 && (
        <div className="bg-white dark:bg-slate-900 rounded-3xl p-8 border border-slate-100 dark:border-slate-800 space-y-6">
          <h3 className="font-display font-bold text-xl text-slate-950 dark:text-white">{about.techHeading}</h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {about.tech.map((tech, i) => (
              <div key={i} className="bg-slate-50 dark:bg-slate-950 p-4 rounded-2xl border border-slate-100 dark:border-slate-800 space-y-1">
                <div className="font-bold text-sm text-slate-900 dark:text-white">{tech.name}</div>
                <div className="text-xs text-slate-400">{tech.desc}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* CTA */}
      <div className="text-center space-y-4 py-8">
        <h3 className="text-2xl font-display font-bold text-slate-950 dark:text-white">{about.ctaTitle}</h3>
        <div className="flex flex-wrap justify-center gap-4">
          <Link to="/contact" className="bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs uppercase tracking-wider px-6 py-3.5 rounded-xl inline-flex items-center gap-2 transition-transform hover:scale-103">
            <span>Contact Our Team</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link to="/services" className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 font-bold text-xs uppercase tracking-wider px-6 py-3.5 rounded-xl inline-flex items-center gap-2 transition-all hover:border-blue-400">
            <span>Our Services</span>
          </Link>
        </div>
      </div>

    </div>
  );
}
