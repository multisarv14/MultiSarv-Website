import React, { useState } from "react";
import { CheckCircle, RefreshCw, Send } from "lucide-react";

// Early access sign-up: name + email, stored in Firestore collection earlyAccess.
export default function EarlyAccessForm() {
  const [form, setForm] = useState({ name: "", email: "" });
  const [state, setState] = useState<{ loading: boolean; done: boolean; error: string | null }>({
    loading: false, done: false, error: null,
  });

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim()) {
      setState({ loading: false, done: false, error: "Please enter your name and email." });
      return;
    }
    setState({ loading: true, done: false, error: null });
    try {
      const [{ db }, { doc, setDoc }] = await Promise.all([import("../lib/firebase"), import("firebase/firestore")]);
      const id = `EA-${Date.now()}-${Math.floor(1000 + Math.random() * 9000)}`;
      await setDoc(doc(db, "earlyAccess", id), {
        name: form.name.trim(),
        email: form.email.trim(),
        createdAt: new Date().toISOString(),
      });
      setForm({ name: "", email: "" });
      setState({ loading: false, done: true, error: null });
    } catch (err) {
      console.error("Early access submit failed:", err);
      setState({ loading: false, done: false, error: "Sorry, we could not save your details. Please try again." });
    }
  };

  if (state.done) {
    return (
      <div role="status" className="bg-white/10 border border-white/30 rounded-2xl p-6 flex items-center justify-center gap-3 text-white">
        <CheckCircle className="w-6 h-6 shrink-0" aria-hidden="true" />
        <span className="font-semibold">Thank you. We will be in touch.</span>
      </div>
    );
  }

  const input = "w-full bg-white text-slate-900 placeholder:text-slate-500 rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-slate-950";
  return (
    <form onSubmit={submit} className="space-y-4 text-start" noValidate>
      {state.error && <p role="alert" className="bg-white text-red-700 text-sm font-semibold p-3 rounded-xl">{state.error}</p>}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="ea-name" className="block text-sm font-semibold mb-1.5">Name</label>
          <input id="ea-name" name="name" autoComplete="name" required maxLength={100} value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })} className={input} />
        </div>
        <div>
          <label htmlFor="ea-email" className="block text-sm font-semibold mb-1.5">Email</label>
          <input id="ea-email" name="email" type="email" autoComplete="email" required maxLength={100} value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })} className={input} />
        </div>
      </div>
      <button type="submit" disabled={state.loading}
        className="w-full sm:w-auto bg-white text-slate-950 hover:bg-slate-100 font-bold text-sm uppercase tracking-wider px-8 py-4 rounded-xl inline-flex items-center justify-center gap-2 cursor-pointer disabled:opacity-70">
        {state.loading ? <RefreshCw className="w-4 h-4 animate-spin" aria-hidden="true" /> : <Send className="w-4 h-4" aria-hidden="true" />}
        <span>{state.loading ? "Sending..." : "Get early access"}</span>
      </button>
    </form>
  );
}
