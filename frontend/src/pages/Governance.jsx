import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { governanceService, siteService } from '../api/client';
import { 
  Users, Award, Shield, Mail, Phone, Calendar, CheckCircle2, 
  Crown, Star, Briefcase, FileCheck, ArrowRight, Sparkles 
} from 'lucide-react';
import { LoadingSpinner } from '../components/common/LoadingSpinner';
import { InfiniteMarquee } from '../components/common/InfiniteMarquee';
import { 
  Reveal, 
  StaggerContainer, 
  StaggerItem, 
  TacticalPitchGraphics, 
  CrazyOrbitalRings,
  MOTION_EASE 
} from '../components/motion/Motion';

export const Governance = () => {
  const [members, setMembers] = useState([]);
  const [settings, setSettings] = useState(null);
  const [activeFilter, setActiveFilter] = useState('ALL');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      governanceService.getMembers(),
      siteService.getSettings()
    ])
      .then(([membersRes, settingsRes]) => {
        setMembers(membersRes?.results || membersRes || []);
        setSettings(settingsRes);
      })
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <LoadingSpinner fullPage text="Loading Committee & Governance Roster..." />;

  // Categorize members by designation hierarchy
  const president = members.find((m) => {
    const d = (m.designation || '').toLowerCase();
    return d.includes('president') && !d.includes('vice');
  });

  const vicePresidents = members.filter((m) => {
    const d = (m.designation || '').toLowerCase();
    return d.includes('vice president') || d.includes('vp');
  });

  const secretaries = members.filter((m) => {
    const d = (m.designation || '').toLowerCase();
    return d.includes('secretary') && !d.includes('vice') && !d.includes('joint');
  });

  const treasurers = members.filter((m) => {
    const d = (m.designation || '').toLowerCase();
    return d.includes('treasurer');
  });

  const executiveMembers = members.filter((m) => {
    const d = (m.designation || '').toLowerCase();
    return !d.includes('president') && !d.includes('secretary') && !d.includes('treasurer');
  });

  // Filter logic
  const showPresident = activeFilter === 'ALL' || activeFilter === 'PRESIDENT';
  const showVicePresidents = activeFilter === 'ALL' || activeFilter === 'VICE_PRESIDENTS';
  const showSecretaries = activeFilter === 'ALL' || activeFilter === 'SECRETARY';
  const showTreasurers = activeFilter === 'ALL' || activeFilter === 'TREASURER';
  const showExecutiveMembers = activeFilter === 'ALL' || activeFilter === 'EXECUTIVE_COUNCIL';

  return (
    <div className="space-y-12 pb-24 overflow-x-hidden">
      {/* 1. Header Banner with 2D Tactical Field Overlay */}
      <section className="bg-gdfa-dark text-white py-14 sm:py-20 px-4 sm:px-6 lg:px-8 border-b border-white/10 relative overflow-hidden">
        {/* Stadium gradients */}
        <div className="absolute inset-0 bg-gradient-to-br from-gdfa-dark via-gdfa-navy to-gdfa-dark opacity-98 pointer-events-none" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_65%_25%,rgba(230,57,70,0.22)_0%,rgba(10,17,40,0.92)_55%,#060B1A_100%)] pointer-events-none" />
        
        {/* 2D Tactical Pitch Graphics */}
        <TacticalPitchGraphics className="opacity-15 text-white/50" />

        <div className="max-w-7xl mx-auto space-y-3 relative z-10">
          <div className="flex items-center space-x-2 text-xs font-extrabold uppercase tracking-widest text-gdfa-gold">
            <Link to="/" className="hover:text-white transition">Home</Link>
            <span>/</span>
            <Link to="/about" className="hover:text-white transition">About</Link>
            <span>/</span>
            <span className="text-white">Governance</span>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div>
              <h1 className="font-heading font-black text-3xl sm:text-5xl text-white tracking-tight">
                Committee & Governance Roster
              </h1>
              <p className="text-slate-300 text-sm sm:text-base max-w-3xl leading-relaxed font-normal mt-2">
                Official governing council, elected executive officers, and statutory office bearers of Gwalior District Football Association (Mandate 2024–2028).
              </p>
            </div>

            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md px-4 py-2 rounded-xl border border-white/15 shrink-0 self-start lg:self-auto">
              <Shield size={16} className="text-gdfa-gold" />
              <span className="text-xs font-mono font-bold text-slate-200">
                Reg: {settings?.registration_no || '5591/06/2010'}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Infinite Marquee Ribbon */}
      <InfiniteMarquee speed={22} variant="dark" />

      {/* 2. Designation Filter Pills */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-2 border-b border-slate-200 pb-4 overflow-x-auto scrollbar-none">
          <button
            onClick={() => setActiveFilter('ALL')}
            className={`shrink-0 px-4 py-2 rounded-xl text-xs font-extrabold uppercase tracking-wider transition ${
              activeFilter === 'ALL'
                ? 'bg-gdfa-navy text-white shadow-md'
                : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
            }`}
          >
            Full Roster ({members.length})
          </button>

          {president && (
            <button
              onClick={() => setActiveFilter('PRESIDENT')}
              className={`shrink-0 px-4 py-2 rounded-xl text-xs font-extrabold uppercase tracking-wider transition ${
                activeFilter === 'PRESIDENT'
                  ? 'bg-gdfa-navy text-white shadow-md'
                  : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
              }`}
            >
              👑 President
            </button>
          )}

          {vicePresidents.length > 0 && (
            <button
              onClick={() => setActiveFilter('VICE_PRESIDENTS')}
              className={`shrink-0 px-4 py-2 rounded-xl text-xs font-extrabold uppercase tracking-wider transition ${
                activeFilter === 'VICE_PRESIDENTS'
                  ? 'bg-gdfa-navy text-white shadow-md'
                  : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
              }`}
            >
              Vice Presidents ({vicePresidents.length})
            </button>
          )}

          {secretaries.length > 0 && (
            <button
              onClick={() => setActiveFilter('SECRETARY')}
              className={`shrink-0 px-4 py-2 rounded-xl text-xs font-extrabold uppercase tracking-wider transition ${
                activeFilter === 'SECRETARY'
                  ? 'bg-gdfa-navy text-white shadow-md'
                  : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
              }`}
            >
              General Secretary
            </button>
          )}

          {treasurers.length > 0 && (
            <button
              onClick={() => setActiveFilter('TREASURER')}
              className={`shrink-0 px-4 py-2 rounded-xl text-xs font-extrabold uppercase tracking-wider transition ${
                activeFilter === 'TREASURER'
                  ? 'bg-gdfa-navy text-white shadow-md'
                  : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
              }`}
            >
              Treasurer
            </button>
          )}

          {executiveMembers.length > 0 && (
            <button
              onClick={() => setActiveFilter('EXECUTIVE_COUNCIL')}
              className={`shrink-0 px-4 py-2 rounded-xl text-xs font-extrabold uppercase tracking-wider transition ${
                activeFilter === 'EXECUTIVE_COUNCIL'
                  ? 'bg-gdfa-navy text-white shadow-md'
                  : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
              }`}
            >
              Executive Council ({executiveMembers.length})
            </button>
          )}
        </div>
      </div>

      {/* 3. ROSTER SECTIONS DIVIDED BY DESIGNATION */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">

        {/* ========================================================
            SECTION A: OFFICE OF THE PRESIDENT
           ======================================================== */}
        {showPresident && president && (
          <section className="space-y-6">
            <Reveal direction="up">
              <div className="flex items-center gap-2.5 pb-2 border-b border-slate-200">
                <Crown size={22} className="text-amber-500" />
                <h2 className="font-heading font-black text-xl sm:text-2xl text-gdfa-navy tracking-tight uppercase">
                  Office of the President
                </h2>
                <span className="text-[10px] font-mono font-bold text-amber-600 bg-amber-50 px-2.5 py-0.5 rounded-full border border-amber-200 uppercase">
                  Executive Head
                </span>
              </div>
            </Reveal>

            <Reveal direction="up" delay={0.1}>
              <div className="glass-card-interactive rounded-3xl overflow-hidden bg-gradient-to-br from-white via-slate-50 to-amber-50/20 border-2 border-amber-400/40 shadow-xl p-6 sm:p-10 relative">
                <div className="absolute top-0 right-0 w-80 h-80 bg-amber-400/10 rounded-full blur-3xl pointer-events-none" />
                
                <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center relative z-10">
                  {/* Photo / Avatar Column */}
                  <div className="md:col-span-4 lg:col-span-3 flex justify-center">
                    <div className="relative">
                      <CrazyOrbitalRings size="w-48 h-48 sm:w-56 sm:h-56" className="absolute -inset-4 opacity-50" />
                      <div className="w-40 h-40 sm:w-48 sm:h-48 rounded-full overflow-hidden bg-gradient-to-br from-gdfa-dark to-gdfa-navy ring-4 ring-amber-400 shadow-2xl flex items-center justify-center relative z-10">
                        {president.photo_url ? (
                          <img
                            src={president.photo_url}
                            alt={president.name}
                            className="w-full h-full object-cover object-top"
                          />
                        ) : (
                          <div className="text-center p-4">
                            <Shield size={48} className="mx-auto text-amber-400 mb-1" />
                            <span className="text-[10px] font-mono text-white/70 uppercase tracking-widest block">GDFA Crest</span>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Details Column */}
                  <div className="md:col-span-8 lg:col-span-9 space-y-4">
                    <div className="space-y-1">
                      <div className="inline-flex items-center gap-1.5 bg-amber-100 text-amber-800 text-[10px] sm:text-xs font-black uppercase tracking-wider px-3 py-0.5 rounded-full">
                        <Crown size={12} className="text-amber-600" />
                        <span>President • Gwalior District Football Association</span>
                      </div>
                      <h3 className="font-heading font-black text-2xl sm:text-3xl text-slate-900 tracking-tight">
                        {president.name}
                      </h3>
                      <div className="flex items-center gap-3 text-xs text-slate-500 font-semibold pt-1">
                        <span className="flex items-center gap-1 text-gdfa-red">
                          <Calendar size={13} />
                          <span>Elected Mandate: {president.term_start} – {president.term_end}</span>
                        </span>
                        <span>•</span>
                        <span className="flex items-center gap-1 text-emerald-700">
                          <CheckCircle2 size={13} />
                          <span>AIFF & MPFA Accredited Council</span>
                        </span>
                      </div>
                    </div>

                    <p className="text-xs sm:text-sm text-slate-700 leading-relaxed max-w-3xl">
                      {president.bio || settings?.president_message || 'Leading the district governing body with a committed vision to establish structured youth football leagues, modern training infrastructure, and transparent player scouting pathways across Gwalior.'}
                    </p>

                    <div className="pt-2 flex items-center gap-3">
                      <span className="text-[11px] font-mono text-slate-400 uppercase tracking-wider">Credentials:</span>
                      <span className="text-xs font-bold text-slate-800 bg-white px-3 py-1 rounded-lg border border-slate-200 shadow-2xs">
                        Official Signatory
                      </span>
                      <span className="text-xs font-bold text-slate-800 bg-white px-3 py-1 rounded-lg border border-slate-200 shadow-2xs">
                        Executive Board Chair
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          </section>
        )}

        {/* ========================================================
            SECTION B: GENERAL SECRETARY & TREASURER (Core Officers)
           ======================================================== */}
        {((showSecretaries && secretaries.length > 0) || (showTreasurers && treasurers.length > 0)) && (
          <section className="space-y-6">
            <Reveal direction="up">
              <div className="flex items-center gap-2.5 pb-2 border-b border-slate-200">
                <Briefcase size={22} className="text-gdfa-red" />
                <h2 className="font-heading font-black text-xl sm:text-2xl text-gdfa-navy tracking-tight uppercase">
                  Principal Executive Officers
                </h2>
                <span className="text-[10px] font-mono font-bold text-red-600 bg-red-50 px-2.5 py-0.5 rounded-full border border-red-200 uppercase">
                  Administration & Treasury
                </span>
              </div>
            </Reveal>

            <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Secretary */}
              {showSecretaries && secretaries.map((sec) => (
                <StaggerItem key={sec.id}>
                  <div className="glass-card-interactive rounded-3xl p-6 sm:p-7 border border-slate-200/80 shadow-md hover:shadow-xl transition-all h-full flex flex-col justify-between">
                    <div className="flex items-start gap-4">
                      <div className="w-18 h-18 sm:w-20 sm:h-20 rounded-2xl overflow-hidden bg-gradient-to-br from-gdfa-dark to-gdfa-navy shrink-0 ring-2 ring-red-500/40 shadow-md flex items-center justify-center">
                        {sec.photo_url ? (
                          <img src={sec.photo_url} alt={sec.name} className="w-full h-full object-cover" />
                        ) : (
                          <Shield size={32} className="text-red-400" />
                        )}
                      </div>

                      <div className="space-y-1 min-w-0">
                        <span className="inline-block bg-red-50 text-gdfa-red text-[10px] font-black uppercase tracking-wider px-2.5 py-0.5 rounded-full border border-red-200">
                          {sec.designation}
                        </span>
                        <h4 className="font-heading font-black text-slate-900 text-lg sm:text-xl truncate">
                          {sec.name}
                        </h4>
                        <span className="text-xs text-slate-500 font-semibold block">
                          Term: {sec.term_start} – {sec.term_end}
                        </span>
                      </div>
                    </div>

                    <div className="mt-4 pt-3 border-t border-slate-100">
                      <p className="text-xs text-slate-600 leading-relaxed line-clamp-3">
                        {sec.bio || settings?.secretary_message || 'Overseeing daily administrative affairs, district tournament scheduling, inter-club transfers, and MPFA statutory correspondence.'}
                      </p>
                    </div>

                    <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500">
                      <span className="flex items-center gap-1 font-bold text-emerald-700">
                        <CheckCircle2 size={13} />
                        <span>Executive Council Officer</span>
                      </span>
                      <span className="font-mono text-slate-400">Secretariat</span>
                    </div>
                  </div>
                </StaggerItem>
              ))}

              {/* Treasurer */}
              {showTreasurers && treasurers.map((tr) => (
                <StaggerItem key={tr.id}>
                  <div className="glass-card-interactive rounded-3xl p-6 sm:p-7 border border-slate-200/80 shadow-md hover:shadow-xl transition-all h-full flex flex-col justify-between">
                    <div className="flex items-start gap-4">
                      <div className="w-18 h-18 sm:w-20 sm:h-20 rounded-2xl overflow-hidden bg-gradient-to-br from-gdfa-dark to-gdfa-navy shrink-0 ring-2 ring-amber-500/40 shadow-md flex items-center justify-center">
                        {tr.photo_url ? (
                          <img src={tr.photo_url} alt={tr.name} className="w-full h-full object-cover" />
                        ) : (
                          <Shield size={32} className="text-amber-400" />
                        )}
                      </div>

                      <div className="space-y-1 min-w-0">
                        <span className="inline-block bg-amber-50 text-amber-700 text-[10px] font-black uppercase tracking-wider px-2.5 py-0.5 rounded-full border border-amber-200">
                          {tr.designation}
                        </span>
                        <h4 className="font-heading font-black text-slate-900 text-lg sm:text-xl truncate">
                          {tr.name}
                        </h4>
                        <span className="text-xs text-slate-500 font-semibold block">
                          Term: {tr.term_start} – {tr.term_end}
                        </span>
                      </div>
                    </div>

                    <div className="mt-4 pt-3 border-t border-slate-100">
                      <p className="text-xs text-slate-600 leading-relaxed line-clamp-3">
                        {tr.bio || 'Managing association financial records, tournament grants, referee remuneration, and annual statutory audit compliance.'}
                      </p>
                    </div>

                    <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500">
                      <span className="flex items-center gap-1 font-bold text-emerald-700">
                        <CheckCircle2 size={13} />
                        <span>Finance & Treasury</span>
                      </span>
                      <span className="font-mono text-slate-400">Audited Office</span>
                    </div>
                  </div>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </section>
        )}

        {/* ========================================================
            SECTION C: VICE PRESIDENTS
           ======================================================== */}
        {showVicePresidents && vicePresidents.length > 0 && (
          <section className="space-y-6">
            <Reveal direction="up">
              <div className="flex items-center gap-2.5 pb-2 border-b border-slate-200">
                <Star size={22} className="text-gdfa-gold" />
                <h2 className="font-heading font-black text-xl sm:text-2xl text-gdfa-navy tracking-tight uppercase">
                  Vice Presidents
                </h2>
                <span className="text-[10px] font-mono font-bold text-amber-700 bg-amber-50 px-2.5 py-0.5 rounded-full border border-amber-200 uppercase">
                  Executive Council ({vicePresidents.length})
                </span>
              </div>
            </Reveal>

            <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {vicePresidents.map((vp) => (
                <StaggerItem key={vp.id}>
                  <div className="glass-card-interactive rounded-3xl p-6 sm:p-7 border border-slate-200 shadow-sm hover:shadow-xl transition-all h-full flex flex-col justify-between">
                    <div className="flex items-start gap-4">
                      <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl overflow-hidden bg-gradient-to-br from-gdfa-dark to-gdfa-navy shrink-0 ring-2 ring-slate-200 shadow-md flex items-center justify-center">
                        {vp.photo_url ? (
                          <img src={vp.photo_url} alt={vp.name} className="w-full h-full object-cover" />
                        ) : (
                          <Shield size={30} className="text-slate-400" />
                        )}
                      </div>

                      <div className="space-y-1 min-w-0">
                        <span className="inline-block bg-slate-100 text-gdfa-navy text-[10px] font-black uppercase tracking-wider px-2.5 py-0.5 rounded-full border border-slate-200">
                          {vp.designation}
                        </span>
                        <h4 className="font-heading font-black text-slate-900 text-lg sm:text-xl truncate">
                          {vp.name}
                        </h4>
                        <span className="text-xs text-slate-500 font-semibold block">
                          Term: {vp.term_start} – {vp.term_end}
                        </span>
                      </div>
                    </div>

                    <p className="text-xs text-slate-600 leading-relaxed mt-4 pt-3 border-t border-slate-100">
                      {vp.bio || 'Assisting in strategic council directives, district tournament supervision, and institutional relations.'}
                    </p>

                    <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500">
                      <span className="flex items-center gap-1 font-bold text-emerald-700">
                        <CheckCircle2 size={13} />
                        <span>Verified Mandate</span>
                      </span>
                      <span className="font-mono text-slate-400">GDFA/VP/2024</span>
                    </div>
                  </div>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </section>
        )}

        {/* ========================================================
            SECTION D: EXECUTIVE COMMITTEE MEMBERS (Working Council)
           ======================================================== */}
        {showExecutiveMembers && executiveMembers.length > 0 && (
          <section className="space-y-6">
            <Reveal direction="up">
              <div className="flex items-center gap-2.5 pb-2 border-b border-slate-200">
                <Users size={22} className="text-gdfa-blue" />
                <h2 className="font-heading font-black text-xl sm:text-2xl text-gdfa-navy tracking-tight uppercase">
                  Executive Committee (Working Council)
                </h2>
                <span className="text-[10px] font-mono font-bold text-blue-700 bg-blue-50 px-2.5 py-0.5 rounded-full border border-blue-200 uppercase">
                  District Council ({executiveMembers.length})
                </span>
              </div>
            </Reveal>

            <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
              {executiveMembers.map((m) => (
                <StaggerItem key={m.id}>
                  <div className="glass-card-interactive rounded-2xl p-5 border border-slate-200/90 shadow-2xs hover:shadow-lg transition-all h-full flex flex-col justify-between group">
                    <div className="space-y-3">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-slate-100 to-slate-200 border border-slate-200 shrink-0 flex items-center justify-center font-bold text-gdfa-navy shadow-inner group-hover:bg-red-50 group-hover:border-red-200 transition-colors">
                          {m.photo_url ? (
                            <img src={m.photo_url} alt={m.name} className="w-full h-full object-cover rounded-xl" />
                          ) : (
                            <Shield size={20} className="text-gdfa-navy/60 group-hover:text-gdfa-red transition-colors" />
                          )}
                        </div>
                        <div className="min-w-0">
                          <h4 className="font-heading font-black text-slate-900 text-sm leading-snug truncate group-hover:text-gdfa-red transition-colors">
                            {m.name}
                          </h4>
                          <span className="text-[10px] font-extrabold text-gdfa-red uppercase tracking-wider block">
                            {m.designation || 'Executive Member'}
                          </span>
                        </div>
                      </div>

                      <p className="text-[11px] text-slate-500 leading-relaxed line-clamp-2">
                        {m.bio || 'Elected executive member actively supporting grassroots coaching, tournament organization, and school outreach.'}
                      </p>
                    </div>

                    <div className="mt-3 pt-2.5 border-t border-slate-100 flex items-center justify-between text-[10px] text-slate-400">
                      <span>Mandate: {m.term_start}–{m.term_end}</span>
                      <span className="text-emerald-600 font-bold">Active</span>
                    </div>
                  </div>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </section>
        )}

      </div>
    </div>
  );
};
