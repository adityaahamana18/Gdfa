import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Menu, X, Shield, Calendar, Trophy, Users, FileText, Phone, Mail, 
  ExternalLink, Lock, ChevronDown, Award, Compass, ArrowRight, Sparkles
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { MOTION_EASE } from '../motion/Motion';

export const Navbar = ({ settings }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileAccordion, setMobileAccordion] = useState(null); // 'about' | 'competitions' | 'media' | null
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

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [mobileMenuOpen]);

  // Close menus on route change or Escape
  useEffect(() => {
    setMobileMenuOpen(false);
    setActiveDropdown(null);
    setMobileAccordion(null);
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

                <AnimatePresence>
                  {activeDropdown === 'about' && (
                    <motion.div
                      initial={{ opacity: 0, y: 6, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 4, scale: 0.98 }}
                      transition={{ duration: 0.16, ease: MOTION_EASE }}
                      className="absolute left-0 mt-1 w-60 bg-white rounded-xl shadow-xl border border-slate-100 py-2 z-50"
                    >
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
                    </motion.div>
                  )}
                </AnimatePresence>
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

                <AnimatePresence>
                  {activeDropdown === 'competitions' && (
                    <motion.div
                      initial={{ opacity: 0, y: 6, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 4, scale: 0.98 }}
                      transition={{ duration: 0.16, ease: MOTION_EASE }}
                      className="absolute left-0 mt-1 w-64 bg-white rounded-xl shadow-xl border border-slate-100 py-2 z-50"
                    >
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
                    </motion.div>
                  )}
                </AnimatePresence>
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

                <AnimatePresence>
                  {activeDropdown === 'media' && (
                    <motion.div
                      initial={{ opacity: 0, y: 6, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 4, scale: 0.98 }}
                      transition={{ duration: 0.16, ease: MOTION_EASE }}
                      className="absolute left-0 mt-1 w-60 bg-white rounded-xl shadow-xl border border-slate-100 py-2 z-50"
                    >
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
                    </motion.div>
                  )}
                </AnimatePresence>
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

            {/* Mobile Hamburger Button (Accessible 48px touch target) */}
            <div className="flex lg:hidden shrink-0">
              <button
                type="button"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="w-11 h-11 rounded-xl text-slate-800 hover:bg-slate-100 flex items-center justify-center transition focus:outline-hidden active:scale-95 border border-slate-200 shadow-2xs"
                aria-label="Toggle navigation menu"
                aria-expanded={mobileMenuOpen}
              >
                {mobileMenuOpen ? <X size={26} className="text-gdfa-red" /> : <Menu size={26} className="text-gdfa-navy" />}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* 3. Mobile Navigation Full Drawer Experience */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <div className="lg:hidden fixed inset-0 z-50 overflow-hidden">
            {/* Backdrop Blur Overlay */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 bg-slate-950/70 backdrop-blur-xs"
              onClick={() => setMobileMenuOpen(false)}
              aria-hidden="true"
            />

            {/* Slide-out Drawer Panel */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.28, ease: MOTION_EASE }}
              className="fixed top-0 right-0 bottom-0 w-[90vw] max-w-sm sm:max-w-md bg-white shadow-2xl flex flex-col z-50"
            >
            {/* Drawer Header */}
            <div className="bg-gdfa-navy text-white p-4 flex items-center justify-between border-b-2 border-gdfa-red shrink-0">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-white p-0.5 flex items-center justify-center shrink-0">
                  <img src="/logo.png" alt="GDFA" className="w-full h-full object-contain" />
                </div>
                <div>
                  <span className="font-heading font-black text-xs uppercase tracking-wide block leading-tight text-white">
                    GDFA Navigation
                  </span>
                  <span className="text-[10px] text-gdfa-gold font-bold uppercase tracking-wider block">
                    District Federation
                  </span>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-gdfa-red text-white flex items-center justify-center transition active:scale-95"
                aria-label="Close navigation menu"
              >
                <X size={20} />
              </button>
            </div>

            {/* Quick Touch Action Pills */}
            <div className="p-3 bg-slate-50 border-b border-slate-200 grid grid-cols-2 gap-2 shrink-0">
              <Link
                to="/get-involved"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-center gap-1.5 text-center bg-gdfa-red active:bg-gdfa-crimson text-white text-xs font-black uppercase tracking-wider py-3 px-2 rounded-xl shadow-xs transition"
              >
                <Sparkles size={14} />
                <span>Trials Entry</span>
              </Link>
              <Link
                to="/matches"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-center gap-1.5 text-center bg-gdfa-navy active:bg-slate-800 text-white text-xs font-black uppercase tracking-wider py-3 px-2 rounded-xl shadow-xs transition"
              >
                <Trophy size={14} className="text-gdfa-gold" />
                <span>Match Center</span>
              </Link>
            </div>

            {/* Scrollable Navigation Body */}
            <div className="flex-1 overflow-y-auto p-4 space-y-2 select-none overscroll-contain">
              {/* Home */}
              <Link
                to="/"
                onClick={() => setMobileMenuOpen(false)}
                className={`flex items-center justify-between p-3.5 rounded-xl font-heading font-black text-xs uppercase tracking-wider transition ${
                  isActive('/') && location.pathname === '/'
                    ? 'bg-red-50 text-gdfa-red border border-red-200'
                    : 'text-slate-800 hover:bg-slate-50 border border-slate-100'
                }`}
              >
                <span>Home</span>
                <ArrowRight size={14} className="text-slate-400" />
              </Link>

              {/* Accordion 1: About Federation */}
              <div className="rounded-xl border border-slate-200 overflow-hidden bg-white">
                <button
                  type="button"
                  onClick={() => setMobileAccordion(mobileAccordion === 'about' ? null : 'about')}
                  className="w-full flex items-center justify-between p-3.5 text-xs font-heading font-black uppercase tracking-wider text-slate-900 bg-slate-50/70 hover:bg-slate-100 transition"
                >
                  <span className="flex items-center gap-2">
                    <Shield size={15} className="text-gdfa-red" />
                    <span>About Federation</span>
                  </span>
                  <ChevronDown
                    size={16}
                    className={`transition-transform duration-200 text-slate-500 ${
                      mobileAccordion === 'about' ? 'rotate-180 text-gdfa-red' : ''
                    }`}
                  />
                </button>
                {mobileAccordion === 'about' && (
                  <div className="p-2 space-y-1 bg-white border-t border-slate-100 animate-in fade-in duration-150">
                    <Link
                      to="/about"
                      onClick={() => setMobileMenuOpen(false)}
                      className="block p-3 rounded-lg text-xs font-bold text-slate-700 hover:bg-slate-50 hover:text-gdfa-red transition"
                    >
                      <span className="block text-slate-900">Overview & Heritage</span>
                      <span className="block text-[10px] text-slate-400 font-normal">70+ years of Gwalior football history</span>
                    </Link>
                    <Link
                      to="/governance"
                      onClick={() => setMobileMenuOpen(false)}
                      className="block p-3 rounded-lg text-xs font-bold text-slate-700 hover:bg-slate-50 hover:text-gdfa-red transition border-t border-slate-50"
                    >
                      <span className="block text-slate-900">Executive Committee</span>
                      <span className="block text-[10px] text-slate-400 font-normal">Official leadership council</span>
                    </Link>
                    <Link
                      to="/constitution"
                      onClick={() => setMobileMenuOpen(false)}
                      className="block p-3 rounded-lg text-xs font-bold text-slate-700 hover:bg-slate-50 hover:text-gdfa-red transition border-t border-slate-50"
                    >
                      <span className="block text-slate-900">Constitution & Bylaws</span>
                      <span className="block text-[10px] text-slate-400 font-normal">Statutory rules and codes</span>
                    </Link>
                  </div>
                )}
              </div>

              {/* Accordion 2: Competitions & Matches */}
              <div className="rounded-xl border border-slate-200 overflow-hidden bg-white">
                <button
                  type="button"
                  onClick={() => setMobileAccordion(mobileAccordion === 'competitions' ? null : 'competitions')}
                  className="w-full flex items-center justify-between p-3.5 text-xs font-heading font-black uppercase tracking-wider text-slate-900 bg-slate-50/70 hover:bg-slate-100 transition"
                >
                  <span className="flex items-center gap-2">
                    <Trophy size={15} className="text-gdfa-gold" />
                    <span>Competitions & Leagues</span>
                  </span>
                  <ChevronDown
                    size={16}
                    className={`transition-transform duration-200 text-slate-500 ${
                      mobileAccordion === 'competitions' ? 'rotate-180 text-gdfa-red' : ''
                    }`}
                  />
                </button>
                {mobileAccordion === 'competitions' && (
                  <div className="p-2 space-y-1 bg-white border-t border-slate-100 animate-in fade-in duration-150">
                    <Link
                      to="/competitions"
                      onClick={() => setMobileMenuOpen(false)}
                      className="block p-3 rounded-lg text-xs font-bold text-slate-700 hover:bg-slate-50 hover:text-gdfa-red transition"
                    >
                      <span className="block text-slate-900">Tournaments Directory</span>
                      <span className="block text-[10px] text-slate-400 font-normal">Senior division, cups & youth leagues</span>
                    </Link>
                    <Link
                      to="/matches"
                      onClick={() => setMobileMenuOpen(false)}
                      className="block p-3 rounded-lg text-xs font-bold text-slate-700 hover:bg-slate-50 hover:text-gdfa-red transition border-t border-slate-50"
                    >
                      <span className="block text-slate-900">Fixtures & Live Scores</span>
                      <span className="block text-[10px] text-slate-400 font-normal">Official match reports & results</span>
                    </Link>
                    <Link
                      to="/matches"
                      onClick={() => setMobileMenuOpen(false)}
                      className="block p-3 rounded-lg text-xs font-bold text-slate-700 hover:bg-slate-50 hover:text-gdfa-red transition border-t border-slate-50"
                    >
                      <span className="block text-slate-900">Official Standings</span>
                      <span className="block text-[10px] text-slate-400 font-normal">Points tables and tie-break records</span>
                    </Link>
                  </div>
                )}
              </div>

              {/* Clubs Link */}
              <Link
                to="/clubs"
                onClick={() => setMobileMenuOpen(false)}
                className={`flex items-center justify-between p-3.5 rounded-xl font-heading font-black text-xs uppercase tracking-wider transition ${
                  isActive('/clubs')
                    ? 'bg-red-50 text-gdfa-red border border-red-200'
                    : 'text-slate-800 hover:bg-slate-50 border border-slate-200'
                }`}
              >
                <span className="flex items-center gap-2">
                  <Users size={15} className="text-gdfa-blue" />
                  <span>Affiliated Clubs</span>
                </span>
                <ArrowRight size={14} className="text-slate-400" />
              </Link>

              {/* Match Officials */}
              <Link
                to="/officials"
                onClick={() => setMobileMenuOpen(false)}
                className={`flex items-center justify-between p-3.5 rounded-xl font-heading font-black text-xs uppercase tracking-wider transition ${
                  isActive('/officials')
                    ? 'bg-red-50 text-gdfa-red border border-red-200'
                    : 'text-slate-800 hover:bg-slate-50 border border-slate-200'
                }`}
              >
                <span className="flex items-center gap-2">
                  <Award size={15} className="text-gdfa-navy" />
                  <span>Officials & Trials</span>
                </span>
                <ArrowRight size={14} className="text-slate-400" />
              </Link>

              {/* Accordion 3: Media & Press */}
              <div className="rounded-xl border border-slate-200 overflow-hidden bg-white">
                <button
                  type="button"
                  onClick={() => setMobileAccordion(mobileAccordion === 'media' ? null : 'media')}
                  className="w-full flex items-center justify-between p-3.5 text-xs font-heading font-black uppercase tracking-wider text-slate-900 bg-slate-50/70 hover:bg-slate-100 transition"
                >
                  <span className="flex items-center gap-2">
                    <FileText size={15} className="text-gdfa-red" />
                    <span>Media & Documents</span>
                  </span>
                  <ChevronDown
                    size={16}
                    className={`transition-transform duration-200 text-slate-500 ${
                      mobileAccordion === 'media' ? 'rotate-180 text-gdfa-red' : ''
                    }`}
                  />
                </button>
                {mobileAccordion === 'media' && (
                  <div className="p-2 space-y-1 bg-white border-t border-slate-100 animate-in fade-in duration-150">
                    <Link
                      to="/news"
                      onClick={() => setMobileMenuOpen(false)}
                      className="block p-3 rounded-lg text-xs font-bold text-slate-700 hover:bg-slate-50 hover:text-gdfa-red transition"
                    >
                      <span className="block text-slate-900">Press Releases & News</span>
                      <span className="block text-[10px] text-slate-400 font-normal">Official association updates</span>
                    </Link>
                    <Link
                      to="/gallery"
                      onClick={() => setMobileMenuOpen(false)}
                      className="block p-3 rounded-lg text-xs font-bold text-slate-700 hover:bg-slate-50 hover:text-gdfa-red transition border-t border-slate-50"
                    >
                      <span className="block text-slate-900">Photo & Video Gallery</span>
                      <span className="block text-[10px] text-slate-400 font-normal">8-photo ceremony showcase archives</span>
                    </Link>
                    <Link
                      to="/documents"
                      onClick={() => setMobileMenuOpen(false)}
                      className="block p-3 rounded-lg text-xs font-bold text-slate-700 hover:bg-slate-50 hover:text-gdfa-red transition border-t border-slate-50"
                    >
                      <span className="block text-slate-900">Official Circulars</span>
                      <span className="block text-[10px] text-slate-400 font-normal">Download guidelines & entry forms</span>
                    </Link>
                  </div>
                )}
              </div>

              {/* Contact Link */}
              <Link
                to="/contact"
                onClick={() => setMobileMenuOpen(false)}
                className={`flex items-center justify-between p-3.5 rounded-xl font-heading font-black text-xs uppercase tracking-wider transition ${
                  isActive('/contact')
                    ? 'bg-red-50 text-gdfa-red border border-red-200'
                    : 'text-slate-800 hover:bg-slate-50 border border-slate-200'
                }`}
              >
                <span className="flex items-center gap-2">
                  <Phone size={15} className="text-gdfa-red" />
                  <span>Contact Secretariat</span>
                </span>
                <ArrowRight size={14} className="text-slate-400" />
              </Link>
            </div>

            {/* Bottom Helplines & Admin Access Bar */}
            <div className="p-4 bg-slate-50 border-t border-slate-200 space-y-2.5 shrink-0">
              <a
                href={`tel:${settings?.phone || '+917512448890'}`}
                className="w-full flex items-center justify-center gap-2 bg-white text-slate-700 hover:text-gdfa-navy border border-slate-200 text-xs font-extrabold uppercase tracking-wider py-3 rounded-xl transition shadow-2xs active:scale-98"
              >
                <Phone size={14} className="text-gdfa-red" />
                <span>Call Helpline: {settings?.phone || '+91 751 244 8890'}</span>
              </a>

              <Link
                to={isAuthenticated ? '/admin-portal' : '/admin-portal/login'}
                onClick={() => setMobileMenuOpen(false)}
                className="w-full flex items-center justify-center gap-2 bg-gdfa-navy active:bg-slate-800 text-white text-xs font-black uppercase tracking-wider py-3.5 rounded-xl shadow-xs transition active:scale-98"
              >
                <Lock size={14} className="text-gdfa-gold" />
                <span>{isAuthenticated ? 'Master Admin Console' : 'Official Portal Login'}</span>
              </Link>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  </header>
);
};
