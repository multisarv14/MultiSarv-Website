import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import DomainGrid from "../components/DomainGrid";
import { useSEO } from "../hooks/useSEO";
import { PAGE_META } from "../seo";

export default function WhatWeBuildPage() {
  useSEO(PAGE_META["/what-we-build"]);

  return (
    <div>
      <section className="py-16 sm:py-20 bg-slate-100 dark:bg-slate-900/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-3 mb-12">
            <p className="text-sm font-bold tracking-widest uppercase font-mono text-orange-700 dark:text-orange-400">What we build</p>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-slate-950 dark:text-white">Areas we are building in</h1>
            <p className="max-w-2xl mx-auto text-base text-slate-600 dark:text-slate-300">
              These are the areas MultiSarv is building in.
            </p>
          </div>
          <DomainGrid headingLevel="h3" />
        </div>
      </section>

      <section className="bg-gradient-to-r from-blue-700 to-cyan-600 text-white py-14 px-4">
        <div className="max-w-3xl mx-auto text-center space-y-5">
          <h2 className="text-2xl sm:text-3xl font-display font-bold">Want early access?</h2>
          <p className="text-blue-50 text-base">Tell us what you are interested in and we will keep you informed.</p>
          <Link
            to="/contact?service=Early%20access"
            className="inline-flex items-center gap-2 bg-white text-slate-950 hover:bg-slate-100 font-bold text-sm uppercase tracking-wider px-8 py-4 rounded-xl transition-colors focus:outline-none focus-visible:ring-4 focus-visible:ring-white/60"
          >
            <span>Early access</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </div>
  );
}
