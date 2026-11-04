import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { governanceService, siteService } from '../api/client';
import { SEO } from '../components/common/SEO';
import { 
  Users, Award, Shield, Mail, Phone, CheckCircle2, 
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

// Helper to resolve official high-resolution photo with fallback
const getMemberPhoto = (member) => {
  if (member?.photo_url && member.photo_url.trim()) return member.photo_url;
  if (member?.effective_photo && member.effective_photo.trim()) return member.effective_photo;
  if (member?.photo && typeof member.photo === 'string' && member.photo.trim()) return member.photo;
  const d = (member?.designation || '').toLowerCase();
  const n = (member?.name || '').toLowerCase();
  // ONLY President (NOT Vice President) and Jyoditya Bhadoriya gets the president's official photo
  if ((d.includes('president') && !d.includes('vice')) || n.includes('jyoditya')) {
    return '/images/president-jyoditya-bhadoriya.jpg';
  }
  return null;
};

// Universal Standard Committee Member Card: EXACT SAME SIZE, PROPORTIONS & PHOTO CONTAINER
const CommitteeMemberCard = ({ member, settings }) => {
  const photo = getMemberPhoto(member);
  const designationLower = (member.designation || '').toLowerCase();
  const isPresident = designationLower.includes('president') && !designationLower.includes('vice');
  const isVP = designationLower.includes('vice president') || designationLower.includes('vp');
  const isSecretary = designationLower.includes('secretary') && !designationLower.includes('vice');
  const isTreasurer = designationLower.includes('treasurer');

  // Role badge styling & iconography
  let badgeColor = 'bg-slate-100 text-slate-800 border-slate-200';
  let RoleIcon = Users;
  let councilLabel = 'Executive Working Council';

  if (isPresident) {
    badgeColor = 'bg-amber-100 text-amber-900 border-amber-300 shadow-2xs';
    RoleIcon = Crown;
    councilLabel = 'Executive Board Chair';
  } else if (isVP) {
    badgeColor = 'bg-amber-50 text-amber-800 border-amber-200';
    RoleIcon = Star;
    councilLabel = 'Executive Leadership Council';
  } else if (isSecretary) {
    badgeColor = 'bg-red-50 text-gdfa-red border-red-200';
    RoleIcon = Briefcase;
    councilLabel = 'District Secretariat Head';
  } else if (isTreasurer) {
    badgeColor = 'bg-blue-50 text-blue-800 border-blue-200';
    RoleIcon = Award;
    councilLabel = 'Finance & Accounts Office';
  }

  const bioText = member.bio || (isPresident ? settings?.president_message : isSecretary ? settings?.secretary_message : 'Elected executive member actively supporting grassroots coaching, tournament organization, and district football development.');

  return (
    <div className="glass-card-interactive rounded-3xl p-4 sm:p-5 border border-slate-200/90 shadow-sm hover:shadow-xl hover:border-gdfa-red/40 transition-all duration-300 flex flex-col xs:flex-row items-center xs:items-stretch gap-4 sm:gap-5 group h-full bg-white">
      {/* 1. Left Side: Standard Fixed 3:4 Aspect-Ratio Photo Container */}
      <div className="w-28 sm:w-32 aspect-[3/4] rounded-2xl overflow-hidden bg-slate-950 ring-2 ring-slate-100 group-hover:ring-gdfa-red/40 transition-all relative shrink-0 shadow-inner flex items-center justify-center">
        {photo ? (
          <>
            {/* Ambient background blur */}
            <img
              src={photo}
              alt=""
              aria-hidden="true"
              className="absolute inset-0 w-full h-full object-cover blur-md scale-110 opacity-35 pointer-events-none"
            />
            {/* Full uncropped photo */}
            <img
              src={photo}
              alt={member.name}
              className="relative z-10 w-full h-full object-contain p-1.5 transition-transform duration-300 group-hover:scale-103"
              onError={(e) => {
                e.currentTarget.onerror = null;
                e.currentTarget.src = '/placeholder-person.jpg';
              }}
            />
          </>
        ) : (
          <div className="flex flex-col items-center justify-center text-slate-400 p-2 text-center select-none">
            <div className="w-12 h-12 rounded-full bg-slate-800/90 border border-slate-700/80 flex items-center justify-center text-slate-300 shadow-inner group-hover:scale-105 transition-transform">
              <Users size={22} className="text-slate-300 group-hover:text-gdfa-red transition-colors" />
            </div>
            <span className="text-[9px] font-bold uppercase tracking-wider text-slate-400 mt-2">
              GDFA Council
            </span>
          </div>
        )}
      </div>

      {/* 2. Right Side: Details & Actions */}
      <div className="flex-1 min-w-0 flex flex-col justify-between py-0.5 space-y-2 text-center xs:text-left">
        <div className="space-y-1">
          <div className="flex items-center justify-center xs:justify-start gap-1.5">
            <span className={`inline-flex items-center gap-1 text-[9.5px] sm:text-[10px] font-black uppercase tracking-wider px-2.5 py-0.5 rounded-full border ${badgeColor} truncate max-w-full`}>
              <RoleIcon size={11} className="shrink-0" />
              <span className="truncate">{member.designation}</span>
            </span>
          </div>

          <h3 className="font-heading font-black text-slate-900 text-base sm:text-lg leading-tight tracking-tight group-hover:text-gdfa-red transition-colors truncate">
            {member.name}
          </h3>

          <span className="text-[11px] text-gdfa-gold font-bold block truncate">
            {councilLabel}
          </span>

          <p className="text-xs text-slate-600 leading-relaxed line-clamp-2 pt-0.5">
            {bioText}
          </p>

          {isSecretary && (
            <Link
              to="/secretary-vinay-kadam"
              className="inline-flex items-center gap-1 text-[11px] font-bold text-gdfa-red hover:text-gdfa-crimson pt-1 underline"
            >
              <span>View Full Secretary Profile</span>
              <ArrowRight size={11} />
            </Link>
          )}

          {isPresident && (
            <Link
              to="/president"
              className="inline-flex items-center gap-1 text-[11px] font-bold text-amber-800 hover:text-amber-900 pt-1 underline"
            >
              <span>View Full President Profile</span>
              <ArrowRight size={11} />
            </Link>
          )}
        </div>

        {/* Bottom Baseline Bar */}
        <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-[10px] sm:text-[11px] text-slate-500">
          <span className="flex items-center gap-1 font-bold text-emerald-700">
            <CheckCircle2 size={12} className="shrink-0" />
            <span>Accredited Officer</span>
          </span>
          <span className="font-mono text-slate-400 text-[10px]">GDFA Executive</span>
        </div>
      </div>
    </div>
  );
};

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
    <div className="space-y-8 sm:space-y-12 pb-24 overflow-x-hidden">
      <SEO
        title="GDFA Executive Committee & Governance Council | Gwalior District Football Association"
        description="Official Executive Committee and governance roster of the Gwalior District Football Association (GDFA). Elected council office bearers governing football in Gwalior."
        canonical="https://www.gdfa.in/governance"
        breadcrumbs={[
          { name: "Home", url: "/" },
          { name: "GDFA Office Bearers", url: "/office-bearers" },
          { name: "Executive Committee", url: "/governance" }
        ]}
        keywords="GDFA Executive Committee, GDFA Governance, GDFA Office Bearers, GDFA Secretary, GDFA President, Vinay Kadam, Jyoditya Bhadoriya"
      />

      {/* 1. Header Banner with 2D Tactical Field Overlay */}
      <section className="bg-gdfa-dark text-white py-10 sm:py-16 px-3.5 sm:px-6 lg:px-8 border-b border-white/10 relative overflow-hidden">
        {/* Stadium gradients */}
        <div className="absolute inset-0 bg-gradient-to-br from-gdfa-dark via-gdfa-navy to-gdfa-dark opacity-98 pointer-events-none" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_65%_25%,rgba(230,57,70,0.22)_0%,rgba(10,17,40,0.92)_55%,#060B1A_100%)] pointer-events-none" />
        
        {/* 2D Tactical Pitch Graphics */}
        <TacticalPitchGraphics className="opacity-15 text-white/50" />

        <div className="max-w-7xl mx-auto space-y-3 relative z-10">
          <div className="flex items-center space-x-2 text-[11px] sm:text-xs font-extrabold uppercase tracking-widest text-gdfa-gold">
            <Link to="/" className="hover:text-white transition">Home</Link>
            <span>/</span>
            <Link to="/about" className="hover:text-white transition">About</Link>
            <span>/</span>
            <span className="text-white">Governance</span>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div>
              <h1 className="font-heading font-black text-2xl xs:text-3xl sm:text-4xl lg:text-5xl text-white tracking-tight">
                Committee & Governance Roster
              </h1>
              <p className="text-slate-300 text-xs sm:text-base max-w-3xl leading-relaxed font-normal mt-2">
                Official governing council, executive officers, and statutory office bearers of Gwalior District Football Association.
              </p>
            </div>

            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md px-3 sm:px-4 py-1.5 sm:py-2 rounded-xl border border-white/15 shrink-0 self-start lg:self-auto">
              <Shield size={15} className="text-gdfa-gold" />
              <span className="text-[11px] sm:text-xs font-mono font-bold text-slate-200">
                Reg: {settings?.registration_no || '5591/06/2010'}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Infinite Marquee Ribbon */}
      <InfiniteMarquee speed={22} variant="dark" />

      {/* 2. Designation Filter Pills */}
      <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8">
        <div className="flex items-center gap-1.5 sm:gap-2 border-b border-slate-200 pb-3 sm:pb-4 overflow-x-auto scrollbar-none">
          <button
            onClick={() => setActiveFilter('ALL')}
            className={`shrink-0 px-3 sm:px-4 py-1.5 sm:py-2 rounded-xl text-[11px] sm:text-xs font-extrabold uppercase tracking-wider transition ${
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
              className={`shrink-0 px-3 sm:px-4 py-1.5 sm:py-2 rounded-xl text-[11px] sm:text-xs font-extrabold uppercase tracking-wider transition ${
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
              className={`shrink-0 px-3 sm:px-4 py-1.5 sm:py-2 rounded-xl text-[11px] sm:text-xs font-extrabold uppercase tracking-wider transition ${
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
              className={`shrink-0 px-3 sm:px-4 py-1.5 sm:py-2 rounded-xl text-[11px] sm:text-xs font-extrabold uppercase tracking-wider transition ${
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
              className={`shrink-0 px-3 sm:px-4 py-1.5 sm:py-2 rounded-xl text-[11px] sm:text-xs font-extrabold uppercase tracking-wider transition ${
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
              className={`shrink-0 px-3 sm:px-4 py-1.5 sm:py-2 rounded-xl text-[11px] sm:text-xs font-extrabold uppercase tracking-wider transition ${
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
      <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 space-y-10 sm:space-y-16">

        {/* ========================================================
            SECTION 1: OFFICE OF THE PRESIDENT
           ======================================================== */}
        {showPresident && president && (
          <section className="space-y-4 sm:space-y-6">
            <Reveal direction="up">
              <div className="flex items-center gap-2 pb-2 border-b border-slate-200">
                <Crown size={20} className="text-amber-500 shrink-0" />
                <h2 className="font-heading font-black text-lg sm:text-2xl text-gdfa-navy tracking-tight uppercase truncate">
                  Office of the President
                </h2>
                <span className="text-[9px] sm:text-[10px] font-mono font-bold text-amber-600 bg-amber-50 px-2 py-0.5 rounded-full border border-amber-200 uppercase shrink-0">
                  Executive Head
                </span>
              </div>
            </Reveal>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
              <Reveal direction="up">
                <CommitteeMemberCard member={president} settings={settings} />
              </Reveal>
            </div>
          </section>
        )}

        {/* ========================================================
            SECTION 2: VICE PRESIDENTS
           ======================================================== */}
        {showVicePresidents && vicePresidents.length > 0 && (
          <section className="space-y-4 sm:space-y-6">
            <Reveal direction="up">
              <div className="flex items-center gap-2 pb-2 border-b border-slate-200">
                <Star size={20} className="text-gdfa-gold shrink-0" />
                <h2 className="font-heading font-black text-lg sm:text-2xl text-gdfa-navy tracking-tight uppercase truncate">
                  Vice Presidents
                </h2>
                <span className="text-[9px] sm:text-[10px] font-mono font-bold text-amber-700 bg-amber-50 px-2 py-0.5 rounded-full border border-amber-200 uppercase shrink-0">
                  Executive Council ({vicePresidents.length})
                </span>
              </div>
            </Reveal>

            <StaggerContainer className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
              {vicePresidents.map((vp) => (
                <StaggerItem key={vp.id}>
                  <CommitteeMemberCard member={vp} settings={settings} />
                </StaggerItem>
              ))}
            </StaggerContainer>
          </section>
        )}

        {/* ========================================================
            SECTION 3: PRINCIPAL EXECUTIVE OFFICERS (Secretary & Treasurer)
           ======================================================== */}
        {((showSecretaries && secretaries.length > 0) || (showTreasurers && treasurers.length > 0)) && (
          <section className="space-y-4 sm:space-y-6">
            <Reveal direction="up">
              <div className="flex items-center gap-2 pb-2 border-b border-slate-200">
                <Briefcase size={20} className="text-gdfa-red shrink-0" />
                <h2 className="font-heading font-black text-lg sm:text-2xl text-gdfa-navy tracking-tight uppercase truncate">
                  Principal Executive Officers
                </h2>
                <span className="text-[9px] sm:text-[10px] font-mono font-bold text-red-600 bg-red-50 px-2 py-0.5 rounded-full border border-red-200 uppercase shrink-0">
                  Administration & Treasury
                </span>
              </div>
            </Reveal>

            <StaggerContainer className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
              {showSecretaries && secretaries.map((sec) => (
                <StaggerItem key={sec.id}>
                  <CommitteeMemberCard member={sec} settings={settings} />
                </StaggerItem>
              ))}
              {showTreasurers && treasurers.map((tr) => (
                <StaggerItem key={tr.id}>
                  <CommitteeMemberCard member={tr} settings={settings} />
                </StaggerItem>
              ))}
            </StaggerContainer>
          </section>
        )}

        {/* ========================================================
            SECTION 4: EXECUTIVE COMMITTEE MEMBERS (Working Council)
           ======================================================== */}
        {showExecutiveMembers && executiveMembers.length > 0 && (
          <section className="space-y-4 sm:space-y-6">
            <Reveal direction="up">
              <div className="flex items-center gap-2 pb-2 border-b border-slate-200">
                <Users size={20} className="text-gdfa-blue shrink-0" />
                <h2 className="font-heading font-black text-lg sm:text-2xl text-gdfa-navy tracking-tight uppercase truncate">
                  Executive Committee (Working Council)
                </h2>
                <span className="text-[9px] sm:text-[10px] font-mono font-bold text-blue-700 bg-blue-50 px-2 py-0.5 rounded-full border border-blue-200 uppercase shrink-0">
                  District Council ({executiveMembers.length})
                </span>
              </div>
            </Reveal>

            <StaggerContainer className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
              {executiveMembers.map((m) => (
                <StaggerItem key={m.id}>
                  <CommitteeMemberCard member={m} settings={settings} />
                </StaggerItem>
              ))}
            </StaggerContainer>
          </section>
        )}

      </div>
    </div>
  );
};
