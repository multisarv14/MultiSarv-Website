import React from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, Calendar, Clock } from "lucide-react";
import { useBlogs } from "../hooks/useBlogs";
import { useSEO } from "../hooks/useSEO";
import { NOT_FOUND_META } from "../seo";
import { makeExcerpt, renderMarkdown } from "../lib/markdown";

export default function BlogDetailPage() {
  const { id } = useParams();
  const { blogs, loading } = useBlogs();
  const blog = blogs.find((b) => b.id === id);

  useSEO(
    blog
      ? { title: blog.title, description: blog.metaDescription || makeExcerpt(blog.snippet, blog.content) }
      : loading
        ? { title: "Blogs" }
        : NOT_FOUND_META
  );

  if (!blog) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center space-y-4">
        {loading ? (
          <div className="min-h-[40vh]" aria-busy="true" />
        ) : (
          <>
            <h1 className="text-2xl font-display font-bold text-slate-950 dark:text-white">Article not found</h1>
            <p className="text-sm text-slate-600 dark:text-slate-300">This article may have been moved or unpublished.</p>
            <Link to="/blogs" className="inline-flex items-center gap-2 text-sm font-bold text-blue-700 dark:text-cyan-400 hover:underline">
              <ArrowLeft className="w-4 h-4" /> Back to all articles
            </Link>
          </>
        )}
      </div>
    );
  }

  return (
    <article className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      <Link to="/blogs" className="inline-flex items-center gap-2 text-sm font-bold text-blue-700 dark:text-cyan-400 hover:underline">
        <ArrowLeft className="w-4 h-4" /> All articles
      </Link>

      <header className="space-y-4">
        <span className="bg-orange-50 dark:bg-orange-950/20 text-orange-700 dark:text-orange-400 text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full font-mono">
          {blog.category}
        </span>
        <h1 className="text-3xl sm:text-4xl font-display font-bold text-slate-950 dark:text-white leading-tight">{blog.title}</h1>
        <div className="flex items-center gap-4 text-sm text-slate-600 dark:text-slate-400">
          <span className="flex items-center gap-1.5"><Calendar className="w-4 h-4" />{blog.date}</span>
          {blog.readTime && <span className="flex items-center gap-1.5"><Clock className="w-4 h-4" />{blog.readTime}</span>}
        </div>
      </header>

      <div className="space-y-4 text-base leading-relaxed text-slate-700 dark:text-slate-300 font-sans">
        {renderMarkdown(blog.content ?? "")}
      </div>
    </article>
  );
}
