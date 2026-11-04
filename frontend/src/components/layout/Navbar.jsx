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
          ? 'bg-white/95 backdrop-blur-xl shadow-[0_12px_35px_-10px_rgba(10,17,40,0.12)] border-b border-slate-200/80' 
          : 'bg-white border-b border-slate-100 shadow-2xs'
      }`}
    >
      {/* 1. Top Federation Utility Bar */}
      <div className="bg-gradient-to-r from-gdfa-dark via-gdfa-navy to-gdfa-dark text-slate-300 text-xs py-2 px-3 sm:px-6 lg:px-8 border-b border-white/10 select-none">
        <div className="max-w-7xl mx-auto flex justify-between items-center gap-2 sm:gap-4">
          {/* Identity & Accreditation */}
          <div className="flex items-center space-x-2 sm:space-x-2.5 text-[10px] sm:text-xs min-w-0">
            <span className="inline-flex items-center gap-1.5 text-white font-extrabold uppercase tracking-wider shrink-0 whitespace-nowrap">
              <span className="w-1.5 h-1.5 rounded-full bg-gdfa-red animate-pulse shrink-0" />
              <span className="sm:hidden">GDFA • ESTD. 1952</span>
              <span className="hidden sm:inline">Gwalior District Football Association</span>
            </span>
            <span className="hidden md:inline text-slate-500 shrink-0">•</span>
            <span className="hidden md:inline-flex items-center gap-1 text-gdfa-gold font-bold tracking-wide whitespace-nowrap shrink-0">
              Affiliated to MPFA & AIFF
            </span>
            <span className="hidden xl:inline text-slate-500 shrink-0">•</span>
            <span className="hidden xl:inline text-slate-400 font-mono text-[10px] whitespace-nowrap shrink-0">
              Reg. {settings?.registration_no || '5591/06/2010'}
            </span>
          </div>

          {/* Official Contact Hotline & Portal Sign-in */}
          <div className="flex items-center space-x-2 sm:space-x-3 text-[10px] sm:text-xs shrink-0">
            {settings?.phone && (
              <a
                href={`tel:${settings.phone.replace(/\s+/g, '')}`}
                className="hidden lg:inline-flex items-center gap-1.5 text-slate-300 hover:text-white transition font-medium text-[11px] px-2.5 py-0.5 rounded-full hover:bg-white/10 whitespace-nowrap shrink-0"
                title="Call GDFA Secretariat"
              >
                <Phone size={11} className="text-gdfa-red" />
                <span>{settings.phone}</span>
              </a>
            )}

            {settings?.email && (
              <a
                href={`mailto:${settings.email}`}
                className="hidden 2xl:inline-flex items-center gap-1.5 text-slate-300 hover:text-white transition font-medium text-[11px] px-2.5 py-0.5 rounded-full hover:bg-white/10 whitespace-nowrap shrink-0"
                title="Email GDFA Secretariat"
              >
                <Mail size={11} className="text-gdfa-gold" />
                <span>{settings.email}</span>
              </a>
            )}

            <Link
              to={isAuthenticated ? '/admin-portal' : '/admin-portal/login'}
              className="inline-flex items-center gap-1 sm:gap-1.5 bg-gradient-to-r from-gdfa-red to-gdfa-crimson hover:from-gdfa-crimson hover:to-gdfa-red text-white px-2.5 sm:px-3 py-1 rounded-full font-black transition text-[9.5px] sm:text-[11px] uppercase tracking-wider shadow-xs whitespace-nowrap shrink-0"
            >
              <Lock size={10} className="sm:w-[11px] sm:h-[11px]" />
              <span>{isAuthenticated ? 'Admin' : 'Staff Login'}</span>
            </Link>
          </div>
        </div>
      </div>

      {/* 2. Main Brand & Navigation Bar */}
      <div className="border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16 sm:h-20 gap-2 sm:gap-4">
            {/* GDFA Crest & Identity */}
            <Link to="/" className="flex items-center gap-2 sm:gap-3.5 group min-w-0 flex-1 sm:flex-initial">
              <div className="w-10 h-10 sm:w-14 sm:h-14 rounded-full bg-white p-1 flex items-center justify-center shrink-0 ring-2 ring-slate-100 group-hover:ring-gdfa-red/40 transition-all shadow-xs">
                <img
                  src="/logo.png"
                  alt="GDFA Crest"
                  className="w-full h-full object-contain group-hover:scale-105 transition-transform shrink-0"
                />
              </div>
              <div className="min-w-0 flex flex-col justify-center">
                <span className="font-heading font-black text-gdfa-navy text-xs sm:text-base lg:text-lg leading-tight tracking-tight uppercase group-hover:text-gdfa-blue transition-colors truncate">
                  <span className="xs:hidden">GDFA GWALIOR</span>
                  <span className="hidden xs:inline">Gwalior District Football Association</span>
                </span>
                <span className="mt-0.5 text-[8.5px] sm:text-[10px] font-extrabold text-gdfa-red tracking-[0.08em] sm:tracking-[0.14em] uppercase truncate">
                  Official Governing Body • MP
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
                    isDropdownActive(['/about', '/constitution'])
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

              {/* Leadership & Office Bearers Dropdown */}
              <div 
                className="relative"
                onMouseEnter={() => setActiveDropdown('leadership')}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <button
                  type="button"
                  onClick={() => setActiveDropdown(activeDropdown === 'leadership' ? null : 'leadership')}
                  aria-expanded={activeDropdown === 'leadership'}
                  className={`flex items-center gap-1 px-3 py-2 text-xs font-extrabold uppercase tracking-wider rounded-md transition ${
                    isDropdownActive(['/office-bearers', '/secretary-vinay-kadam', '/president', '/governance'])
                      ? 'text-gdfa-red bg-red-50/80 shadow-2xs' 
                      : 'text-slate-700 hover:text-gdfa-navy hover:bg-slate-50'
                  }`}
                >
                  <span>Leadership</span>
                  <ChevronDown size={13} className={`transition-transform duration-200 ${activeDropdown === 'leadership' ? 'rotate-180' : ''}`} />
                </button>

                <AnimatePresence>
                  {activeDropdown === 'leadership' && (
                    <motion.div
                      initial={{ opacity: 0, y: 6, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 4, scale: 0.98 }}
                      transition={{ duration: 0.16, ease: MOTION_EASE }}
                      className="absolute left-0 mt-1 w-64 bg-white rounded-xl shadow-xl border border-slate-100 py-2 z-50"
                    >
                      <Link
                        to="/office-bearers"
                        className="block px-4 py-2.5 text-xs font-bold text-slate-700 hover:bg-slate-50 hover:text-gdfa-red transition"
                      >
                        <span className="block font-extrabold text-gdfa-navy">GDFA Office Bearers</span>
                        <span className="block text-[10px] text-slate-400 font-normal">Complete leadership council directory</span>
                      </Link>
                      <Link
                        to="/secretary-vinay-kadam"
                        className="block px-4 py-2.5 text-xs font-bold text-slate-700 hover:bg-slate-50 hover:text-gdfa-red transition border-t border-slate-50"
                      >
                        <span className="block font-extrabold text-gdfa-red">Secretary Vinay Kadam</span>
                        <span className="block text-[10px] text-slate-400 font-normal">Secretariat profile & contributions</span>
                      </Link>
                      <Link
                        to="/president"
                        className="block px-4 py-2.5 text-xs font-bold text-slate-700 hover:bg-slate-50 hover:text-gdfa-red transition border-t border-slate-50"
                      >
                        <span className="block font-extrabold text-amber-700">President Jyoditya Bhadoriya</span>
                        <span className="block text-[10px] text-slate-400 font-normal">Executive board president profile</span>
                      </Link>
                      <Link
                        to="/governance"
                        className="block px-4 py-2.5 text-xs font-bold text-slate-700 hover:bg-slate-50 hover:text-gdfa-red transition border-t border-slate-50"
                      >
                        <span className="block font-extrabold">Executive Committee</span>
                        <span className="block text-[10px] text-slate-400 font-normal">Elected committee working council</span>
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
                        <span className="block font-extrabold">Fixtures & League Standings</span>
                        <span className="block text-[10px] text-slate-400 font-normal">Live updates, finalized reports & points table</span>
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

              {/* Direct Gallery Link */}
              <Link
                to="/gallery"
                className={`px-3 py-2 text-xs font-extrabold uppercase tracking-wider rounded-md transition ${
                  isActive('/gallery') 
                    ? 'text-gdfa-red bg-red-50/80' 
                    : 'text-slate-700 hover:text-gdfa-navy hover:bg-slate-50'
                }`}
              >
                Gallery
              </Link>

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
                className="ml-2 inline-flex items-center gap-1.5 shimmer-button text-white text-xs font-black uppercase tracking-wider px-5 py-2.5 rounded-full shadow-md shadow-red-950/20 transition transform hover:-translate-y-0.5"
              >
                <span>Get Involved</span>
                <ArrowRight size={13} />
              </Link>
            </nav>

            {/* Mobile Hamburger Button (Accessible 48px touch target) */}
            <div className="flex lg:hidden shrink-0 ml-2">
              <button
                type="button"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl text-slate-800 hover:bg-slate-100 flex items-center justify-center transition focus:outline-hidden active:scale-95 border border-slate-200 shadow-2xs"
                aria-label="Toggle navigation menu"
                aria-expanded={mobileMenuOpen}
              >
                {mobileMenuOpen ? <X size={22} className="text-gdfa-red" /> : <Menu size={22} className="text-gdfa-navy" />}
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

              {/* Accordion: Leadership & Office Bearers */}
              <div className="rounded-xl border border-slate-200 overflow-hidden bg-white">
                <button
                  type="button"
                  onClick={() => setMobileAccordion(mobileAccordion === 'leadership' ? null : 'leadership')}
                  className="w-full flex items-center justify-between p-3.5 text-xs font-heading font-black uppercase tracking-wider text-slate-900 bg-slate-50/70 hover:bg-slate-100 transition"
                >
                  <span className="flex items-center gap-2">
                    <Users size={15} className="text-gdfa-navy" />
                    <span>GDFA Leadership</span>
                  </span>
                  <ChevronDown
                    size={16}
                    className={`transition-transform duration-200 text-slate-500 ${
                      mobileAccordion === 'leadership' ? 'rotate-180 text-gdfa-red' : ''
                    }`}
                  />
                </button>
                {mobileAccordion === 'leadership' && (
                  <div className="p-2 space-y-1 bg-white border-t border-slate-100 animate-in fade-in duration-150">
                    <Link
                      to="/office-bearers"
                      onClick={() => setMobileMenuOpen(false)}
                      className="block p-3 rounded-lg text-xs font-bold text-slate-700 hover:bg-slate-50 hover:text-gdfa-red transition"
                    >
                      <span className="block text-slate-900 font-extrabold">GDFA Office Bearers</span>
                      <span className="block text-[10px] text-slate-400 font-normal">Complete leadership council directory</span>
                    </Link>
                    <Link
                      to="/secretary-vinay-kadam"
                      onClick={() => setMobileMenuOpen(false)}
                      className="block p-3 rounded-lg text-xs font-bold text-slate-700 hover:bg-slate-50 hover:text-gdfa-red transition border-t border-slate-50"
                    >
                      <span className="block text-gdfa-red font-extrabold">Secretary Vinay Kadam</span>
                      <span className="block text-[10px] text-slate-400 font-normal">Secretariat profile & contributions</span>
                    </Link>
                    <Link
                      to="/president"
                      onClick={() => setMobileMenuOpen(false)}
                      className="block p-3 rounded-lg text-xs font-bold text-slate-700 hover:bg-slate-50 hover:text-gdfa-red transition border-t border-slate-50"
                    >
                      <span className="block text-amber-700 font-extrabold">President Jyoditya Bhadoriya</span>
                      <span className="block text-[10px] text-slate-400 font-normal">Executive board president profile</span>
                    </Link>
                    <Link
                      to="/governance"
                      onClick={() => setMobileMenuOpen(false)}
                      className="block p-3 rounded-lg text-xs font-bold text-slate-700 hover:bg-slate-50 hover:text-gdfa-red transition border-t border-slate-50"
                    >
                      <span className="block text-slate-900">Executive Committee</span>
                      <span className="block text-[10px] text-slate-400 font-normal">Elected committee working council</span>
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
                      <span className="block text-slate-900">Fixtures & League Standings</span>
                      <span className="block text-[10px] text-slate-400 font-normal">Official match reports & points table</span>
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

              {/* Direct Gallery Link (Mobile) */}
              <Link
                to="/gallery"
                onClick={() => setMobileMenuOpen(false)}
                className={`flex items-center justify-between p-3.5 rounded-xl font-heading font-black text-xs uppercase tracking-wider transition ${
                  isActive('/gallery')
                    ? 'bg-red-50 text-gdfa-red border border-red-200'
                    : 'text-slate-800 hover:bg-slate-50 border border-slate-200'
                }`}
              >
                <span className="flex items-center gap-2">
                  <Award size={15} className="text-gdfa-red" />
                  <span>Gallery</span>
                </span>
                <ArrowRight size={14} className="text-slate-400" />
              </Link>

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
                  <Mail size={15} className="text-gdfa-red" />
                  <span>Contact Secretariat</span>
                </span>
                <ArrowRight size={14} className="text-slate-400" />
              </Link>
            </div>

            {/* Mobile Secretariat Direct Contact Chips */}
            {(settings?.phone || settings?.email) && (
              <div className="p-4 bg-slate-100/70 border-t border-slate-200 space-y-2 shrink-0">
                <span className="text-[10px] font-extrabold uppercase tracking-widest text-slate-500 block">
                  Secretariat Helpline
                </span>
                <div className="grid grid-cols-1 gap-2">
                  {settings?.phone && (
                    <a
                      href={`tel:${settings.phone.replace(/\s+/g, '')}`}
                      className="flex items-center gap-2.5 p-2.5 rounded-xl bg-white border border-slate-200 text-slate-900 text-xs font-bold hover:border-gdfa-red transition shadow-2xs"
                    >
                      <div className="w-7 h-7 rounded-lg bg-red-50 text-gdfa-red flex items-center justify-center shrink-0">
                        <Phone size={13} />
                      </div>
                      <div className="min-w-0">
                        <span className="block text-[9.5px] text-slate-400 font-bold uppercase tracking-wider">Direct Call</span>
                        <span className="truncate block font-mono text-slate-800">{settings.phone}</span>
                      </div>
                    </a>
                  )}
                  {settings?.email && (
                    <a
                      href={`mailto:${settings.email}`}
                      className="flex items-center gap-2.5 p-2.5 rounded-xl bg-white border border-slate-200 text-slate-900 text-xs font-bold hover:border-gdfa-blue transition shadow-2xs"
                    >
                      <div className="w-7 h-7 rounded-lg bg-blue-50 text-gdfa-blue flex items-center justify-center shrink-0">
                        <Mail size={13} />
                      </div>
                      <div className="min-w-0">
                        <span className="block text-[9.5px] text-slate-400 font-bold uppercase tracking-wider">Official Email</span>
                        <span className="truncate block text-[11px] text-slate-800">{settings.email}</span>
                      </div>
                    </a>
                  )}
                </div>
              </div>
            )}

            {/* Bottom Admin Access Bar */}
            <div className="p-4 bg-slate-50 border-t border-slate-200 shrink-0">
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