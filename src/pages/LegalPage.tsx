import React, { useMemo } from "react";
import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";
import { useSEO } from "../hooks/useSEO";
import { useLegalPage } from "../hooks/useLegalPage";
import { sanitizeLegalHtml } from "../lib/sanitize";
import { LegalSlug } from "../data/legal";
import { PAGE_META } from "../seo";

// CMS rich-text page (Privacy Policy / Terms of Use). Content comes from Firestore
// legalPages/{slug} (edited in core) and is sanitized before rendering.
export default function LegalPage({ slug }: { slug: LegalSlug }) {
  useSEO(PAGE_META[`/${slug}`]);
  const doc = useLegalPage(slug);
  const { html, toc } = useMemo(() => sanitizeLegalHtml(doc.contentHtml), [doc.contentHtml]);

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8 font-sans">
      <nav className="flex items-center gap-2 text-xs text-slate-500 font-mono" aria-label="Breadcrumb">
        <Link to="/" className="hover:text-cyan-400 transition-colors">Home</Link>
        <ChevronRight className="w-3 h-3" />
        <span className="text-slate-800 dark:text-slate-200 font-semibold">{doc.title}</span>
      </nav>

      <header className="space-y-2">
        <h1 className="text-3xl sm:text-4xl font-display font-bold text-slate-950 dark:text-white">{doc.title}</h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">Last updated: {doc.lastUpdated}</p>
      </header>

      {toc.length > 2 && (
        <nav aria-label="Table of contents" className="bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl p-5">
          <h2 className="font-display font-semibold text-sm text-slate-950 dark:text-white mb-2">Contents</h2>
          <ul className="space-y-1 text-sm">
            {toc.map((t) => (
              <li key={t.id} className={t.level === 3 ? "pl-4" : ""}>
                <a href={`#${t.id}`} className="text-blue-700 dark:text-cyan-400 hover:underline">{t.text}</a>
              </li>
            ))}
          </ul>
        </nav>
      )}

      <article
        className="text-base leading-7 text-slate-700 dark:text-slate-300 max-w-none
          [&_h2]:scroll-mt-24 [&_h2]:text-xl [&_h2]:font-display [&_h2]:font-bold [&_h2]:text-slate-950 dark:[&_h2]:text-white [&_h2]:mt-10 [&_h2]:mb-3
          [&_h3]:scroll-mt-24 [&_h3]:text-lg [&_h3]:font-display [&_h3]:font-semibold [&_h3]:text-slate-950 dark:[&_h3]:text-white [&_h3]:mt-6 [&_h3]:mb-2
          [&_h4]:font-semibold [&_h4]:text-slate-950 dark:[&_h4]:text-white [&_h4]:mt-4 [&_h4]:mb-1
          [&_p]:mb-4 [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:mb-4 [&_ol]:list-decimal [&_ol]:pl-6 [&_ol]:mb-4 [&_li]:mb-1.5
          [&_a]:text-blue-700 dark:[&_a]:text-cyan-400 [&_a]:underline [&_strong]:text-slate-950 dark:[&_strong]:text-white
          [&_blockquote]:border-l-4 [&_blockquote]:border-slate-300 dark:[&_blockquote]:border-slate-700 [&_blockquote]:pl-4 [&_blockquote]:italic [&_blockquote]:mb-4
          [&_table]:w-full [&_table]:mb-4 [&_th]:text-left [&_th]:border [&_th]:border-slate-200 dark:[&_th]:border-slate-700 [&_th]:p-2 [&_td]:border [&_td]:border-slate-200 dark:[&_td]:border-slate-700 [&_td]:p-2"
        // Sanitized above by the allowlist in lib/sanitize.ts.
        dangerouslySetInnerHTML={{ __html: html }}
      />

      <p className="text-sm text-slate-500 dark:text-slate-400 border-t border-slate-100 dark:border-slate-800 pt-6">
        Questions? <Link to="/contact" className="text-blue-700 dark:text-cyan-400 underline">Contact us</Link>.
      </p>
    </div>
  );
}
