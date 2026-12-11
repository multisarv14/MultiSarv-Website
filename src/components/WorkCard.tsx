import React from "react";
import { Link } from "react-router-dom";
import { Building, Network, Home, Car, Milk, Wallet, Briefcase, Users, GraduationCap, ArrowRight, Hammer } from "lucide-react";
import { WorkItem, WorkIcon } from "../data/work";

const ICONS: Record<WorkIcon, React.ComponentType<{ className?: string }>> = {
  Building, Network, Home, Car, Milk, Wallet, Briefcase, Users, GraduationCap,
};

export function WorkIconBadge({ icon, className = "w-6 h-6" }: { icon: WorkIcon; className?: string }) {
  const Icon = ICONS[icon];
  return <Icon className={className} />;
}

export function StatusBadge() {
  return (
    <span className="inline-flex items-center gap-1.5 bg-amber-50 dark:bg-amber-950/30 text-amber-800 dark:text-amber-300 border border-amber-200 dark:border-amber-900/50 text-xs font-semibold px-2.5 py-1 rounded-full">
      <Hammer className="w-3 h-3" />
      In development
    </span>
  );
}

export default function WorkCard({ item }: React.Attributes & { item: WorkItem }) {
  return (
    <Link
      to={`/industries/${item.id}`}
      className="group bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 flex flex-col gap-4 hover:border-blue-400 dark:hover:border-blue-500 hover:shadow-lg transition-all"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="p-3 bg-blue-50 dark:bg-sky-950/40 text-blue-700 dark:text-cyan-400 rounded-xl">
          <WorkIconBadge icon={item.icon} />
        </div>
        <StatusBadge />
      </div>
      <div>
        <div className="text-xs font-mono font-bold uppercase tracking-widest text-orange-700 dark:text-orange-400">{item.industry}</div>
        <h3 className="font-display font-bold text-lg text-slate-950 dark:text-white mt-1">{item.title}</h3>
      </div>
      <div className="space-y-3 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
        <p><span className="font-semibold text-slate-900 dark:text-slate-100">Problem: </span>{item.problem}</p>
        <p><span className="font-semibold text-slate-900 dark:text-slate-100">What we are building: </span>{item.building}</p>
      </div>
      <div className="mt-auto pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-3">
        <span className="text-sm text-slate-700 dark:text-slate-300"><span className="font-semibold">Platforms:</span> {item.platforms.join(", ")}</span>
        <span className="text-sm font-bold text-blue-700 dark:text-cyan-400 flex items-center gap-1 group-hover:gap-2 transition-all">
          Details <ArrowRight className="w-4 h-4" />
        </span>
      </div>
    </Link>
  );
}
