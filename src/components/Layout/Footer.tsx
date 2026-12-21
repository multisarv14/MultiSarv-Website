import React from "react";
import { Link } from "react-router-dom";
import { Mail, MapPin } from "lucide-react";
import logoMultiSarv from "../../assets/images/logo-multisarv.webp";
import { ADDRESS_LINES } from "../../seo";
import { INDUSTRIES } from "../../data/industries";
import { SERVICES } from "../../data/services";

export default function Footer() {
  return (
    <footer id="corporate-footer" className="bg-slate-950 text-slate-300 pt-14 pb-8 border-t border-slate-800 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10">

          {/* Brand */}
          <div className="space-y-4 sm:col-span-2 lg:col-span-4">
            <div className="flex items-center gap-3">
              <img src={logoMultiSarv} alt="" width={64} height={64} loading="lazy" className="w-16 h-16 rounded-xl object-cover bg-white" />
              <span className="font-display font-bold text-white text-2xl">MultiSarv</span>
            </div>
            <p className="text-sm text-slate-300 max-w-sm leading-relaxed font-sans">
              Custom software, mobile apps and cloud solutions for businesses in India.
            </p>
            <div className="text-sm text-slate-300 font-display">Innovate. Integrate. Inspire.</div>
          </div>

          {/* Industries */}
          <div className="lg:col-span-3">
            <h4 className="font-mono text-xs uppercase font-bold text-white tracking-widest mb-4">Industries</h4>
            <ul className="space-y-2 text-sm text-slate-300">
              {INDUSTRIES.map((ind) => (
                <li key={ind.id}><Link to="/#industries" className="hover:text-cyan-400 hover:underline">{ind.name}</Link></li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-2">
            <h4 className="font-mono text-xs uppercase font-bold text-white tracking-widest mb-4">Services</h4>
            <ul className="space-y-2 text-sm text-slate-300">
              {SERVICES.slice(0, 6).map((s) => (
                <li key={s.id}><Link to={`/services/${s.id}`} className="hover:text-cyan-400 hover:underline">{s.name}</Link></li>
              ))}
              <li><Link to="/services" className="text-cyan-400 hover:underline">All services →</Link></li>
            </ul>
          </div>

          {/* Company + Contact */}
          <div className="lg:col-span-3 space-y-8">
            <div>
              <h4 className="font-mono text-xs uppercase font-bold text-white tracking-widest mb-4">Company</h4>
              <ul className="space-y-2 text-sm text-slate-300">
                <li><Link to="/about" className="hover:text-cyan-400 hover:underline">About Us</Link></li>
                <li><Link to="/careers" className="hover:text-cyan-400 hover:underline">Careers</Link></li>
                <li><Link to="/investors" className="hover:text-cyan-400 hover:underline">Investors</Link></li>
                <li><Link to="/blogs" className="hover:text-cyan-400 hover:underline">Blogs</Link></li>
                <li><Link to="/contact" className="hover:text-cyan-400 hover:underline">Contact Us</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-mono text-xs uppercase font-bold text-white tracking-widest mb-4">Contact</h4>
              <ul className="space-y-3 text-sm text-slate-300">
                <li className="flex items-start gap-2"><Mail className="w-4 h-4 mt-0.5 shrink-0 text-slate-300" /><a href="mailto:contact@multisarv.com" className="hover:text-cyan-400 break-all">contact@multisarv.com</a></li>
                <li className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 mt-0.5 shrink-0 text-slate-300" />
                  <address className="not-italic leading-relaxed">{ADDRESS_LINES.join(", ")}</address>
                </li>
              </ul>
            </div>
          </div>

        </div>

        <div className="pt-8 border-t border-slate-800 text-xs text-slate-300 flex flex-col sm:flex-row justify-between items-center gap-4">
          <div>
            <span>© {new Date().getFullYear()} MultiSarv. All rights reserved.</span>
          </div>
          <div className="flex gap-4">
            <Link to="/terms" className="hover:underline cursor-pointer">
              Terms of Use
            </Link>
            <Link to="/privacy" className="hover:underline cursor-pointer">
              Privacy & Cookies Policies
            </Link>
          </div>
        </div>

      </div>
    </footer>
  );
}
