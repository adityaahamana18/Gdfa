import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  Menu, X, Shield, Calendar, Trophy, Users, FileText, Phone, Mail, 
  ExternalLink, Lock, ChevronDown, Award, Compass, MessageSquare
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

export const Navbar = ({ settings }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [aboutDropdown, setAboutDropdown] = useState(false);
  const location = useLocation();
  const { user, isAuthenticated } = useAuth();

  const isActive = (path) => location.pathname === path;

  const closeMenu = () => {
    setMobileMenuOpen(false);
    setAboutDropdown(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-white shadow-xs">
      {/* Top Federation Utility Bar */}
      <div className="bg-gdfa-dark text-slate-300 text-xs py-1.5 px-4 border-b border-slate-800">
        <div className="max-w-7xl mx-auto flex flex-wrap justify-between items-center gap-2">
          <div className="flex items-center space-x-3 text-[11px] sm:text-xs">
            <span className="text-gdfa-gold font-bold tracking-wide flex items-center gap-1">
              <Award size={12} />
              {settings?.affiliated_to || 'Affiliated to MPFA & AIFF'}
            </span>
            <span className="hidden md:inline text-slate-600">•</span>
            <span className="hidden md:inline text-slate-300">
              Reg. {settings?.registration_no || 'MP-GWL/SOC/1952/GDFA-04'}
            </span>
          </div>

          <div className="flex items-center space-x-4 text-[11px] sm:text-xs">
            <a href={`tel:${settings?.phone}`} className="hidden sm:flex items-center gap-1 text-slate-300 hover:text-white transition">
              <Phone size={11} className="text-gdfa-gold" />
              <span>{settings?.phone || '+91 751 244 8890'}</span>
            </a>
            <Link
              to={isAuthenticated ? '/admin-portal' : '/admin-portal/login'}
              className="flex items-center gap-1.5 bg-gdfa-blue hover:bg-gdfa-accent text-white px-2.5 py-0.5 rounded font-semibold transition text-[11px]"
            >
              <Lock size={11} />
              <span>{isAuthenticated ? `Admin (${user?.role})` : 'Portal Login'}</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Main Brand & Navigation Bar */}
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* GDFA Crest & Identity */}
            <Link to="/" className="flex items-center space-x-3 group" onClick={closeMenu}>
              <img
                src="/logo.svg"
                alt="GDFA Official Crest"
                className="w-14 h-14 object-contain group-hover:scale-105 transition-transform"
              />
              <div className="flex flex-col">
                <span className="font-heading font-black text-gdfa-navy text-lg sm:text-xl leading-tight tracking-tight uppercase">
                  Gwalior District Football Association
                </span>
                <span className="text-[11px] sm:text-xs font-semibold text-gdfa-red tracking-wider uppercase">
                  Official District Governing Body • Madhya Pradesh
                </span>
              </div>
            </Link>

            {/* Desktop Navigation Links */}
            <nav className="hidden xl:flex items-center space-x-1">
              <Link
                to="/"
                className={`px-3 py-2 text-sm font-semibold rounded-md transition ${
                  isActive('/') ? 'text-gdfa-red bg-red-50/70' : 'text-slate-700 hover:text-gdfa-navy hover:bg-slate-50'
                }`}
              >
                Home
              </Link>

              {/* About Dropdown */}
              <div 
                className="relative"
                onMouseEnter={() => setAboutDropdown(true)}
                onMouseLeave={() => setAboutDropdown(false)}
              >
                <button
                  className={`flex items-center gap-1 px-3 py-2 text-sm font-semibold rounded-md transition ${
                    location.pathname.startsWith('/about') ? 'text-gdfa-red bg-red-50/70' : 'text-slate-700 hover:text-gdfa-navy hover:bg-slate-50'
                  }`}
                >
                  <span>About GDFA</span>
                  <ChevronDown size={14} />
                </button>
                {aboutDropdown && (
                  <div className="absolute left-0 mt-1 w-52 bg-white rounded-xl shadow-xl border border-slate-100 py-2 z-50 animate-in fade-in">
                    <Link
                      to="/about"
                      onClick={() => setAboutDropdown(false)}
                      className="block px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 hover:text-gdfa-red"
                    >
                      History & Objectives
                    </Link>
                    <Link
                      to="/governance"
                      onClick={() => setAboutDropdown(false)}
                      className="block px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 hover:text-gdfa-red"
                    >
                      Governance & Committee
                    </Link>
                    <Link
                      to="/constitution"
                      onClick={() => setAboutDropdown(false)}
                      className="block px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 hover:text-gdfa-red"
                    >
                      Constitution & Policies
                    </Link>
                  </div>
                )}
              </div>

              <Link
                to="/competitions"
                className={`px-3 py-2 text-sm font-semibold rounded-md transition ${
                  isActive('/competitions') ? 'text-gdfa-red bg-red-50/70' : 'text-slate-700 hover:text-gdfa-navy hover:bg-slate-50'
                }`}
              >
                Competitions
              </Link>

              <Link
                to="/matches"
                className={`px-3 py-2 text-sm font-semibold rounded-md transition ${
                  isActive('/matches') ? 'text-gdfa-red bg-red-50/70' : 'text-slate-700 hover:text-gdfa-navy hover:bg-slate-50'
                }`}
              >
                Fixtures & Standings
              </Link>

              <Link
                to="/clubs"
                className={`px-3 py-2 text-sm font-semibold rounded-md transition ${
                  isActive('/clubs') ? 'text-gdfa-red bg-red-50/70' : 'text-slate-700 hover:text-gdfa-navy hover:bg-slate-50'
                }`}
              >
                Clubs
              </Link>

              <Link
                to="/officials"
                className={`px-3 py-2 text-sm font-semibold rounded-md transition ${
                  isActive('/officials') ? 'text-gdfa-red bg-red-50/70' : 'text-slate-700 hover:text-gdfa-navy hover:bg-slate-50'
                }`}
              >
                Officials & Trials
              </Link>

              <Link
                to="/news"
                className={`px-3 py-2 text-sm font-semibold rounded-md transition ${
                  isActive('/news') ? 'text-gdfa-red bg-red-50/70' : 'text-slate-700 hover:text-gdfa-navy hover:bg-slate-50'
                }`}
              >
                News
              </Link>

              <Link
                to="/gallery"
                className={`px-3 py-2 text-sm font-semibold rounded-md transition ${
                  isActive('/gallery') ? 'text-gdfa-red bg-red-50/70' : 'text-slate-700 hover:text-gdfa-navy hover:bg-slate-50'
                }`}
              >
                Gallery
              </Link>

              <Link
                to="/documents"
                className={`px-3 py-2 text-sm font-semibold rounded-md transition ${
                  isActive('/documents') ? 'text-gdfa-red bg-red-50/70' : 'text-slate-700 hover:text-gdfa-navy hover:bg-slate-50'
                }`}
              >
                Documents
              </Link>

              <Link
                to="/get-involved"
                className="ml-2 bg-gdfa-red hover:bg-gdfa-crimson text-white text-xs font-bold uppercase tracking-wider px-3.5 py-2 rounded-md shadow-xs transition"
              >
                Get Involved
              </Link>

              <Link
                to="/contact"
                className={`px-3 py-2 text-sm font-semibold rounded-md transition ${
                  isActive('/contact') ? 'text-gdfa-red bg-red-50/70' : 'text-slate-700 hover:text-gdfa-navy hover:bg-slate-50'
                }`}
              >
                Contact
              </Link>
            </nav>

            {/* Mobile Hamburger Button */}
            <div className="flex xl:hidden">
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 rounded-lg text-slate-700 hover:bg-slate-100 transition"
                aria-label="Toggle Navigation Menu"
              >
                {mobileMenuOpen ? <X size={26} /> : <Menu size={26} />}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="xl:hidden bg-white border-b border-slate-200 px-4 pt-3 pb-6 space-y-1 shadow-lg animate-in slide-in-from-top duration-150">
          <Link
            to="/"
            onClick={closeMenu}
            className={`block px-3 py-2 text-base font-semibold rounded-lg ${
              isActive('/') ? 'text-gdfa-red bg-red-50' : 'text-slate-800 hover:bg-slate-50'
            }`}
          >
            Home
          </Link>
          <Link
            to="/about"
            onClick={closeMenu}
            className="block px-3 py-2 text-base font-semibold text-slate-800 hover:bg-slate-50"
          >
            About GDFA
          </Link>
          <Link
            to="/governance"
            onClick={closeMenu}
            className="block px-3 py-2 text-base font-semibold text-slate-800 hover:bg-slate-50"
          >
            Governance & Committee
          </Link>
          <Link
            to="/constitution"
            onClick={closeMenu}
            className="block px-3 py-2 text-base font-semibold text-slate-800 hover:bg-slate-50"
          >
            Constitution & Policies
          </Link>
          <Link
            to="/competitions"
            onClick={closeMenu}
            className="block px-3 py-2 text-base font-semibold text-slate-800 hover:bg-slate-50"
          >
            Competitions & Tournaments
          </Link>
          <Link
            to="/matches"
            onClick={closeMenu}
            className="block px-3 py-2 text-base font-semibold text-slate-800 hover:bg-slate-50"
          >
            Fixtures, Results & Standings
          </Link>
          <Link
            to="/clubs"
            onClick={closeMenu}
            className="block px-3 py-2 text-base font-semibold text-slate-800 hover:bg-slate-50"
          >
            Clubs & Academies
          </Link>
          <Link
            to="/officials"
            onClick={closeMenu}
            className="block px-3 py-2 text-base font-semibold text-slate-800 hover:bg-slate-50"
          >
            Officials & Talent Trials
          </Link>
          <Link
            to="/news"
            onClick={closeMenu}
            className="block px-3 py-2 text-base font-semibold text-slate-800 hover:bg-slate-50"
          >
            News & Announcements
          </Link>
          <Link
            to="/gallery"
            onClick={closeMenu}
            className="block px-3 py-2 text-base font-semibold text-slate-800 hover:bg-slate-50"
          >
            Media Gallery
          </Link>
          <Link
            to="/documents"
            onClick={closeMenu}
            className="block px-3 py-2 text-base font-semibold text-slate-800 hover:bg-slate-50"
          >
            Official Documents
          </Link>
          <Link
            to="/get-involved"
            onClick={closeMenu}
            className="block px-3 py-2 text-base font-bold text-gdfa-red bg-red-50 rounded-lg"
          >
            Get Involved (Trials & Affiliation)
          </Link>
          <Link
            to="/contact"
            onClick={closeMenu}
            className="block px-3 py-2 text-base font-semibold text-slate-800 hover:bg-slate-50"
          >
            Contact Secretariat
          </Link>
          <div className="pt-3 border-t border-slate-100">
            <Link
              to={isAuthenticated ? '/admin-portal' : '/admin-portal/login'}
              onClick={closeMenu}
              className="w-full flex items-center justify-center gap-2 bg-gdfa-navy text-white text-sm font-semibold py-2.5 rounded-lg"
            >
              <Lock size={15} />
              <span>{isAuthenticated ? 'Admin Dashboard' : 'Official Portal Login'}</span>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};

