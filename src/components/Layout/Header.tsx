import React, { useEffect, useMemo, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, ChevronDown, Mail, MapPin } from "lucide-react";
import logoMultiSarv from "../../assets/images/logo-multisarv.webp";
import { safeUrl, useServices, useSiteContent } from "../../hooks/useSiteContent";
import SiteLink from "../SiteLink";

interface MenuLink { path: string; label: string }
interface NavGroup { label: string; path: string; links: MenuLink[]; footer?: MenuLink }

export default function Header() {
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { content } = useSiteContent();
  const { settings, contact } = content;
  const services = useServices();

  useEffect(() => setMobileMenuOpen(false), [location.pathname]);

  // Navigation comes from the admin Website settings; the Services dropdown lists active services.
  const { simple, groups } = useMemo(() => {
    const simple: MenuLink[] = [];
    const groups: NavGroup[] = [];
    for (const item of settings.nav.filter((n) => n.visible !== false)) {
      if (item.autoServices) {
        groups.push({
          label: item.label, path: item.path,
          links: services.map((s) => ({ path: `/services/${s.id}`, label: s.name })),
          footer: { path: item.path, label: `All ${item.label.toLowerCase()}` },
        });
      } else if (item.children && item.children.length > 0) {
        groups.push({ label: item.label, path: item.path, links: item.children.map((c) => ({ path: c.path, label: c.label })) });
      } else {
        simple.push({ path: item.path, label: item.label });
      }
    }
    return { simple, groups };
  }, [settings.nav, services]);

  const isActive = (path: string) => (path === "/" ? location.pathname === "/" : !path.includes("#") && location.pathname.startsWith(path));
  const groupActive = (g: NavGroup) => g.links.some((l) => isActive(l.path));

  const topLink = (l: MenuLink) => (
    <SiteLink
      key={l.path + l.label}
      to={l.path}
      className={`px-4 py-2 text-[15px] font-medium rounded-lg transition-colors whitespace-nowrap ${
        isActive(l.path) ? "text-cyan-400" : "text-slate-200 hover:text-white hover:bg-slate-800/60"
      }`}
    >
      {l.label}
    </SiteLink>
  );

  const logo = safeUrl(settings.logoUrl) || logoMultiSarv;

  return (
    <header id="main-nav" className="sticky top-0 z-40 bg-slate-950/95 backdrop-blur border-b border-slate-800">
      {/* Utility bar */}
      <div className="hidden md:block bg-slate-900 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-9 flex items-center justify-between text-xs text-slate-300">
          <span className="flex items-center gap-1.5"><MapPin className="w-3.5 h-3.5" />{contact.locationLine}</span>
          {contact.email && (
            <a href={`mailto:${contact.email}`} className="flex items-center gap-1.5 hover:text-cyan-400">
              <Mail className="w-3.5 h-3.5" />{contact.email}
            </a>
          )}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 lg:h-24 flex items-center justify-between gap-4">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-3 flex-shrink-0" aria-label={`${settings.siteName} home`}>
          <img
            src={logo}
            alt=""
            width={64}
            height={64}
            className="w-14 h-14 lg:w-16 lg:h-16 rounded-xl object-cover bg-white select-none"
          />
          <span className="font-display font-bold text-2xl lg:text-3xl leading-tight tracking-wide text-white whitespace-nowrap">
            {settings.siteName}
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden lg:flex items-center gap-1" aria-label="Main">
          {settings.nav.filter((n) => n.visible !== false).map((item) => {
            const g = groups.find((x) => x.label === item.label && x.path === item.path);
            if (!g) return topLink({ path: item.path, label: item.label });
            return (
              <div key={g.label + g.path} className="relative group">
                <button
                  type="button"
                  aria-haspopup="true"
                  className={`px-4 py-2 text-[15px] font-medium rounded-lg flex items-center gap-1 transition-colors ${
                    groupActive(g) ? "text-cyan-400" : "text-slate-200 group-hover:text-white group-hover:bg-slate-800/60"
                  }`}
                >
                  {g.label}
                  <ChevronDown className="w-4 h-4 transition-transform group-hover:rotate-180 group-focus-within:rotate-180" />
                </button>
                <div className="invisible opacity-0 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100 transition-opacity absolute start-0 top-full pt-2 z-50">
                  <div className={`bg-slate-900 border border-slate-700 rounded-xl shadow-2xl p-2 ${g.links.length > 6 ? "w-[22rem]" : "w-64"}`}>
                    {g.links.map((l) => (
                      <SiteLink
                        key={l.path + l.label}
                        to={l.path}
                        className={`block px-3 py-2 rounded-lg text-sm ${isActive(l.path) ? "text-cyan-400" : "text-slate-200 hover:bg-slate-800 hover:text-white"}`}
                      >
                        {l.label}
                      </SiteLink>
                    ))}
                    {g.footer && (
                      <SiteLink to={g.footer.path} className="block mt-1 px-3 py-2 border-t border-slate-700 text-sm font-semibold text-cyan-400 hover:text-cyan-300">
                        {g.footer.label} →
                      </SiteLink>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            to="/contact"
            className="hidden sm:inline-flex bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white font-bold text-sm px-5 py-2.5 rounded-lg transition-all"
          >
            {settings.contactButtonLabel}
          </Link>
          <button
            id="mobile-menu-btn"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuOpen}
            className="lg:hidden p-2.5 text-slate-200 hover:bg-slate-800 rounded-lg"
          >
            {mobileMenuOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
          </button>
        </div>
      </div>

      {/* Mobile / tablet drawer */}
      {mobileMenuOpen && (
        <nav aria-label="Mobile" className="lg:hidden bg-slate-900 border-t border-slate-800 max-h-[calc(100vh-5rem)] overflow-y-auto px-4 py-4 space-y-5">
          <div className="grid grid-cols-2 gap-2">
            {simple.map((l) => (
              <SiteLink key={l.path + l.label} to={l.path} className={`px-4 py-3 rounded-lg text-base font-medium ${isActive(l.path) ? "bg-slate-800 text-cyan-400" : "text-slate-100 bg-slate-800/50"}`}>
                {l.label}
              </SiteLink>
            ))}
          </div>
          {groups.map((g) => (
            <div key={g.label + g.path}>
              <div className="px-1 pb-2 text-xs font-mono font-bold uppercase tracking-widest text-slate-400">{g.label}</div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-1">
                {g.links.map((l) => (
                  <SiteLink key={l.path + l.label} to={l.path} className={`px-3 py-2.5 rounded-lg text-sm ${isActive(l.path) ? "bg-slate-800 text-cyan-400" : "text-slate-200 hover:bg-slate-800"}`}>
                    {l.label}
                  </SiteLink>
                ))}
              </div>
            </div>
          ))}
          <Link to="/contact" className="block text-center bg-gradient-to-r from-blue-600 to-cyan-500 text-white font-bold text-base px-5 py-3 rounded-lg">
            {settings.contactButtonLabel}
          </Link>
        </nav>
      )}
    </header>
  );
}
