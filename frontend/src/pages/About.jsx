import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { contentService, siteService } from '../api/client';
import { Award, Shield, Target, Users, BookOpen, Clock, ArrowRight, CheckCircle2, Trophy, Flag, Sparkles } from 'lucide-react';
import { LoadingSpinner } from '../components/common/LoadingSpinner';
import { InfiniteMarquee } from '../components/common/InfiniteMarquee';
import { SEO } from '../components/common/SEO';
import { Reveal, StaggerContainer, StaggerItem, TacticalPitchGraphics, MOTION_EASE } from '../components/motion/Motion';

export const About = () => {
  const [page, setPage] = useState(null);
  const [settings, setSettings] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      contentService.getPage('about-gdfa'),
      siteService.getSettings(),
    ])
      .then(([pageData, settingsData]) => {
        setPage(pageData);
        setSettings(settingsData);
      })
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <LoadingSpinner fullPage text="Loading Association History & Charter..." />;

  const milestones = [
    { 
      year: '1952', 
      title: 'Federation Foundation', 
      desc: 'GDFA established by visionary football pioneers to govern and organize competitive football in Gwalior region under MP Societies Act.',
      tag: 'Foundation Era',
      icon: Flag
    },
    { 
      year: '1974', 
      title: 'Captain Roop Singh Gold Cup', 
      desc: 'Inauguration of the landmark all-India invitational tournament hosted at Captain Roop Singh Stadium, attracting national premier division clubs.',
      tag: 'Historic Landmark',
      icon: Trophy
    },
    { 
      year: '2010', 
      title: 'State & National Charter Renewal', 
      desc: 'Formalized statutory governance under MP Societies Act with accredited affiliation to Madhya Pradesh Football Association and AIFF.',
      tag: 'Statutory Governance',
      icon: Shield
    },
    { 
      year: '2026', 
      title: 'Digital Federation Transformation', 
      desc: 'Launch of centralized district management portal, grassroots digital player registry, live match centre, and certified coaching clinics.',
      tag: 'Digital Age',
      icon: Sparkles
    },
  ];

  return (
    <div className="space-y-8 sm:space-y-12 pb-20">
      <SEO
        title="About GDFA – Heritage, Charter & Governance | Gwalior District Football Association"
        description="Discover the 70+ year legacy of the Gwalior District Football Association (GDFA). Founded in 1952, governing football tournaments, club development, and youth pathways in Gwalior, MP."
        canonical="https://www.gdfa.in/about"
        breadcrumbs={[
          { name: "Home", url: "/" },
          { name: "About GDFA", url: "/about" }
        ]}
        keywords="About GDFA, Gwalior District Football Association History, GDFA Foundation 1952, MPFA Affiliation, Captain Roop Singh Stadium Gwalior"
      />

      {/* Editorial Header Banner with 2D Tactical Field Overlay */}
      <section className="bg-gdfa-dark text-white py-10 sm:py-16 px-3.5 sm:px-6 lg:px-8 border-b border-white/10 relative overflow-hidden">
        {/* Subtle dark stadium gradients */}
        <div className="absolute inset-0 bg-gradient-to-br from-gdfa-dark via-gdfa-navy to-gdfa-dark opacity-98 pointer-events-none" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_65%_25%,rgba(230,57,70,0.2)_0%,rgba(10,17,40,0.92)_55%,#060B1A_100%)] pointer-events-none" />
        
        {/* Crazy 2D Tactical Pitch Motion Graphics */}
        <TacticalPitchGraphics className="opacity-15 text-white/50" />

        <div className="max-w-7xl mx-auto relative z-10 space-y-3">
          <div className="flex items-center space-x-2 text-[11px] sm:text-xs font-extrabold uppercase tracking-widest text-gdfa-gold">
            <Link to="/" className="hover:text-white transition">Home</Link>
            <span>/</span>
            <span className="text-white">About GDFA</span>
          </div>
          <h1 className="font-heading font-black text-2xl xs:text-3xl sm:text-4xl lg:text-5xl text-white tracking-tight">
            About the Association
          </h1>
          <p className="text-slate-300 text-xs sm:text-base max-w-3xl leading-relaxed font-normal">
            Governing, developing, and inspiring football excellence across Gwalior district under the charter of MPFA and AIFF since 1952.
          </p>
        </div>
      </section>

      {/* Infinite Editorial Text Marquee Ribbon */}
      <InfiniteMarquee speed={22} variant="dark" />

      {/* Main Content Area */}
      <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12">
          {/* Main Body */}
          <div className="lg:col-span-8 space-y-6 sm:space-y-8">
            <Reveal direction="up">
              <div className="bg-white rounded-3xl p-4 sm:p-10 border border-slate-200 shadow-xs space-y-4 sm:space-y-6">
                {page?.content ? (
                  <div
                    className="prose prose-slate max-w-none text-slate-800 leading-relaxed space-y-4 text-xs sm:text-sm font-sans"
                    dangerouslySetInnerHTML={{ __html: page.content }}
                  />
                ) : (
                  <div className="space-y-3 sm:space-y-4 text-slate-700 leading-relaxed text-xs sm:text-sm">
                    <h2 className="text-lg sm:text-2xl font-heading font-black text-gdfa-navy">
                      Historical Overview & Mission
                    </h2>
                    <p>
                      Established in 1952, the <strong>Gwalior District Football Association (GDFA)</strong> is the official recognized governing body for football across Gwalior district, working in direct affiliation with the Madhya Pradesh Football Association (MPFA) and the All India Football Federation (AIFF).
                    </p>
                    <p>
                      Over seven decades, GDFA has organized premier tournaments including the historic Captain Roop Singh Gold Cup, the Scindia Memorial Trophy, and the annual District Senior Division League, fostering generations of talented footballers who have represented Madhya Pradesh and national teams.
                    </p>
                    <blockquote className="border-l-4 border-gdfa-red pl-3 sm:pl-4 py-2 italic bg-slate-50 rounded-r-xl text-slate-700 font-medium text-xs sm:text-sm">
                      "Our foundational mission is to ensure every aspiring boy and girl across Gwalior district has access to structured football tournaments, certified coaching, and transparent merit-based pathways."
                    </blockquote>
                  </div>
                )}
              </div>
            </Reveal>

            {/* Visual Photo Card of GDFA Flag Parade */}
            <Reveal direction="up" delay={0.1}>
              <div className="bg-white rounded-3xl overflow-hidden border border-slate-200 shadow-xs">
                <div className="relative aspect-[16/9] bg-gdfa-dark overflow-hidden group">
                  <img
                    src="/images/gdfa-flag-parade.jpg"
                    alt="GDFA Youth March Past with Association Flag"
                    className="w-full h-full object-cover group-hover:scale-104 transition duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/20 to-transparent" />
                  <div className="absolute bottom-3 left-3 right-3 sm:bottom-4 sm:left-5 sm:right-5 text-white">
                    <span className="text-[10px] sm:text-[11px] font-mono text-gdfa-gold font-bold uppercase tracking-wider block">
                      GDFA • Official March-Past
                    </span>
                    <h4 className="font-heading font-black text-sm sm:text-xl text-white">
                      Youth Footballers Carrying the GDFA Crest Flag
                    </h4>
                  </div>
                </div>
                <div className="p-3.5 sm:p-5 bg-slate-50 border-t border-slate-100 flex flex-col xs:flex-row xs:items-center justify-between text-[11px] sm:text-xs text-slate-600 gap-1">
                  <span>Ceremonial opening march at Captain Roop Singh Stadium</span>
                  <span className="font-bold text-gdfa-navy">Estd. 1952</span>
                </div>
              </div>
            </Reveal>

            {/* 3. INTERACTIVE SCROLL-REVEALING TIMELINE */}
            <div className="bg-white rounded-3xl p-4 sm:p-10 border border-slate-200 shadow-xs space-y-6 sm:space-y-8 relative overflow-hidden">
              <div className="border-b border-slate-100 pb-3 sm:pb-4">
                <div className="flex items-center gap-2 mb-1">
                  <span className="w-2 h-2 rounded-full bg-gdfa-red animate-pulse" />
                  <span className="text-[10px] sm:text-xs font-black text-gdfa-red uppercase tracking-widest block">
                    Interactive Historical Timeline
                  </span>
                </div>
                <h3 className="font-heading font-black text-lg sm:text-2xl text-gdfa-navy">
                  Chronicle of Association Milestones (1952 – 2026)
                </h3>
              </div>

              {/* Timeline Container with Animated Laser Path */}
              <div className="relative pl-5 sm:pl-10 space-y-6 sm:space-y-8 before:absolute before:left-2.5 sm:before:left-5 before:top-2 before:bottom-2 before:w-0.5 before:bg-gradient-to-b before:from-gdfa-red before:via-gdfa-gold before:to-gdfa-red">
                {milestones.map((m, idx) => {
                  const Icon = m.icon;
                  return (
                    <Reveal key={m.year} direction="up" delay={idx * 0.12} className="relative">
                      {/* Glowing Node Dot on Timeline */}
                      <div className="absolute -left-5 sm:-left-10 top-1 w-5 h-5 sm:w-10 sm:h-10 rounded-full bg-white border-2 border-gdfa-red shadow-md flex items-center justify-center -translate-x-1/2 group">
                        <span className="w-1.5 h-1.5 sm:w-3 sm:h-3 rounded-full bg-gdfa-red animate-ping absolute opacity-50" />
                        <Icon size={12} className="text-gdfa-red shrink-0 relative z-10 sm:hidden" />
                        <Icon size={16} className="text-gdfa-red shrink-0 relative z-10 hidden sm:block" />
                      </div>

                      {/* Milestone Card with Hover Lift */}
                      <motion.div
                        whileHover={{ x: 4 }}
                        transition={{ duration: 0.2 }}
                        className="bg-slate-50/80 hover:bg-white rounded-2xl p-3.5 sm:p-5 border border-slate-200 hover:border-gdfa-red/40 hover:shadow-md transition-all space-y-1.5 sm:space-y-2"
                      >
                        <div className="flex items-center justify-between flex-wrap gap-1.5">
                          <span className="bg-gdfa-navy text-gdfa-gold font-mono font-black text-[11px] sm:text-sm px-2.5 py-0.5 rounded-lg shadow-2xs">
                            {m.year}
                          </span>
                          <span className="text-[9px] sm:text-[10px] font-extrabold uppercase tracking-wider text-slate-400 bg-white px-2 py-0.5 rounded-full border border-slate-200">
                            {m.tag}
                          </span>
                        </div>

                        <h4 className="font-heading font-black text-slate-900 text-sm sm:text-lg">
                          {m.title}
                        </h4>

                        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                          {m.desc}
                        </p>
                      </motion.div>
                    </Reveal>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Sidebar Affiliation Card & Strategic Pillars */}
          <div className="lg:col-span-4 space-y-6">
            <Reveal direction="right">
              <div className="bg-gdfa-dark text-white rounded-3xl p-4 sm:p-8 shadow-xl border-t-4 border-gdfa-red space-y-4 relative overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_100%_0%,rgba(230,57,70,0.18)_0%,transparent_60%)] pointer-events-none" />

                <div className="flex items-center space-x-3 relative z-10">
                  <Shield size={24} className="text-gdfa-gold shrink-0" />
                  <div>
                    <h3 className="font-heading font-black text-sm sm:text-base uppercase text-white">
                      Affiliation Credentials
                    </h3>
                    <span className="text-[10px] sm:text-[11px] text-slate-400">Verified District Charter</span>
                  </div>
                </div>

                <div className="space-y-3 text-xs pt-3 border-t border-white/10 text-slate-300 relative z-10">
                  <div>
                    <span className="text-slate-400 block font-semibold text-[10px] sm:text-[11px]">State Governing Body:</span>
                    <span className="text-white font-bold">Madhya Pradesh Football Association (MPFA)</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block font-semibold text-[10px] sm:text-[11px]">National Governing Body:</span>
                    <span className="text-white font-bold">All India Football Federation (AIFF)</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block font-semibold text-[10px] sm:text-[11px]">Registration Certificate:</span>
                    <span className="text-gdfa-gold font-mono">{settings?.registration_no || 'MP-GWL/SOC/1952/GDFA-04'}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block font-semibold text-[10px] sm:text-[11px]">Affiliated District Jurisdiction:</span>
                    <span className="text-white">Gwalior District, Madhya Pradesh</span>
                  </div>
                </div>

                <div className="pt-2 border-t border-white/10 relative z-10">
                  <Link
                    to="/constitution"
                    className="w-full flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 text-white text-xs font-bold uppercase tracking-wider py-2.5 rounded-lg transition border border-white/15"
                  >
                    <BookOpen size={14} />
                    <span>View Official Constitution</span>
                  </Link>
                </div>
              </div>
            </Reveal>

            {/* Core Pillars */}
            <Reveal direction="right" delay={0.15}>
              <div className="bg-white rounded-3xl p-4 sm:p-8 border border-slate-200 shadow-xs space-y-4">
                <h3 className="font-heading font-black text-sm sm:text-base text-gdfa-navy uppercase tracking-wide border-b border-slate-100 pb-3">
                  GDFA Strategic Pillars
                </h3>
                <div className="space-y-3.5 text-xs">
                  <div className="flex items-start gap-3">
                    <Target size={18} className="text-gdfa-red shrink-0 mt-0.5" />
                    <div>
                      <h4 className="font-bold text-slate-900 text-xs sm:text-sm">Grassroots Pipelines</h4>
                      <p className="text-slate-500 mt-0.5">School and municipal scouting tournaments from ages 6 to 19.</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Award size={18} className="text-gdfa-red shrink-0 mt-0.5" />
                    <div>
                      <h4 className="font-bold text-slate-900 text-xs sm:text-sm">Technical Education</h4>
                      <p className="text-slate-500 mt-0.5">Accredited AIFF coaching badges and referee clinics.</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Users size={18} className="text-gdfa-red shrink-0 mt-0.5" />
                    <div>
                      <h4 className="font-bold text-slate-900 text-xs sm:text-sm">Inclusive Football</h4>
                      <p className="text-slate-500 mt-0.5">Expanding girls' district leagues and rural academy outreach.</p>
                    </div>
                  </div>
                </div>

                <div className="pt-2 border-t border-slate-100">
                  <Link
                    to="/governance"
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-gdfa-red hover:text-gdfa-crimson uppercase tracking-wider group"
                  >
                    <span>Meet Executive Committee</span>
                    <ArrowRight size={13} className="transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </div>
  );
};
