import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Clock, Award, Shield, ArrowUpRight } from 'lucide-react';

export const Footer = ({ settings }) => {
  return (
    <footer className="bg-gdfa-dark text-slate-300 mt-auto border-t-4 border-gdfa-red">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Col 1 & 2: Association Brand & Affiliation */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center space-x-3">
              <img src="/logo.svg" alt="GDFA Crest" className="w-14 h-14 object-contain" />
              <div>
                <h3 className="font-heading font-black text-white text-lg tracking-wide uppercase">
                  Gwalior District Football Association
                </h3>
                <p className="text-xs text-gdfa-gold font-semibold uppercase tracking-wider">
                  Established 1952 • Madhya Pradesh
                </p>
              </div>
            </div>

            <p className="text-sm text-slate-400 leading-relaxed pr-4">
              {settings?.tagline || 'The official governing body for football development, competitions, referee education, and grassroots youth pipelines across Gwalior district.'}
            </p>

            <div className="pt-2">
              <div className="inline-flex items-center gap-2 bg-slate-900 border border-slate-800 rounded-lg px-3.5 py-2 text-xs text-slate-300">
                <Award size={16} className="text-gdfa-gold shrink-0" />
                <span>
                  Affiliated to <strong>Madhya Pradesh Football Association (MPFA)</strong> & AIFF
                </span>
              </div>
            </div>

            <div className="flex items-center space-x-3 pt-2">
              {settings?.facebook_url && (
                <a href={settings.facebook_url} target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-lg bg-slate-800 hover:bg-gdfa-blue flex items-center justify-center text-slate-300 hover:text-white transition" aria-label="Facebook">
                  <span className="font-bold text-xs">FB</span>
                </a>
              )}
              {settings?.twitter_url && (
                <a href={settings.twitter_url} target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-lg bg-slate-800 hover:bg-gdfa-blue flex items-center justify-center text-slate-300 hover:text-white transition" aria-label="Twitter">
                  <span className="font-bold text-xs">X</span>
                </a>
              )}
              {settings?.instagram_url && (
                <a href={settings.instagram_url} target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-lg bg-slate-800 hover:bg-gdfa-blue flex items-center justify-center text-slate-300 hover:text-white transition" aria-label="Instagram">
                  <span className="font-bold text-xs">IG</span>
                </a>
              )}
              {settings?.youtube_url && (
                <a href={settings.youtube_url} target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-lg bg-slate-800 hover:bg-gdfa-blue flex items-center justify-center text-slate-300 hover:text-white transition" aria-label="YouTube">
                  <span className="font-bold text-xs">YT</span>
                </a>
              )}
            </div>
          </div>

          {/* Col 3: Competitions & Football */}
          <div className="space-y-3">
            <h4 className="text-white text-sm font-bold uppercase tracking-wider border-b border-slate-800 pb-2">
              Football
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <Link to="/competitions" className="hover:text-gdfa-gold transition flex items-center justify-between">
                  <span>District Senior Division</span>
                  <ArrowUpRight size={12} />
                </Link>
              </li>
              <li>
                <Link to="/matches" className="hover:text-gdfa-gold transition flex items-center justify-between">
                  <span>Fixtures & Results</span>
                  <ArrowUpRight size={12} />
                </Link>
              </li>
              <li>
                <Link to="/matches" className="hover:text-gdfa-gold transition flex items-center justify-between">
                  <span>Official Standings</span>
                  <ArrowUpRight size={12} />
                </Link>
              </li>
              <li>
                <Link to="/clubs" className="hover:text-gdfa-gold transition flex items-center justify-between">
                  <span>Affiliated Club Directory</span>
                  <ArrowUpRight size={12} />
                </Link>
              </li>
              <li>
                <Link to="/officials" className="hover:text-gdfa-gold transition flex items-center justify-between">
                  <span>Accredited Coaches & Referees</span>
                  <ArrowUpRight size={12} />
                </Link>
              </li>
              <li>
                <Link to="/get-involved" className="hover:text-gdfa-gold transition flex items-center justify-between font-semibold text-gdfa-gold">
                  <span>Under-15 District Trials</span>
                  <ArrowUpRight size={12} />
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 4: Organization & Documents */}
          <div className="space-y-3">
            <h4 className="text-white text-sm font-bold uppercase tracking-wider border-b border-slate-800 pb-2">
              Governance
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <Link to="/about" className="hover:text-gdfa-gold transition">
                  About GDFA
                </Link>
              </li>
              <li>
                <Link to="/governance" className="hover:text-gdfa-gold transition">
                  Executive Committee
                </Link>
              </li>
              <li>
                <Link to="/constitution" className="hover:text-gdfa-gold transition">
                  Constitution & Regulations
                </Link>
              </li>
              <li>
                <Link to="/documents" className="hover:text-gdfa-gold transition">
                  Download Official Circulars
                </Link>
              </li>
              <li>
                <Link to="/news" className="hover:text-gdfa-gold transition">
                  Press Releases & Media
                </Link>
              </li>
              <li>
                <Link to="/admin-portal/login" className="hover:text-gdfa-gold transition text-slate-400">
                  Staff Portal Login
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 5: Secretariat & Contact */}
          <div className="space-y-3">
            <h4 className="text-white text-sm font-bold uppercase tracking-wider border-b border-slate-800 pb-2">
              Secretariat
            </h4>
            <div className="space-y-2 text-xs text-slate-400">
              <div className="flex items-start gap-2">
                <MapPin size={14} className="text-gdfa-gold shrink-0 mt-0.5" />
                <span>{settings?.office_address || 'Captain Roop Singh Stadium Complex, Station Road, Gwalior, MP - 474002'}</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone size={14} className="text-gdfa-gold shrink-0" />
                <a href={`tel:${settings?.phone}`} className="hover:text-white transition">
                  {settings?.phone || '+91 751 244 8890'}
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Mail size={14} className="text-gdfa-gold shrink-0" />
                <a href={`mailto:${settings?.email}`} className="hover:text-white transition">
                  {settings?.email || 'contact@gwaliorfootball.org'}
                </a>
              </div>
              <div className="flex items-start gap-2 pt-1">
                <Clock size={14} className="text-gdfa-gold shrink-0 mt-0.5" />
                <span>{settings?.office_hours || 'Mon–Sat: 10:00 AM – 06:00 PM'}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Legal & Copyright Bar */}
        <div className="border-t border-slate-800/80 mt-12 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-slate-500">
          <div>
            © {new Date().getFullYear()} Gwalior District Football Association (GDFA). All rights reserved.
          </div>
          <div className="flex items-center space-x-4">
            <Link to="/privacy-policy" className="hover:text-slate-300 transition">
              Privacy Policy
            </Link>
            <span>•</span>
            <Link to="/terms" className="hover:text-slate-300 transition">
              Terms & Conditions
            </Link>
            <span>•</span>
            <Link to="/constitution" className="hover:text-slate-300 transition">
              Affiliation Charter
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

