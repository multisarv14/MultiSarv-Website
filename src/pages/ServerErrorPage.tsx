import React from "react";

// Plain anchors on purpose: this page can render outside the router when the app crashes.
export default function ServerErrorPage() {
  return (
    <div className="max-w-2xl mx-auto px-4 py-24 text-center space-y-6">
      <div className="text-6xl font-display font-extrabold bg-gradient-to-r from-blue-400 via-cyan-400 to-orange-400 bg-clip-text text-transparent">500</div>
      <h1 className="text-3xl font-display font-bold text-slate-950 dark:text-white">Something went wrong</h1>
      <p className="text-slate-500">We hit an unexpected problem. Please try again, or come back in a few minutes.</p>
      <div className="flex flex-wrap justify-center gap-3">
        <button type="button" onClick={() => window.location.reload()} className="bg-blue-600 hover:bg-blue-500 text-white px-6 py-3 rounded-xl font-bold text-xs uppercase tracking-wider">
          Try again
        </button>
        <a href="/" className="border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 px-6 py-3 rounded-xl font-bold text-xs uppercase tracking-wider">
          Back to Home
        </a>
      </div>
    </div>
  );
}
