import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Clock, Award, Shield, ArrowUpRight, ArrowRight, Sparkles } from 'lucide-react';
import { DeveloperModal } from '../common/DeveloperModal';

export const Footer = ({ settings }) => {
  const [devModalOpen, setDevModalOpen] = useState(false);

  const handleScrollTop = () => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    if (document.documentElement) document.documentElement.scrollTop = 0;
    if (document.body) document.body.scrollTop = 0;
  };

  return (
    <footer className="bg-gdfa-dark text-slate-300 mt-auto relative overflow-hidden border-t border-white/10">
      {/* Top Gradient Accent Line */}
      <div className="h-1 bg-gradient-to-r from-gdfa-red via-gdfa-gold to-gdfa-red" />
      {/* Ambient Stadium Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(230,57,70,0.14)_0%,rgba(6,11,26,0.95)_60%,#060B1A_100%)] pointer-events-none" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8">
          {/* Col 1 & 2: Association Brand & Affiliation */}
          <div className="lg:col-span-2 space-y-5">
            <div className="flex items-center space-x-3.5">
              <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-white p-1.5 shadow-md flex items-center justify-center shrink-0 border border-white/20">
                <img src="/logo.png" alt="GDFA Crest" className="w-full h-full object-contain" />
              </div>
              <div>
                <h3 className="font-heading font-black text-white text-lg tracking-wide uppercase leading-tight">
                  Gwalior District Football Association
                </h3>
                <p className="text-xs text-gdfa-gold font-extrabold uppercase tracking-widest mt-0.5">
                  Estd. 1952 • Madhya Pradesh
                </p>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-md font-normal">
              {settings?.tagline || 'The recognized official governing authority for football competitions, referee education, coaching accreditation, and youth grassroots pipelines across Gwalior district.'}
            </p>

            <div className="pt-1 space-y-2">
              <div className="inline-flex items-center gap-2 bg-white/5 border border-white/10 rounded-sm px-3.5 py-2 text-xs text-slate-300">
                <Award size={15} className="text-gdfa-gold shrink-0" />
                <span>
                  Affiliated to <strong>Madhya Pradesh Football Association (MPFA)</strong> & AIFF
                </span>
              </div>
              <p className="text-[11px] text-slate-400 font-mono">
                Charter Reg: {settings?.registration_no || 'MP-GWL/SOC/1952/GDFA-04'}
              </p>
            </div>

            {/* Social links - with # fallback */}
            <div className="flex items-center space-x-2 pt-2">
              <a
                href="#"
                className="w-9 h-9 rounded-xl bg-white/10 hover:bg-gdfa-red flex items-center justify-center text-slate-300 hover:text-white transition font-bold text-xs border border-white/10 shadow-xs"
                aria-label="Facebook"
                title="Facebook"
              >
                FB
              </a>
              <a
                href="#"
                className="w-9 h-9 rounded-xl bg-white/10 hover:bg-gdfa-red flex items-center justify-center text-slate-300 hover:text-white transition font-bold text-xs border border-white/10 shadow-xs"
                aria-label="Twitter / X"
                title="Twitter / X"
              >
                X
              </a>
              <a
                href="#"
                className="w-9 h-9 rounded-xl bg-white/10 hover:bg-gdfa-red flex items-center justify-center text-slate-300 hover:text-white transition font-bold text-xs border border-white/10 shadow-xs"
                aria-label="Instagram"
                title="Instagram"
              >
                IG
              </a>
              <a
                href="#"
                className="w-9 h-9 rounded-xl bg-white/10 hover:bg-gdfa-red flex items-center justify-center text-slate-300 hover:text-white transition font-bold text-xs border border-white/10 shadow-xs"
                aria-label="YouTube"
                title="YouTube"
              >
                YT
              </a>
            </div>
          </div>

          {/* Col 3: Competitions & Football */}
          <div className="space-y-3">
            <h4 className="text-white text-xs font-extrabold uppercase tracking-widest border-b border-white/10 pb-2">
              Football & Leagues
            </h4>
            <ul className="space-y-2.5 text-xs">
              <li>
                <Link to="/competitions" onClick={handleScrollTop} className="text-slate-300 hover:text-white transition flex items-center justify-between">
                  <span>District Senior Division</span>
                  <ArrowUpRight size={12} className="text-gdfa-red" />
                </Link>
              </li>
              <li>
                <Link to="/matches" onClick={handleScrollTop} className="text-slate-300 hover:text-white transition flex items-center justify-between">
                  <span>Fixtures & League Standings</span>
                  <ArrowUpRight size={12} className="text-gdfa-red" />
                </Link>
              </li>
              <li>
                <Link to="/clubs" onClick={handleScrollTop} className="text-slate-300 hover:text-white transition flex items-center justify-between">
                  <span>Affiliated Club Directory</span>
                  <ArrowUpRight size={12} className="text-gdfa-red" />
                </Link>
              </li>
              <li>
                <Link to="/gallery" onClick={handleScrollTop} className="text-slate-300 hover:text-white transition flex items-center justify-between">
                  <span>Official Tournament Gallery</span>
                  <ArrowUpRight size={12} className="text-gdfa-red" />
                </Link>
              </li>
              <li>
                <Link to="/get-involved" onClick={handleScrollTop} className="text-gdfa-gold hover:text-white transition flex items-center justify-between font-bold">
                  <span>Under-15 District Trials</span>
                  <ArrowUpRight size={12} />
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 4: Organization & Documents */}
          <div className="space-y-3">
            <h4 className="text-white text-xs font-extrabold uppercase tracking-widest border-b border-white/10 pb-2">
              Governance
            </h4>
            <ul className="space-y-2.5 text-xs">
              <li>
                <Link to="/about" onClick={handleScrollTop} className="text-slate-300 hover:text-white transition">
                  About GDFA History
                </Link>
              </li>
              <li>
                <Link to="/governance" onClick={handleScrollTop} className="text-slate-300 hover:text-white transition">
                  Executive Committee
                </Link>
              </li>
              <li>
                <Link to="/constitution" onClick={handleScrollTop} className="text-slate-300 hover:text-white transition">
                  Constitution & Statues
                </Link>
              </li>
              <li>
                <Link to="/admin-portal/login" onClick={handleScrollTop} className="text-slate-400 hover:text-gdfa-gold transition">
                  Administrative Portal Login →
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 5: Secretariat & Contact */}
          <div className="space-y-3">
            <h4 className="text-white text-xs font-extrabold uppercase tracking-widest border-b border-white/10 pb-2">
              Secretariat
            </h4>
            <div className="space-y-2.5 text-xs text-slate-300">
              <div className="flex items-start gap-2.5">
                <Shield size={15} className="text-gdfa-red shrink-0 mt-0.5" />
                <span className="leading-snug">Gwalior District Football Association (GDFA)</span>
              </div>
              <div className="flex items-start gap-2.5 pt-1">
                <Clock size={15} className="text-gdfa-gold shrink-0 mt-0.5" />
                <span>{settings?.office_hours || 'Mon–Sat: 10:00 AM – 06:00 PM IST'}</span>
              </div>
              <div className="pt-2">
                <Link to="/contact" onClick={handleScrollTop} className="inline-flex items-center gap-1.5 text-gdfa-gold hover:text-white font-bold transition">
                  <span>Official Communication Desk</span>
                  <ArrowRight size={12} />
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Legal & Copyright Bar */}
        <div className="border-t border-white/10 mt-12 pt-8 flex flex-col lg:flex-row justify-between items-center gap-4 text-xs text-slate-400">
          <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4 text-center sm:text-left">
            <span>
              © {new Date().getFullYear()} Gwalior District Football Association (GDFA). All rights reserved.
            </span>
            <span className="hidden sm:inline text-white/20">•</span>
            {/* Prominent Developer Trigger Badge */}
            <div className="flex items-center gap-2">
              <span className="text-xs text-slate-300 font-medium">Platform Architect & Dev:</span>
              <button
                type="button"
                onClick={() => setDevModalOpen(true)}
                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-gradient-to-r from-white/15 via-gdfa-navy to-gdfa-red/80 hover:from-gdfa-red hover:to-gdfa-crimson text-white text-xs sm:text-sm font-black border border-white/25 hover:border-gdfa-gold transition-all shadow-md hover:shadow-lg group cursor-pointer hover:scale-105 active:scale-95"
                title="Click to view Developer Profile & Portfolio"
              >
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse ring-2 ring-emerald-400/30" />
                <span className="group-hover:underline tracking-wide">Aditya Ahamana</span>
                <span className="bg-amber-400/25 text-amber-300 text-[10px] font-black px-1.5 py-0.5 rounded uppercase tracking-wider">
                  Profile
                </span>
                <Sparkles size={13} className="text-amber-400 group-hover:rotate-12 transition-transform" />
              </button>
            </div>
          </div>

          <div className="flex items-center space-x-4">
            <Link to="/about" onClick={handleScrollTop} className="hover:text-slate-200 transition">
              About Association
            </Link>
            <span>•</span>
            <Link to="/constitution" onClick={handleScrollTop} className="hover:text-slate-200 transition">
              Affiliation Charter
            </Link>
            <span>•</span>
            <Link to="/contact" onClick={handleScrollTop} className="hover:text-slate-200 transition">
              Secretariat Contact
            </Link>
          </div>
        </div>

        {/* Developer Profile Modal Card */}
        <DeveloperModal isOpen={devModalOpen} onClose={() => setDevModalOpen(false)} />
      </div>
    </footer>
  );
};
