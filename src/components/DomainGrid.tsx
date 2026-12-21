import React from "react";
import { domainIcon } from "../data/domains";
import { useDomains } from "../hooks/useDomains";

// Domain cards shared by /what-we-build and the Home page section.
// Cards are plain content (not links), so they need no tab stops; each is a list
// item with a heading so screen readers announce "list, N items" and the name.
export default function DomainGrid({ headingLevel = "h3" }: { headingLevel?: "h3" | "h4" }) {
  const domains = useDomains();
  const Heading = headingLevel;

  if (domains === null) {
    return <div className="min-h-[12rem]" aria-busy="true" aria-live="polite" />;
  }
  if (domains.length === 0) return null;

  return (
    <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 list-none p-0 m-0">
      {domains.map((d) => {
        const Icon = domainIcon(d.icon);
        return (
          <li key={d.id} className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-3">
            <div className="p-3 bg-orange-50 dark:bg-orange-950/20 text-orange-700 dark:text-orange-400 rounded-xl w-fit">
              <Icon className="w-6 h-6" aria-hidden="true" focusable="false" />
            </div>
            <Heading className="font-display font-semibold text-lg text-slate-900 dark:text-slate-100">{d.name}</Heading>
            {d.description && <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{d.description}</p>}
          </li>
        );
      })}
    </ul>
  );
}
