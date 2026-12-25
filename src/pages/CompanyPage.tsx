import React from "react";
import { useSEO } from "../hooks/useSEO";
import { PAGE_META } from "../seo";
import CompanyDetails from "../components/CompanyDetails";

export default function CompanyPage() {
  useSEO(PAGE_META["/company"]);

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      <h1 className="text-center text-3xl sm:text-4xl font-display font-bold text-slate-950 dark:text-white">Company Information</h1>
      <div className="bg-slate-900 p-6 sm:p-8 rounded-3xl border border-slate-800">
        <CompanyDetails />
      </div>
    </div>
  );
}
