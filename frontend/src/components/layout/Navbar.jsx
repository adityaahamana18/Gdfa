import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  Menu, X, Shield, Calendar, Trophy, Users, FileText, Phone, Mail, 
  ExternalLink, Lock, ChevronDown, Award, Compass, ArrowRight, Sparkles
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

export const Navbar = ({ settings }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null); // 'about' | 'competitions' | 'technical' | 'media' | null
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const { user, isAuthenticated } = useAuth();
  const navRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close menus on route change or Escape
  useEffect(() => {
    setMobileMenuOpen(false);
    setActiveDropdown(null);
  }, [location.pathname]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setActiveDropdown(null);
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const isActive = (path) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname.startsWith(path);
  };

  const isDropdownActive = (paths) => {
    return paths.some(p => location.pathname.startsWith(p));
  };

  return (
    <header 
      ref={navRef}
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled 
          ? 'bg-white/98 backdrop-blur-md shadow-[0_10px_30px_-12px_rgba(16,29,53,0.18)]' 
          : 'bg-white shadow-xs'
      }`}
    >
      {/* 1. Top Federation Utility Bar */}
      <div className="bg-gdfa-navy text-slate-300 text-xs py-1.5 px-4 sm:px-6 lg:px-8 border-b border-white/10 select-none">
        <div className="max-w-7xl mx-auto flex justify-between items-center gap-4">
          {/* Identity & Accreditation */}
          <div className="flex items-center space-x-2 text-[11px] sm:text-xs truncate">
            <span className="inline-flex items-center gap-1.5 text-white font-extrabold uppercase tracking-wider">
              <span className="w-1.5 h-1.5 rounded-full bg-gdfa-red animate-pulse" />
              <span>Gwalior District Football Association</span>
            </span>
            <span className="hidden md:inline text-slate-500">•</span>
            <span className="hidden md:inline text-gdfa-gold font-bold tracking-wide">
              {settings?.affiliated_to || 'Affiliated to MPFA & AIFF (Estd. 1952)'}
            </span>
            <span className="hidden xl:inline text-slate-500">•</span>
            <span className="hidden xl:inline text-slate-400 font-mono text-[10px]">
              Reg. {settings?.registration_no || 'MP-GWL/SOC/1952/GDFA-04'}
            </span>
          </div>

          {/* Contact Helpline & Portal Sign-in */}
          <div className="flex items-center space-x-4 text-[11px] sm:text-xs shrink-0">
            <a
              href={`tel:${settings?.phone || '+917512448890'}`}
              className="hidden sm:inline-flex items-center gap-1.5 text-slate-300 hover:text-white transition"
              title="Official Secretariat Helpline"
            >
              <Phone size={12} className="text-gdfa-gold" />
              <span>{settings?.phone || '+91 751 244 8890'}</span>
            </a>

            <Link
              to={isAuthenticated ? '/admin-portal' : '/admin-portal/login'}
              className="inline-flex items-center gap-1.5 bg-gdfa-red hover:bg-gdfa-crimson text-white px-3 py-0.5 rounded-sm font-extrabold transition text-[10px] sm:text-[11px] uppercase tracking-wider shadow-xs"
            >
              <Lock size={11} />
              <span>{isAuthenticated ? 'Admin Portal' : 'Staff Login'}</span>
            </Link>
          </div>
        </div>
      </div>

      {/* 2. Main Brand & Navigation Bar */}
      <div className="border-b border-gdfa-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-18 sm:h-20 gap-4">
            {/* GDFA Crest & Identity */}
            <Link to="/" className="flex items-center gap-3 sm:gap-3.5 group shrink-0 min-w-0">
              <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-white p-0.5 flex items-center justify-center shrink-0">
                <img
                  src="/logo.png"
                  alt="GDFA Crest"
                  className="w-full h-full object-contain group-hover:scale-105 transition-transform shrink-0"
                />
              </div>
              <div className="min-w-0 flex flex-col justify-center">
                <span className="font-heading font-black text-gdfa-navy text-sm sm:text-base lg:text-lg leading-[1.08] tracking-tight uppercase group-hover:text-gdfa-blue transition-colors truncate">
                  Gwalior District Football Association
                </span>
                <span className="mt-0.5 text-[9px] sm:text-[10px] font-extrabold text-gdfa-red tracking-[0.14em] uppercase truncate">
                  Official District Governing Body • Madhya Pradesh
                </span>
              </div>
            </Link>

            {/* Desktop Navigation Links (Visible on lg: 1024px and up) */}
            <nav className="hidden lg:flex items-center space-x-1 shrink-0">
              {/* Home */}
              <Link
                to="/"
                className={`px-3 py-2 text-xs font-extrabold uppercase tracking-wider rounded-md transition ${
                  isActive('/') && location.pathname === '/'
                    ? 'text-gdfa-red bg-red-50/80 shadow-2xs' 
                    : 'text-slate-700 hover:text-gdfa-navy hover:bg-slate-50'
                }`}
              >
                Home
              </Link>

              {/* About GDFA Dropdown */}
              <div 
                className="relative"
                onMouseEnter={() => setActiveDropdown('about')}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <button
                  type="button"
                  onClick={() => setActiveDropdown(activeDropdown === 'about' ? null : 'about')}
                  aria-expanded={activeDropdown === 'about'}
                  className={`flex items-center gap-1 px-3 py-2 text-xs font-extrabold uppercase tracking-wider rounded-md transition ${
                    isDropdownActive(['/about', '/governance', '/constitution'])
                      ? 'text-gdfa-red bg-red-50/80' 
                      : 'text-slate-700 hover:text-gdfa-navy hover:bg-slate-50'
                  }`}
                >
                  <span>About</span>
                  <ChevronDown size={13} className={`transition-transform duration-200 ${activeDropdown === 'about' ? 'rotate-180' : ''}`} />
                </button>

                {activeDropdown === 'about' && (
                  <div className="absolute left-0 mt-1 w-60 bg-white rounded-xl shadow-xl border border-slate-100 py-2 z-50 animate-in fade-in slide-in-from-top-1 duration-150">
                    <Link
                      to="/about"
                      className="block px-4 py-2.5 text-xs font-bold text-slate-700 hover:bg-slate-50 hover:text-gdfa-red transition"
                    >
                      <span className="block font-extrabold">Overview & History</span>
                      <span className="block text-[10px] text-slate-400 font-normal">70+ years of Gwalior football legacy</span>
                    </Link>
                    <Link
                      to="/governance"
                      className="block px-4 py-2.5 text-xs font-bold text-slate-700 hover:bg-slate-50 hover:text-gdfa-red transition border-t border-slate-50"
                    >
                      <span className="block font-extrabold">Executive Committee</span>
                      <span className="block text-[10px] text-slate-400 font-normal">Office bearers & leadership council</span>
                    </Link>
                    <Link
                      to="/constitution"
                      className="block px-4 py-2.5 text-xs font-bold text-slate-700 hover:bg-slate-50 hover:text-gdfa-red transition border-t border-slate-50"
                    >
                      <span className="block font-extrabold">Constitution & Bylaws</span>
                      <span className="block text-[10px] text-slate-400 font-normal">Statutory rules and codes</span>
                    </Link>
                  </div>
                )}
              </div>

              {/* Competitions Dropdown */}
              <div 
                className="relative"
                onMouseEnter={() => setActiveDropdown('competitions')}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <button
                  type="button"
                  onClick={() => setActiveDropdown(activeDropdown === 'competitions' ? null : 'competitions')}
                  aria-expanded={activeDropdown === 'competitions'}
                  className={`flex items-center gap-1 px-3 py-2 text-xs font-extrabold uppercase tracking-wider rounded-md transition ${
                    isDropdownActive(['/competitions', '/matches'])
                      ? 'text-gdfa-red bg-red-50/80' 
                      : 'text-slate-700 hover:text-gdfa-navy hover:bg-slate-50'
                  }`}
                >
                  <span>Competitions</span>
                  <ChevronDown size={13} className={`transition-transform duration-200 ${activeDropdown === 'competitions' ? 'rotate-180' : ''}`} />
                </button>

                {activeDropdown === 'competitions' && (
                  <div className="absolute left-0 mt-1 w-64 bg-white rounded-xl shadow-xl border border-slate-100 py-2 z-50 animate-in fade-in slide-in-from-top-1 duration-150">
                    <Link
                      to="/competitions"
                      className="block px-4 py-2.5 text-xs font-bold text-slate-700 hover:bg-slate-50 hover:text-gdfa-red transition"
                    >
                      <span className="block font-extrabold">Tournaments & Leagues</span>
                      <span className="block text-[10px] text-slate-400 font-normal">Senior division, cups, & youth leagues</span>
                    </Link>
                    <Link
                      to="/matches"
                      className="block px-4 py-2.5 text-xs font-bold text-slate-700 hover:bg-slate-50 hover:text-gdfa-red transition border-t border-slate-50"
                    >
                      <span className="block font-extrabold">Fixtures, Results & Scores</span>
                      <span className="block text-[10px] text-slate-400 font-normal">Live updates & finalized match reports</span>
                    </Link>
                    <Link
                      to="/matches"
                      className="block px-4 py-2.5 text-xs font-bold text-slate-700 hover:bg-slate-50 hover:text-gdfa-red transition border-t border-slate-50"
                    >
                      <span className="block font-extrabold">Official Standings</span>
                      <span className="block text-[10px] text-slate-400 font-normal">Points tables and tie-break records</span>
                    </Link>
                  </div>
                )}
              </div>

              {/* Clubs */}
              <Link
                to="/clubs"
                className={`px-3 py-2 text-xs font-extrabold uppercase tracking-wider rounded-md transition ${
                  isActive('/clubs') 
                    ? 'text-gdfa-red bg-red-50/80' 
                    : 'text-slate-700 hover:text-gdfa-navy hover:bg-slate-50'
                }`}
              >
                Clubs
              </Link>

              {/* Technical (Officials & Trials) */}
              <Link
                to="/officials"
                className={`px-3 py-2 text-xs font-extrabold uppercase tracking-wider rounded-md transition ${
                  isActive('/officials') 
                    ? 'text-gdfa-red bg-red-50/80' 
                    : 'text-slate-700 hover:text-gdfa-navy hover:bg-slate-50'
                }`}
              >
                Officials & Trials
              </Link>

              {/* Media & Press Dropdown */}
              <div 
                className="relative"
                onMouseEnter={() => setActiveDropdown('media')}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <button
                  type="button"
                  onClick={() => setActiveDropdown(activeDropdown === 'media' ? null : 'media')}
                  aria-expanded={activeDropdown === 'media'}
                  className={`flex items-center gap-1 px-3 py-2 text-xs font-extrabold uppercase tracking-wider rounded-md transition ${
                    isDropdownActive(['/news', '/gallery', '/documents'])
                      ? 'text-gdfa-red bg-red-50/80' 
                      : 'text-slate-700 hover:text-gdfa-navy hover:bg-slate-50'
                  }`}
                >
                  <span>Media & Press</span>
                  <ChevronDown size={13} className={`transition-transform duration-200 ${activeDropdown === 'media' ? 'rotate-180' : ''}`} />
                </button>

                {activeDropdown === 'media' && (
                  <div className="absolute left-0 mt-1 w-60 bg-white rounded-xl shadow-xl border border-slate-100 py-2 z-50 animate-in fade-in slide-in-from-top-1 duration-150">
                    <Link
                      to="/news"
                      className="block px-4 py-2.5 text-xs font-bold text-slate-700 hover:bg-slate-50 hover:text-gdfa-red transition"
                    >
                      <span className="block font-extrabold">Press Releases & News</span>
                      <span className="block text-[10px] text-slate-400 font-normal">Official association updates</span>
                    </Link>
                    <Link
                      to="/gallery"
                      className="block px-4 py-2.5 text-xs font-bold text-slate-700 hover:bg-slate-50 hover:text-gdfa-red transition border-t border-slate-50"
                    >
                      <span className="block font-extrabold">Photo & Video Gallery</span>
                      <span className="block text-[10px] text-slate-400 font-normal">Action moments & album archives</span>
                    </Link>
                    <Link
                      to="/documents"
                      className="block px-4 py-2.5 text-xs font-bold text-slate-700 hover:bg-slate-50 hover:text-gdfa-red transition border-t border-slate-50"
                    >
                      <span className="block font-extrabold">Official Documents</span>
                      <span className="block text-[10px] text-slate-400 font-normal">Download circulars & forms</span>
                    </Link>
                  </div>
                )}
              </div>

              {/* Contact */}
              <Link
                to="/contact"
                className={`px-3 py-2 text-xs font-extrabold uppercase tracking-wider rounded-md transition ${
                  isActive('/contact') 
                    ? 'text-gdfa-red bg-red-50/80' 
                    : 'text-slate-700 hover:text-gdfa-navy hover:bg-slate-50'
                }`}
              >
                Contact
              </Link>

              {/* Get Involved Action Button */}
              <Link
                to="/get-involved"
                className="ml-2 inline-flex items-center gap-1.5 bg-gdfa-navy hover:bg-gdfa-red text-white text-xs font-extrabold uppercase tracking-wider px-4 py-2.5 rounded-sm shadow-sm transition transform hover:-translate-y-0.5"
              >
                <span>Get Involved</span>
                <ArrowRight size={13} />
              </Link>
            </nav>

            {/* Mobile Hamburger Button */}
            <div className="flex lg:hidden shrink-0">
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 rounded-lg text-slate-700 hover:bg-slate-100 transition focus:outline-hidden"
                aria-label="Toggle navigation menu"
              >
                {mobileMenuOpen ? <X size={26} className="text-gdfa-red" /> : <Menu size={26} className="text-gdfa-navy" />}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* 3. Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-b border-gdfa-border px-4 pt-3 pb-8 space-y-3 shadow-2xl animate-in slide-in-from-top-2 duration-200 max-h-[85vh] overflow-y-auto">
          {/* Quick primary actions */}
          <div className="grid grid-cols-2 gap-2 pb-2 border-b border-slate-100">
            <Link
              to="/get-involved"
              onClick={() => setMobileMenuOpen(false)}
              className="text-center bg-gdfa-red text-white text-xs font-extrabold uppercase tracking-wider py-2.5 rounded-sm shadow-xs"
            >
              Get Involved (Trials)
            </Link>
            <Link
              to="/matches"
              onClick={() => setMobileMenuOpen(false)}
              className="text-center bg-gdfa-navy text-white text-xs font-extrabold uppercase tracking-wider py-2.5 rounded-sm shadow-xs"
            >
              Match Center
            </Link>
          </div>

          {/* Links list */}
          <div className="space-y-1 text-xs font-bold uppercase tracking-wider divide-y divide-slate-100">
            <div className="pt-1">
              <Link
                to="/"
                onClick={() => setMobileMenuOpen(false)}
                className={`block px-3 py-2.5 rounded-lg transition ${
                  isActive('/') && location.pathname === '/' ? 'text-gdfa-red bg-red-50' : 'text-slate-800 hover:bg-slate-50'
                }`}
              >
                Home
              </Link>
            </div>

            <div className="pt-2">
              <span className="px-3 text-[10px] text-slate-400 font-black tracking-widest block mb-1">
                ABOUT FEDERATION
              </span>
              <Link
                to="/about"
                onClick={() => setMobileMenuOpen(false)}
                className="block px-3 py-2 text-slate-800 hover:text-gdfa-red transition"
              >
                Association History & Mission
              </Link>
              <Link
                to="/governance"
                onClick={() => setMobileMenuOpen(false)}
                className="block px-3 py-2 text-slate-800 hover:text-gdfa-red transition"
              >
                Executive Committee & Governance
              </Link>
              <Link
                to="/constitution"
                onClick={() => setMobileMenuOpen(false)}
                className="block px-3 py-2 text-slate-800 hover:text-gdfa-red transition"
              >
                Constitution & Policies
              </Link>
            </div>

            <div className="pt-2">
              <span className="px-3 text-[10px] text-slate-400 font-black tracking-widest block mb-1">
                FOOTBALL COMPETITIONS
              </span>
              <Link
                to="/competitions"
                onClick={() => setMobileMenuOpen(false)}
                className="block px-3 py-2 text-slate-800 hover:text-gdfa-red transition"
              >
                Tournaments & Leagues
              </Link>
              <Link
                to="/matches"
                onClick={() => setMobileMenuOpen(false)}
                className="block px-3 py-2 text-slate-800 hover:text-gdfa-red transition"
              >
                Fixtures, Results & Standings
              </Link>
              <Link
                to="/clubs"
                onClick={() => setMobileMenuOpen(false)}
                className="block px-3 py-2 text-slate-800 hover:text-gdfa-red transition"
              >
                Affiliated Clubs Directory
              </Link>
              <Link
                to="/officials"
                onClick={() => setMobileMenuOpen(false)}
                className="block px-3 py-2 text-slate-800 hover:text-gdfa-red transition"
              >
                Accredited Coaches & Referees
              </Link>
            </div>

            <div className="pt-2">
              <span className="px-3 text-[10px] text-slate-400 font-black tracking-widest block mb-1">
                MEDIA & RESOURCES
              </span>
              <Link
                to="/news"
                onClick={() => setMobileMenuOpen(false)}
                className="block px-3 py-2 text-slate-800 hover:text-gdfa-red transition"
              >
                Press Releases & Circulars
              </Link>
              <Link
                to="/gallery"
                onClick={() => setMobileMenuOpen(false)}
                className="block px-3 py-2 text-slate-800 hover:text-gdfa-red transition"
              >
                Visual Highlights & Gallery
              </Link>
              <Link
                to="/documents"
                onClick={() => setMobileMenuOpen(false)}
                className="block px-3 py-2 text-slate-800 hover:text-gdfa-red transition"
              >
                Official Documents & Forms
              </Link>
              <Link
                to="/contact"
                onClick={() => setMobileMenuOpen(false)}
                className="block px-3 py-2 text-slate-800 hover:text-gdfa-red transition"
              >
                Contact Secretariat
              </Link>
            </div>
          </div>

          {/* Portal link footer */}
          <div className="pt-3 border-t border-slate-200">
            <Link
              to={isAuthenticated ? '/admin-portal' : '/admin-portal/login'}
              onClick={() => setMobileMenuOpen(false)}
              className="w-full flex items-center justify-center gap-2 bg-gdfa-navy text-white text-xs font-black uppercase tracking-wider py-3 rounded-sm shadow-xs"
            >
              <Lock size={14} className="text-gdfa-gold" />
              <span>{isAuthenticated ? 'Master Admin Console' : 'Official Portal Login'}</span>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};
