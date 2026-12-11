import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import WorkCard from "../components/WorkCard";
import { WORK } from "../data/work";
import { useSEO } from "../hooks/useSEO";
import { PAGE_META } from "../seo";

export default function WorkPage() {
  useSEO(PAGE_META["/work"]);

  return (
    <div>
      <section className="bg-slate-950 text-white py-16 sm:py-20 px-4">
        <div className="max-w-4xl mx-auto text-center space-y-4">
          <span className="text-cyan-300 font-mono font-bold text-xs uppercase tracking-widest">Our Work</span>
          <h1 className="text-3xl sm:text-5xl font-display font-bold leading-tight">Solutions we are building across industries</h1>
          <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto">
            Each project starts with a real operational problem. These are the solutions currently in development at MultiSarv.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {WORK.map((item) => (
            <WorkCard key={item.id} item={item} />
          ))}
        </div>

        <div className="mt-14 bg-slate-950 text-white rounded-3xl p-8 sm:p-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h2 className="text-xl sm:text-2xl font-display font-bold">Have a similar problem in your business?</h2>
            <p className="text-slate-300 mt-2 text-sm sm:text-base">Tell us about it and we will suggest a practical approach.</p>
          </div>
          <Link to="/contact" className="shrink-0 inline-flex items-center gap-2 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-sm uppercase tracking-wider px-7 py-3.5 rounded-xl">
            <span>Talk to Our Team</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
