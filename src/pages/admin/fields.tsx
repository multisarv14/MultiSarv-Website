import React, { useEffect, useRef, useState } from "react";
import { ArrowDown, ArrowUp, Plus, RotateCcw, Save, Trash2 } from "lucide-react";
import { ICON_NAMES } from "../../components/Icon";
import { useSiteContent } from "../../hooks/useSiteContent";
import type { SiteContent, SiteDocKey } from "../../data/siteContent";

export interface AdminActions {
  saveSiteDoc: (key: SiteDocKey, data: unknown) => Promise<boolean>;
  resetSiteDoc: (key: SiteDocKey) => Promise<boolean>;
}

const input =
  "w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-3 py-2 text-sm text-slate-900 dark:text-white outline-none focus:border-cyan-500";
const labelCls = "text-[11px] font-mono font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 block mb-1";

export function Field({ label, value, onChange, type = "text", hint, placeholder }: {
  label: string; value: string | number; onChange: (v: string) => void;
  type?: "text" | "url" | "number" | "email" | "textarea"; hint?: string; placeholder?: string;
}) {
  return (
    <label className="block">
      <span className={labelCls}>{label}</span>
      {type === "textarea" ? (
        <textarea className={`${input} resize-y`} rows={3} value={value} placeholder={placeholder} onChange={(e) => onChange(e.target.value)} />
      ) : (
        <input className={input} type={type} value={value} placeholder={placeholder} onChange={(e) => onChange(e.target.value)} />
      )}
      {hint && <span className="text-[11px] text-slate-400 mt-1 block">{hint}</span>}
    </label>
  );
}

// One entry per line, stored as a string array.
export function LinesField({ label, value, onChange, hint }: { label: string; value: string[]; onChange: (v: string[]) => void; hint?: string }) {
  const [text, setText] = useState(value.join("\n"));
  const last = useRef(value);
  useEffect(() => {
    // Re-sync only when the value changed from outside (reset or reload), not while typing.
    if (JSON.stringify(last.current) !== JSON.stringify(value)) setText(value.join("\n"));
    last.current = value;
  }, [value]);
  return (
    <label className="block">
      <span className={labelCls}>{label}</span>
      <textarea
        className={`${input} resize-y`}
        rows={Math.min(8, Math.max(3, value.length + 1))}
        value={text}
        onChange={(e) => {
          setText(e.target.value);
          const next = e.target.value.split("\n").map((l) => l.trim()).filter(Boolean);
          last.current = next;
          onChange(next);
        }}
      />
      <span className="text-[11px] text-slate-400 mt-1 block">{hint ?? "One item per line."}</span>
    </label>
  );
}

export function Toggle({ label, checked, onChange }: { label: string; checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <label className="inline-flex items-center gap-2 cursor-pointer select-none text-sm text-slate-700 dark:text-slate-200">
      <input type="checkbox" className="w-4 h-4 accent-cyan-500" checked={checked} onChange={(e) => onChange(e.target.checked)} />
      <span>{label}</span>
    </label>
  );
}

export function IconSelect({ value, onChange, label = "Icon" }: { value: string; onChange: (v: string) => void; label?: string }) {
  return (
    <label className="block">
      <span className={labelCls}>{label}</span>
      <select className={input} value={value} onChange={(e) => onChange(e.target.value)}>
        {!ICON_NAMES.includes(value) && <option value={value}>{value}</option>}
        {ICON_NAMES.map((n) => <option key={n} value={n}>{n}</option>)}
      </select>
    </label>
  );
}

export function Card({ title, children }: { title?: string; children: React.ReactNode }) {
  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl p-5 space-y-4">
      {title && <h3 className="font-display font-semibold text-base text-slate-950 dark:text-white">{title}</h3>}
      {children}
    </div>
  );
}

export const Grid = ({ children, cols = 2 }: { children: React.ReactNode; cols?: 1 | 2 | 3 }) => (
  <div className={`grid grid-cols-1 gap-4 ${cols === 2 ? "sm:grid-cols-2" : cols === 3 ? "sm:grid-cols-3" : ""}`}>{children}</div>
);

// Editable list with add, delete and move up/down. Array order = display order.
export function ListEditor<T>({ items, onChange, newItem, render, addLabel = "Add item", itemTitle, confirmDelete }: {
  items: T[]; onChange: (items: T[]) => void; newItem: () => T;
  render: (item: T, update: (patch: Partial<T>) => void, index: number) => React.ReactNode;
  addLabel?: string; itemTitle?: (item: T, index: number) => string; confirmDelete?: string;
}) {
  const move = (i: number, d: -1 | 1) => {
    const j = i + d;
    if (j < 0 || j >= items.length) return;
    const next = [...items];
    [next[i], next[j]] = [next[j], next[i]];
    onChange(next);
  };
  return (
    <div className="space-y-3">
      {items.map((item, i) => (
        <div key={i} className="border border-slate-200 dark:border-slate-800 rounded-xl p-4 space-y-3 bg-slate-50/60 dark:bg-slate-950/40">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-mono font-bold text-slate-500">{itemTitle ? itemTitle(item, i) : `#${i + 1}`}</span>
            <div className="flex items-center gap-1">
              <button type="button" aria-label="Move up" disabled={i === 0} onClick={() => move(i, -1)} className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-200 dark:hover:bg-slate-800 disabled:opacity-30 cursor-pointer"><ArrowUp className="w-4 h-4" /></button>
              <button type="button" aria-label="Move down" disabled={i === items.length - 1} onClick={() => move(i, 1)} className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-200 dark:hover:bg-slate-800 disabled:opacity-30 cursor-pointer"><ArrowDown className="w-4 h-4" /></button>
              <button
                type="button" aria-label="Delete"
                onClick={() => { if (!confirmDelete || confirm(confirmDelete)) onChange(items.filter((_, k) => k !== i)); }}
                className="p-1.5 rounded-lg text-slate-500 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-950/20 cursor-pointer"
              ><Trash2 className="w-4 h-4" /></button>
            </div>
          </div>
          {render(item, (patch) => onChange(items.map((it, k) => (k === i ? { ...it, ...patch } : it))), i)}
        </div>
      ))}
      <button type="button" onClick={() => onChange([...items, newItem()])} className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-cyan-600 dark:text-cyan-400 hover:underline cursor-pointer">
        <Plus className="w-4 h-4" />{addLabel}
      </button>
    </div>
  );
}

// Wraps one Firestore content document: local draft, Save and "Reset to defaults".
// Nothing reaches the live site until Save succeeds.
export function DocEditor<K extends SiteDocKey>({ docKey, title, description, admin, prepare, children }: {
  docKey: K; title: string; description?: string; admin: AdminActions;
  prepare?: (draft: SiteContent[K]) => SiteContent[K];
  children: (draft: SiteContent[K], set: (next: SiteContent[K]) => void) => React.ReactNode;
}) {
  const { content } = useSiteContent();
  const live = content[docKey];
  const [draft, setDraft] = useState<SiteContent[K]>(live);
  const [dirty, setDirty] = useState(false);
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const [busy, setBusy] = useState(false);

  // Pick up the saved version whenever there are no unsaved edits.
  useEffect(() => { if (!dirty) setDraft(live); }, [live, dirty]);

  const set = (next: SiteContent[K]) => { setDraft(next); setDirty(true); setMsg(null); };

  const save = async () => {
    setBusy(true);
    const out = prepare ? prepare(draft) : draft;
    const ok = await admin.saveSiteDoc(docKey, out);
    setBusy(false);
    if (ok) { setDirty(false); setDraft(out); }
    setMsg(ok ? { ok: true, text: "Saved. The live website now shows this." } : { ok: false, text: "Save failed. Check your connection and admin access, then try again." });
  };

  const reset = async () => {
    if (!confirm(`Reset "${title}" to the original website content? Your saved changes for this part will be removed.`)) return;
    setBusy(true);
    const ok = await admin.resetSiteDoc(docKey);
    setBusy(false);
    if (ok) setDirty(false);
    setMsg(ok ? { ok: true, text: "Reset to the original content." } : { ok: false, text: "Reset failed. Please try again." });
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="font-display font-bold text-xl text-slate-950 dark:text-white">{title}</h2>
          {description && <p className="text-xs text-slate-500 mt-0.5">{description}</p>}
        </div>
        <div className="flex items-center gap-2">
          <button type="button" onClick={reset} disabled={busy} className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-50 cursor-pointer">
            <RotateCcw className="w-3.5 h-3.5" />Reset to original
          </button>
          <button type="button" onClick={save} disabled={busy || !dirty} className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider bg-cyan-500 hover:bg-cyan-400 text-slate-950 disabled:opacity-40 cursor-pointer">
            <Save className="w-3.5 h-3.5" />{busy ? "Saving…" : "Save changes"}
          </button>
        </div>
      </div>
      {msg && (
        <div role="status" className={`text-xs rounded-xl px-4 py-2.5 border ${msg.ok ? "bg-emerald-50 dark:bg-emerald-950/20 border-emerald-500/30 text-emerald-700 dark:text-emerald-400" : "bg-red-50 dark:bg-red-950/20 border-red-500/30 text-red-600"}`}>
          {msg.text}
        </div>
      )}
      {dirty && !msg && <div className="text-xs text-amber-600 dark:text-amber-400">You have unsaved changes.</div>}
      {children(draft, set)}
    </div>
  );
}

export const slugify = (s: string) =>
  s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 60) || `item-${Date.now()}`;
