import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Clock, Award, Shield, ArrowUpRight, ArrowRight } from 'lucide-react';

export const Footer = ({ settings }) => {
  return (
    <footer className="bg-gdfa-navy text-slate-300 mt-auto border-t-4 border-gdfa-red relative overflow-hidden">
      {/* Subtle background federation watermarked crest pattern */}
      <div className="absolute right-0 bottom-0 pointer-events-none opacity-5 translate-x-12 translate-y-12">
        <img src="/logo.svg" alt="" className="w-96 h-96 object-contain" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8">
          {/* Col 1 & 2: Association Brand & Affiliation */}
          <div className="lg:col-span-2 space-y-5">
            <div className="flex items-center space-x-3.5">
              <img src="/logo.svg" alt="GDFA Crest" className="w-14 h-14 object-contain shrink-0 drop-shadow-sm" />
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
              {settings?.facebook_url && (
                <a href={settings.facebook_url} target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-sm bg-white/10 hover:bg-gdfa-red flex items-center justify-center text-slate-300 hover:text-white transition font-bold text-xs" aria-label="Facebook">
                  FB
                </a>
              )}
              {settings?.twitter_url && (
                <a href={settings.twitter_url} target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-sm bg-white/10 hover:bg-gdfa-red flex items-center justify-center text-slate-300 hover:text-white transition font-bold text-xs" aria-label="Twitter">
                  X
                </a>
              )}
              {settings?.instagram_url && (
                <a href={settings.instagram_url} target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-sm bg-white/10 hover:bg-gdfa-red flex items-center justify-center text-slate-300 hover:text-white transition font-bold text-xs" aria-label="Instagram">
                  IG
                </a>
              )}
              {settings?.youtube_url && (
                <a href={settings.youtube_url} target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-sm bg-white/10 hover:bg-gdfa-red flex items-center justify-center text-slate-300 hover:text-white transition font-bold text-xs" aria-label="YouTube">
                  YT
                </a>
              )}
            </div>
          </div>

          {/* Col 3: Competitions & Football */}
          <div className="space-y-3">
            <h4 className="text-white text-xs font-extrabold uppercase tracking-widest border-b border-white/10 pb-2">
              Football & Leagues
            </h4>
            <ul className="space-y-2.5 text-xs">
              <li>
                <Link to="/competitions" className="text-slate-300 hover:text-white transition flex items-center justify-between">
                  <span>District Senior Division</span>
                  <ArrowUpRight size={12} className="text-gdfa-red" />
                </Link>
              </li>
              <li>
                <Link to="/matches" className="text-slate-300 hover:text-white transition flex items-center justify-between">
                  <span>Fixtures & Results</span>
                  <ArrowUpRight size={12} className="text-gdfa-red" />
                </Link>
              </li>
              <li>
                <Link to="/matches" className="text-slate-300 hover:text-white transition flex items-center justify-between">
                  <span>Official League Standings</span>
                  <ArrowUpRight size={12} className="text-gdfa-red" />
                </Link>
              </li>
              <li>
                <Link to="/clubs" className="text-slate-300 hover:text-white transition flex items-center justify-between">
                  <span>Affiliated Club Directory</span>
                  <ArrowUpRight size={12} className="text-gdfa-red" />
                </Link>
              </li>
              <li>
                <Link to="/officials" className="text-slate-300 hover:text-white transition flex items-center justify-between">
                  <span>Accredited Technical Staff</span>
                  <ArrowUpRight size={12} className="text-gdfa-red" />
                </Link>
              </li>
              <li>
                <Link to="/get-involved" className="text-gdfa-gold hover:text-white transition flex items-center justify-between font-bold">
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
                <Link to="/about" className="text-slate-300 hover:text-white transition">
                  About GDFA History
                </Link>
              </li>
              <li>
                <Link to="/governance" className="text-slate-300 hover:text-white transition">
                  Executive Committee
                </Link>
              </li>
              <li>
                <Link to="/constitution" className="text-slate-300 hover:text-white transition">
                  Constitution & Statues
                </Link>
              </li>
              <li>
                <Link to="/documents" className="text-slate-300 hover:text-white transition">
                  Official Documents & Circulars
                </Link>
              </li>
              <li>
                <Link to="/news" className="text-slate-300 hover:text-white transition">
                  Press Releases & Bulletins
                </Link>
              </li>
              <li>
                <Link to="/admin-portal/login" className="text-slate-400 hover:text-gdfa-gold transition">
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
                <MapPin size={15} className="text-gdfa-red shrink-0 mt-0.5" />
                <span className="leading-snug">{settings?.office_address || 'Captain Roop Singh Stadium Complex, Station Road, Gwalior, MP - 474002'}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone size={15} className="text-gdfa-gold shrink-0" />
                <a href={`tel:${settings?.phone}`} className="hover:text-white transition">
                  {settings?.phone || '+91 751 244 8890'}
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail size={15} className="text-gdfa-gold shrink-0" />
                <a href={`mailto:${settings?.email}`} className="hover:text-white transition truncate">
                  {settings?.email || 'contact@gwaliorfootball.org'}
                </a>
              </div>
              <div className="flex items-start gap-2.5 pt-1">
                <Clock size={15} className="text-gdfa-gold shrink-0 mt-0.5" />
                <span>{settings?.office_hours || 'Mon–Sat: 10:00 AM – 06:00 PM IST'}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Legal & Copyright Bar */}
        <div className="border-t border-white/10 mt-12 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-slate-400">
          <div>
            © {new Date().getFullYear()} Gwalior District Football Association (GDFA). All rights reserved.
          </div>
          <div className="flex items-center space-x-4">
            <Link to="/about" className="hover:text-slate-200 transition">
              About Association
            </Link>
            <span>•</span>
            <Link to="/constitution" className="hover:text-slate-200 transition">
              Affiliation Charter
            </Link>
            <span>•</span>
            <Link to="/contact" className="hover:text-slate-200 transition">
              Secretariat Contact
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
