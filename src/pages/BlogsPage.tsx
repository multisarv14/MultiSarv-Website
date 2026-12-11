import React, { useState } from "react";
import { Link } from "react-router-dom";
import { BookOpen, Calendar, Clock, ArrowRight } from "lucide-react";
import { useBlogs } from "../hooks/useBlogs";
import { useSEO } from "../hooks/useSEO";
import { PAGE_META } from "../seo";
import { makeExcerpt } from "../lib/markdown";
import { Blog } from "../types";

function BlogCard({ blog }: { blog: Blog }) {
  return (
    <article id={blog.id} className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col justify-between hover:border-blue-400 dark:hover:border-blue-500 transition-all">
      <div className="space-y-4">
        <div className="flex items-center justify-between gap-2 flex-wrap">
          <span className="bg-orange-50 dark:bg-orange-950/20 text-orange-700 dark:text-orange-400 text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full font-mono">
            {blog.category}
          </span>
          <span className="text-xs font-mono text-slate-600 dark:text-slate-400 flex items-center gap-1">
            <Calendar className="w-3 h-3" />{blog.date}
          </span>
        </div>
        <h3 className="text-lg sm:text-xl font-display font-bold text-slate-950 dark:text-white leading-snug">
          <Link to={`/blogs/${blog.id}`} className="hover:text-blue-700 dark:hover:text-cyan-400">{blog.title}</Link>
        </h3>
        <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed font-sans line-clamp-3">
          {makeExcerpt(blog.snippet, blog.content)}
        </p>
      </div>
      <div className="pt-4 mt-6 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
        {blog.readTime ? (
          <span className="text-xs text-slate-600 dark:text-slate-400 font-mono flex items-center gap-1">
            <Clock className="w-3 h-3" />{blog.readTime}
          </span>
        ) : <span />}
        <Link
          to={`/blogs/${blog.id}`}
          className="text-blue-700 dark:text-cyan-400 font-bold text-sm flex items-center gap-1 hover:underline"
        >
          <span>Read more</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </article>
  );
}

export default function BlogsPage() {
  useSEO(PAGE_META["/blogs"]);

  const { blogs } = useBlogs();
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  const categories = ["all", ...Array.from(new Set(blogs.map((b) => b.category)))];
  const filtered = selectedCategory === "all" ? blogs : blogs.filter((b) => b.category === selectedCategory);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">

      {/* Header */}
      <div className="text-center space-y-3">
        <span className="text-blue-700 dark:text-cyan-400 font-mono font-bold text-xs uppercase tracking-widest">Insights</span>
        <h1 className="text-3xl sm:text-4xl font-display font-bold text-slate-950 dark:text-white">MultiSarv Blog</h1>
        <p className="max-w-lg mx-auto text-base text-slate-600 dark:text-slate-300">Practical articles on business software, automation, cloud and security.</p>
      </div>

      {/* Category Filter */}
      {categories.length > 1 && (
        <div className="flex flex-wrap gap-2 justify-center">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all ${selectedCategory === cat ? "bg-blue-600 text-white shadow-md" : "bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border border-slate-300 dark:border-slate-800 hover:border-blue-400"}`}
            >
              {cat === "all" ? `All Articles (${blogs.length})` : cat}
            </button>
          ))}
        </div>
      )}

      {/* Blog Grid */}
      {filtered.length === 0 ? (
        <div className="text-center py-20 space-y-4">
          <BookOpen className="w-16 h-16 text-slate-300 dark:text-slate-700 mx-auto" />
          <h3 className="font-display font-bold text-xl text-slate-950 dark:text-white">No articles yet</h3>
          <p className="text-sm text-slate-600 dark:text-slate-300">New articles are coming soon. Check back later!</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filtered.map((blog) => (
            <React.Fragment key={blog.id}>
              <BlogCard blog={blog} />
            </React.Fragment>
          ))}
        </div>
      )}
    </div>
  );
}
