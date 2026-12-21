import React, { useState } from "react";
import { Briefcase, Layers, LayoutDashboard, MessageSquare, ShieldCheck } from "lucide-react";
import { useSiteContent } from "../../hooks/useSiteContent";
import type { AdminUser, AuditLog } from "../../hooks/useAdmin";

function Stat({ icon: Icon, label, value, sub }: { icon: React.ComponentType<{ className?: string }>; label: string; value: number; sub?: string }) {
  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl p-5">
      <div className="flex items-center gap-2 text-slate-500 text-xs font-mono uppercase font-bold"><Icon className="w-4 h-4 text-cyan-500" />{label}</div>
      <div className="text-3xl font-display font-bold text-slate-950 dark:text-white mt-2">{value}</div>
      {sub && <div className="text-xs text-slate-500 mt-1">{sub}</div>}
    </div>
  );
}

export function Dashboard({ enquiries, leads, logs }: { enquiries: number; leads: number; logs: AuditLog[] }) {
  const { content } = useSiteContent();
  const services = content.services.items;
  const industries = content.industries.items;
  const sections = content.home.sections;
  const active = (list: { active: boolean }[]) => list.filter((x) => x.active !== false).length;
  const visibleSections = sections.filter((s) => s.visible !== false).length;

  return (
    <div className="space-y-6">
      <h2 className="font-display font-bold text-xl text-slate-950 dark:text-white">Dashboard</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Stat icon={Layers} label="Total services" value={services.length} sub={`${active(services)} active · ${services.length - active(services)} inactive`} />
        <Stat icon={Briefcase} label="Total industries" value={industries.length} sub={`${active(industries)} active · ${industries.length - active(industries)} inactive`} />
        <Stat icon={LayoutDashboard} label="Website sections" value={sections.length} sub={`${visibleSections} visible · ${sections.length - visibleSections} hidden`} />
        <Stat icon={MessageSquare} label="Contact enquiries" value={enquiries} sub={`${leads} leads`} />
      </div>

      <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl p-5 space-y-3">
        <h3 className="font-display font-semibold text-base text-slate-950 dark:text-white">Recent updates</h3>
        {logs.length === 0 ? (
          <p className="text-xs text-slate-500">No changes recorded yet.</p>
        ) : (
          <ul className="divide-y divide-slate-100 dark:divide-slate-800">
            {logs.map((l) => (
              <li key={l.logId} className="py-2 flex flex-wrap justify-between gap-2 text-xs">
                <span className="text-slate-700 dark:text-slate-200"><b>{l.action}</b> · {l.module} · {l.documentId}</span>
                <span className="text-slate-500 font-mono">{l.userName} · {l.timestamp}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

// Super Admin: promote or demote admins. A person must sign in once at /admin to get a profile.
export function UsersPanel({ users, currentUid, setRole }: {
  users: AdminUser[]; currentUid: string; setRole: (u: AdminUser, role: "admin" | "user") => Promise<boolean>;
}) {
  const [msg, setMsg] = useState<string | null>(null);
  const change = async (u: AdminUser, role: "admin" | "user") => {
    const verb = role === "admin" ? "give Super Admin access to" : "remove Super Admin access from";
    if (!confirm(`Are you sure you want to ${verb} ${u.email}?`)) return;
    setMsg((await setRole(u, role)) ? `${u.email} is now ${role === "admin" ? "a Super Admin" : "a regular user"}.` : "Role change failed.");
  };
  return (
    <div className="space-y-5">
      <div>
        <h2 className="font-display font-bold text-xl text-slate-950 dark:text-white">Users and admins</h2>
        <p className="text-xs text-slate-500 mt-0.5">
          Super Admins have full access: all website content, settings, enquiries and users. New people appear here after they sign in once at /admin with Google.
        </p>
      </div>
      {msg && <div role="status" className="text-xs rounded-xl px-4 py-2.5 border bg-slate-50 dark:bg-slate-900 border-slate-200 dark:border-slate-700">{msg}</div>}
      <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl divide-y divide-slate-100 dark:divide-slate-800">
        {users.length === 0 && <p className="p-5 text-xs text-slate-500">No user profiles yet.</p>}
        {users.map((u) => (
          <div key={u.uid} className="p-4 flex flex-wrap items-center justify-between gap-3">
            <div className="min-w-0">
              <div className="text-sm font-semibold text-slate-900 dark:text-white flex items-center gap-2">
                {u.name}{u.uid === currentUid && <span className="text-[10px] font-mono text-slate-500">(you)</span>}
              </div>
              <div className="text-xs text-slate-500 break-all">{u.email}</div>
            </div>
            <div className="flex items-center gap-3">
              <span className={`inline-flex items-center gap-1 text-[10px] uppercase font-mono font-bold px-2 py-0.5 rounded-full ${u.role === "admin" ? "bg-cyan-50 dark:bg-cyan-950/30 text-cyan-700 dark:text-cyan-400" : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300"}`}>
                {u.role === "admin" && <ShieldCheck className="w-3 h-3" />}{u.role === "admin" ? "Super Admin" : u.role}
              </span>
              {u.uid !== currentUid && (
                u.role === "admin" ? (
                  <button onClick={() => change(u, "user")} className="text-xs font-semibold text-rose-500 hover:underline cursor-pointer">Remove admin</button>
                ) : (
                  <button onClick={() => change(u, "admin")} className="text-xs font-semibold text-cyan-600 dark:text-cyan-400 hover:underline cursor-pointer">Make Super Admin</button>
                )
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
