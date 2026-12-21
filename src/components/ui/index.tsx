// Design-system components. All colours come from CSS variables / the accent-derived
// blue-* scale, so changing siteSettings.theme restyles every one of them.
import React, { useEffect, useId, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { AlertTriangle, Inbox, X } from "lucide-react";

const cx = (...parts: Array<string | false | undefined>) => parts.filter(Boolean).join(" ");

/* ---------- Container, Section, Grid ---------- */
export function Container({ className, children }: { className?: string; children: React.ReactNode }) {
  return <div className={cx("ds-container", className)}>{children}</div>;
}

export function Section({ tone = "light", className, id, children }: {
  tone?: "light" | "soft" | "dark"; className?: string; id?: string; children: React.ReactNode;
}) {
  const tones = { light: "bg-white text-slate-950", soft: "bg-slate-50 text-slate-950", dark: "bg-slate-950 text-white on-dark" };
  return <section id={id} className={cx("ds-section", tones[tone], className)}><Container>{children}</Container></section>;
}

/** 12-column grid. `cols` = columns at lg (1-4); it collapses to 1 column on phones. */
export function Grid({ cols = 3, className, children }: { cols?: 1 | 2 | 3 | 4; className?: string; children: React.ReactNode }) {
  const map = { 1: "", 2: "sm:grid-cols-2", 3: "sm:grid-cols-2 lg:grid-cols-3", 4: "sm:grid-cols-2 lg:grid-cols-4" };
  return <div className={cx("grid grid-cols-1 gap-6 lg:gap-8", map[cols], className)}>{children}</div>;
}

/* ---------- Motion ---------- */
/** Subtle fade/slide-in on scroll. CSS disables it for prefers-reduced-motion. */
export function Reveal({ children, className }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") { setVisible(true); return; }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setVisible(true); io.disconnect(); } }, { threshold: 0.12 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return <div ref={ref} className={cx("reveal", visible && "is-visible", className)}>{children}</div>;
}

/* ---------- Typography ---------- */
export function SectionHeader({ eyebrow, title, description, align = "left", dark, as: Tag = "h2" }: {
  eyebrow?: string; title: string; description?: string; align?: "left" | "center"; dark?: boolean; as?: "h1" | "h2";
}) {
  return (
    <div className={cx("max-w-3xl mb-10 lg:mb-14", align === "center" && "mx-auto text-center")}>
      {eyebrow && <p className={cx("text-sm font-semibold uppercase tracking-widest mb-3", dark ? "text-blue-400" : "text-blue-700")}>{eyebrow}</p>}
      <Tag className="font-display font-bold leading-tight" style={{ fontSize: Tag === "h1" ? "var(--fs-h1)" : "var(--fs-h2)" }}>{title}</Tag>
      {description && <p className={cx("mt-4 text-lg leading-relaxed", dark ? "text-slate-300" : "text-slate-600")}>{description}</p>}
    </div>
  );
}

/* ---------- Button ---------- */
type ButtonVariant = "primary" | "secondary";
const buttonBase = "inline-flex items-center justify-center gap-2 rounded-lg px-6 py-3 min-h-11 text-base font-semibold transition-colors disabled:opacity-60 disabled:cursor-not-allowed";
function buttonClass(variant: ButtonVariant, dark?: boolean, className?: string) {
  const v = variant === "primary"
    ? "bg-blue-600 hover:bg-blue-700 text-[var(--accent-contrast)]"
    : dark
      ? "border-2 border-white/70 text-white hover:bg-white/10"
      : "border-2 border-blue-600 text-blue-700 hover:bg-blue-50";
  return cx(buttonBase, v, className);
}

export function Button({ variant = "primary", dark, className, ...rest }: React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: ButtonVariant; dark?: boolean }) {
  return <button type="button" {...rest} className={buttonClass(variant, dark, className)} />;
}

export function ButtonLink({ to, href, variant = "primary", dark, className, children }: {
  to?: string; href?: string; variant?: ButtonVariant; dark?: boolean; className?: string; children: React.ReactNode;
}) {
  const cls = buttonClass(variant, dark, className);
  return href ? <a href={href} className={cls}>{children}</a> : <Link to={to ?? "/"} className={cls}>{children}</Link>;
}

/* ---------- Badge ---------- */
export function Badge({ tone = "accent", children }: { tone?: "accent" | "neutral" | "dark"; children: React.ReactNode }) {
  const t = { accent: "bg-blue-100 text-blue-900", neutral: "bg-slate-100 text-slate-800", dark: "bg-slate-950 text-white" };
  return <span className={cx("inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold", t[tone])}>{children}</span>;
}

/* ---------- Card ---------- */
export function Card({ title, children, icon, footer, className, as: Tag = "h3" }: {
  title?: string; children?: React.ReactNode; icon?: React.ReactNode; footer?: React.ReactNode; className?: string; as?: "h2" | "h3";
}) {
  return (
    <div className={cx("rounded-2xl border border-slate-200 bg-white p-6 lg:p-8 shadow-sm flex flex-col text-slate-950", className)}>
      {icon && <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-lg bg-blue-100 text-blue-800" aria-hidden="true">{icon}</div>}
      {title && <Tag className="font-display font-semibold leading-snug" style={{ fontSize: "var(--fs-h3)" }}>{title}</Tag>}
      {children && <div className="mt-2 text-slate-600 leading-relaxed flex-grow">{children}</div>}
      {footer && <div className="mt-6">{footer}</div>}
    </div>
  );
}

/* ---------- Hero (single tone: dark navy only, never mixed dark/light) ---------- */
export function Hero({ eyebrow, title, description, actions, as: Tag = "h1" }: {
  eyebrow?: string; title: string; description?: string; actions?: React.ReactNode; as?: "h1" | "h2";
}) {
  return (
    <section className="bg-slate-950 text-white on-dark py-16 sm:py-20 lg:py-28">
      <Container>
        <div className="max-w-3xl">
          {eyebrow && <p className="text-sm font-semibold uppercase tracking-widest text-blue-400 mb-4">{eyebrow}</p>}
          <Tag className="font-display font-bold leading-[1.1]" style={{ fontSize: "var(--fs-display)" }}>{title}</Tag>
          {description && <p className="mt-6 text-lg sm:text-xl text-slate-300 leading-relaxed">{description}</p>}
          {actions && <div className="mt-8 flex flex-col sm:flex-row gap-3">{actions}</div>}
        </div>
      </Container>
    </section>
  );
}

/* ---------- Form fields ---------- */
interface FieldBase { label: string; hint?: string; error?: string }
const inputCls = "w-full rounded-lg border border-slate-400 bg-white px-4 py-3 min-h-11 text-base text-slate-950 placeholder:text-slate-500 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/40";

function FieldShell({ label, hint, error, id, children }: FieldBase & { id: string; children: React.ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-semibold text-slate-950 mb-1.5">{label}</label>
      {children}
      {hint && !error && <p id={`${id}-hint`} className="mt-1.5 text-sm text-slate-600">{hint}</p>}
      {error && <p id={`${id}-err`} role="alert" className="mt-1.5 text-sm font-medium text-red-700">{error}</p>}
    </div>
  );
}
const describedBy = (id: string, { hint, error }: FieldBase) => (error ? `${id}-err` : hint ? `${id}-hint` : undefined);

export function TextField({ label, hint, error, ...rest }: FieldBase & React.InputHTMLAttributes<HTMLInputElement>) {
  const id = useId();
  return (
    <FieldShell label={label} hint={hint} error={error} id={id}>
      <input id={id} {...rest} aria-invalid={!!error} aria-describedby={describedBy(id, { label, hint, error })} className={cx(inputCls, error && "border-red-700")} />
    </FieldShell>
  );
}

export function TextArea({ label, hint, error, ...rest }: FieldBase & React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  const id = useId();
  return (
    <FieldShell label={label} hint={hint} error={error} id={id}>
      <textarea id={id} rows={4} {...rest} aria-invalid={!!error} aria-describedby={describedBy(id, { label, hint, error })} className={cx(inputCls, error && "border-red-700")} />
    </FieldShell>
  );
}

export function SelectField({ label, hint, error, children, ...rest }: FieldBase & React.SelectHTMLAttributes<HTMLSelectElement>) {
  const id = useId();
  return (
    <FieldShell label={label} hint={hint} error={error} id={id}>
      <select id={id} {...rest} aria-invalid={!!error} aria-describedby={describedBy(id, { label, hint, error })} className={cx(inputCls, error && "border-red-700")}>{children}</select>
    </FieldShell>
  );
}

/* ---------- Announcement bar (dismissible, remembers the choice) ---------- */
export function AnnouncementBar({ message, href, linkLabel, storageKey = "ms-announcement" }: {
  message: string; href?: string; linkLabel?: string; storageKey?: string;
}) {
  const [hidden, setHidden] = useState(() => { try { return sessionStorage.getItem(storageKey) === "1"; } catch { return false; } });
  if (hidden) return null;
  return (
    <div role="region" aria-label="Announcement" className="bg-blue-700 text-white">
      <Container className="flex items-center justify-between gap-3 py-2.5 text-sm">
        <p className="flex-1 text-center sm:text-left">
          {message}{" "}
          {href && linkLabel && (
            href.startsWith("/") ? <Link to={href} className="font-semibold underline underline-offset-2">{linkLabel}</Link>
              : <a href={href} className="font-semibold underline underline-offset-2">{linkLabel}</a>
          )}
        </p>
        <button type="button" aria-label="Dismiss announcement" className="p-2 -m-1 rounded hover:bg-white/15"
          onClick={() => { try { sessionStorage.setItem(storageKey, "1"); } catch { /* ignore */ } setHidden(true); }}>
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      </Container>
    </div>
  );
}

/* ---------- Skeleton ---------- */
export function Skeleton({ className }: { className?: string }) {
  return <div aria-hidden="true" className={cx("ds-skeleton rounded-lg bg-slate-200", className ?? "h-4 w-full")} />;
}

export function CardSkeleton() {
  return (
    <div role="status" aria-label="Loading" className="rounded-2xl border border-slate-200 bg-white p-6 space-y-3">
      <Skeleton className="h-11 w-11" /><Skeleton className="h-5 w-2/3" /><Skeleton /><Skeleton className="h-4 w-4/5" />
    </div>
  );
}

/* ---------- Empty and Error states ---------- */
export function EmptyState({ title, description, action }: { title: string; description?: string; action?: React.ReactNode }) {
  return (
    <div className="rounded-2xl border border-dashed border-slate-400 bg-slate-50 px-6 py-12 text-center text-slate-950">
      <Inbox className="mx-auto h-10 w-10 text-slate-600" aria-hidden="true" />
      <h3 className="mt-4 font-display text-xl font-semibold">{title}</h3>
      {description && <p className="mt-2 text-slate-600 max-w-md mx-auto">{description}</p>}
      {action && <div className="mt-6 flex justify-center">{action}</div>}
    </div>
  );
}

export function ErrorState({ title = "Something went wrong", description, onRetry }: { title?: string; description?: string; onRetry?: () => void }) {
  return (
    <div role="alert" className="rounded-2xl border border-red-300 bg-red-50 px-6 py-12 text-center text-slate-950">
      <AlertTriangle className="mx-auto h-10 w-10 text-red-700" aria-hidden="true" />
      <h3 className="mt-4 font-display text-xl font-semibold">{title}</h3>
      {description && <p className="mt-2 text-slate-700 max-w-md mx-auto">{description}</p>}
      {onRetry && <div className="mt-6 flex justify-center"><Button variant="secondary" onClick={onRetry}>Try again</Button></div>}
    </div>
  );
}
