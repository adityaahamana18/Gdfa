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

            {/* Social links */}
            <div className="flex items-center space-x-2 pt-2">
              <a
                href={settings?.facebook_url || '#'}
                target={settings?.facebook_url ? "_blank" : undefined}
                rel="noreferrer"
                className="w-9 h-9 rounded-xl bg-white/10 hover:bg-gdfa-red flex items-center justify-center text-slate-300 hover:text-white transition font-bold text-xs border border-white/10 shadow-xs"
                aria-label="Facebook"
                title="Facebook"
              >
                FB
              </a>
              <a
                href={settings?.twitter_url || '#'}
                target={settings?.twitter_url ? "_blank" : undefined}
                rel="noreferrer"
                className="w-9 h-9 rounded-xl bg-white/10 hover:bg-gdfa-red flex items-center justify-center text-slate-300 hover:text-white transition font-bold text-xs border border-white/10 shadow-xs"
                aria-label="Twitter / X"
                title="Twitter / X"
              >
                X
              </a>
              <a
                href={settings?.instagram_url || '#'}
                target={settings?.instagram_url ? "_blank" : undefined}
                rel="noreferrer"
                className="w-9 h-9 rounded-xl bg-white/10 hover:bg-gdfa-red flex items-center justify-center text-slate-300 hover:text-white transition font-bold text-xs border border-white/10 shadow-xs"
                aria-label="Instagram"
                title="Instagram"
              >
                IG
              </a>
              <a
                href={settings?.youtube_url || '#'}
                target={settings?.youtube_url ? "_blank" : undefined}
                rel="noreferrer"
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

          {/* Col 4: Organization & Leadership */}
          <div className="space-y-3">
            <h4 className="text-white text-xs font-extrabold uppercase tracking-widest border-b border-white/10 pb-2">
              GDFA Leadership
            </h4>
            <ul className="space-y-2.5 text-xs">
              <li>
                <Link to="/office-bearers" onClick={handleScrollTop} className="text-slate-300 hover:text-white transition font-medium">
                  GDFA Office Bearers
                </Link>
              </li>
              <li>
                <Link to="/secretary-vinay-kadam" onClick={handleScrollTop} className="text-slate-300 hover:text-gdfa-gold transition font-medium">
                  Vinay Kadam – Secretary
                </Link>
              </li>
              <li>
                <Link to="/president" onClick={handleScrollTop} className="text-slate-300 hover:text-gdfa-gold transition font-medium">
                  GDFA President Profile
                </Link>
              </li>
              <li>
                <Link to="/governance" onClick={handleScrollTop} className="text-slate-300 hover:text-white transition">
                  Executive Committee
                </Link>
              </li>
              <li>
                <Link to="/about" onClick={handleScrollTop} className="text-slate-300 hover:text-white transition">
                  About GDFA History
                </Link>
              </li>
              <li>
                <Link to="/constitution" onClick={handleScrollTop} className="text-slate-300 hover:text-white transition">
                  Constitution & Statutes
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
                <span className="leading-snug font-semibold text-white">GDFA Secretariat HQ</span>
              </div>

              {settings?.office_address && (
                <div className="flex items-start gap-2.5">
                  <MapPin size={15} className="text-gdfa-gold shrink-0 mt-0.5" />
                  <span className="leading-relaxed text-slate-300">{settings.office_address}</span>
                </div>
              )}

              {settings?.phone && (
                <div className="flex items-center gap-2.5">
                  <Phone size={15} className="text-gdfa-red shrink-0" />
                  <a 
                    href={`tel:${settings.phone.replace(/\s+/g, '')}`}
                    className="text-slate-300 hover:text-gdfa-gold transition font-medium underline-offset-2 hover:underline"
                    title="Call GDFA Secretariat"
                  >
                    {settings.phone}
                  </a>
                </div>
              )}

              {settings?.email && (
                <div className="flex items-center gap-2.5">
                  <Mail size={15} className="text-gdfa-gold shrink-0" />
                  <a 
                    href={`mailto:${settings.email}`}
                    className="text-slate-300 hover:text-gdfa-gold transition font-medium underline-offset-2 hover:underline break-all"
                    title="Email GDFA Secretariat"
                  >
                    {settings.email}
                  </a>
                </div>
              )}

              <div className="flex items-start gap-2.5 pt-0.5">
                <Clock size={15} className="text-slate-400 shrink-0 mt-0.5" />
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
        <div className="border-t border-white/10 mt-12 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-slate-400">
          <div>
            © {new Date().getFullYear()} Gwalior District Football Association (GDFA). All rights reserved.
          </div>

          {/* Balanced Developer Credit */}
          <div className="flex items-center gap-2">
            <span className="text-[11px] text-slate-400">Developed by</span>
            <button
              type="button"
              onClick={() => setDevModalOpen(true)}
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 hover:bg-gdfa-red text-white text-xs font-bold border border-white/15 hover:border-gdfa-red transition shadow-xs group cursor-pointer"
              title="View Developer Profile: Aditya Ahamana"
            >
              <img
                src="/images/aditya-ahamana.jpg"
                alt="Aditya Ahamana"
                className="w-5 h-5 rounded-full object-cover border border-white/50 group-hover:scale-110 transition-transform"
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                }}
              />
              <span className="group-hover:underline">Aditya Ahamana</span>
              <Sparkles size={11} className="text-amber-400 group-hover:rotate-12 transition-transform" />
            </button>
          </div>
        </div>

        {/* Developer Profile Modal Card */}
        <DeveloperModal isOpen={devModalOpen} onClose={() => setDevModalOpen(false)} />
      </div>
    </footer>
  );
};
