import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { contentService, siteService } from '../api/client';
import { Award, Shield, Target, Users, BookOpen, Clock, ArrowRight, CheckCircle2 } from 'lucide-react';
import { LoadingSpinner } from '../components/common/LoadingSpinner';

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
    { year: '1952', title: 'Federation Foundation', desc: 'GDFA established by visionary football pioneers to govern and organize competitive football in Gwalior region.' },
    { year: '1974', title: 'Captain Roop Singh Gold Cup', desc: 'Inauguration of the historic all-India tournament hosted at Captain Roop Singh Stadium, attracting national clubs.' },
    { year: '2010', title: 'State & National Charter Renewal', desc: 'Formalized regulatory governance under MP Societies Act with accredited affiliation to MPFA and AIFF.' },
    { year: '2026', title: 'Digital Federation Transformation', desc: 'Launch of centralized district management portal, grassroots player registry, and certified coaching pipelines.' },
  ];

  return (
    <div className="space-y-12 pb-20">
      {/* Editorial Header Banner */}
      <section className="bg-gdfa-navy text-white py-14 sm:py-20 px-4 sm:px-6 lg:px-8 border-b-4 border-gdfa-red relative overflow-hidden">
        <div className="max-w-7xl mx-auto relative z-10 space-y-3">
          <div className="flex items-center space-x-2 text-xs font-extrabold uppercase tracking-widest text-gdfa-gold">
            <Link to="/" className="hover:text-white transition">Home</Link>
            <span>/</span>
            <span className="text-white">About GDFA</span>
          </div>
          <h1 className="font-heading font-black text-3xl sm:text-5xl text-white tracking-tight">
            About the Association
          </h1>
          <p className="text-slate-300 text-sm sm:text-base max-w-3xl leading-relaxed font-normal">
            Governing, developing, and inspiring football excellence across Gwalior district under the charter of MPFA and AIFF since 1952.
          </p>
        </div>
      </section>

      {/* Main Content Area */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          {/* Main Body */}
          <div className="lg:col-span-8 space-y-8">
            <div className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200 shadow-xs space-y-6">
              {page?.content ? (
                <div
                  className="prose prose-slate max-w-none text-slate-800 leading-relaxed space-y-4 text-xs sm:text-sm font-sans"
                  dangerouslySetInnerHTML={{ __html: page.content }}
                />
              ) : (
                <div className="space-y-4 text-slate-700 leading-relaxed text-xs sm:text-sm">
                  <h2 className="text-xl sm:text-2xl font-heading font-black text-gdfa-navy">
                    Historical Overview & Mandate
                  </h2>
                  <p>
                    Established in 1952, the <strong>Gwalior District Football Association (GDFA)</strong> is the official recognized governing body for football across Gwalior district, working in direct affiliation with the Madhya Pradesh Football Association (MPFA) and the All India Football Federation (AIFF).
                  </p>
                  <p>
                    Over seven decades, GDFA has organized premier tournaments including the historic Captain Roop Singh Gold Cup, the Scindia Memorial Trophy, and the annual District Senior Division League, fostering generations of talented footballers who have represented Madhya Pradesh and national teams.
                  </p>
                  <blockquote className="border-l-4 border-gdfa-red pl-4 py-2 italic bg-slate-50 rounded-r-xl text-slate-700 font-medium">
                    "Our foundational mission is to ensure every aspiring boy and girl across Gwalior district has access to structured football tournaments, certified coaching, and transparent merit-based pathways."
                  </blockquote>
                </div>
              )}
            </div>

            {/* Visual Photo Card of GDFA Flag Parade */}
            <div className="bg-white rounded-3xl overflow-hidden border border-slate-200 shadow-xs">
              <div className="relative aspect-[16/9] bg-gdfa-navy overflow-hidden">
                <img
                  src="/images/gdfa-flag-parade.jpg"
                  alt="GDFA Youth March Past with Association Flag"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-5 right-5 text-white">
                  <span className="text-[11px] font-mono text-gdfa-gold font-bold uppercase tracking-wider block">
                    Gwalior District Football Association • Official March-Past
                  </span>
                  <h4 className="font-heading font-black text-lg sm:text-xl text-white">
                    Youth Footballers Carrying the GDFA Crest Flag
                  </h4>
                </div>
              </div>
              <div className="p-4 sm:p-5 bg-slate-50 border-t border-slate-100 flex items-center justify-between text-xs text-slate-600">
                <span>Ceremonial opening march at Captain Roop Singh Stadium, Gwalior</span>
                <span className="font-semibold text-gdfa-navy">Estd. 1952</span>
              </div>
            </div>

            {/* Historical Timeline */}
            <div className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200 shadow-xs space-y-6">
              <div className="border-b border-slate-100 pb-4">
                <span className="text-xs font-extrabold text-gdfa-red uppercase tracking-widest block">Historical Milestones</span>
                <h3 className="font-heading font-black text-xl sm:text-2xl text-gdfa-navy mt-0.5">
                  Chronicle of Association Milestones
                </h3>
              </div>

              <div className="space-y-6 pt-2">
                {milestones.map((m, idx) => (
                  <div key={idx} className="flex items-start gap-4 sm:gap-6">
                    <span className="shrink-0 bg-gdfa-navy text-gdfa-gold font-mono font-black text-sm px-3 py-1.5 rounded-md">
                      {m.year}
                    </span>
                    <div className="space-y-1">
                      <h4 className="font-heading font-bold text-slate-900 text-sm sm:text-base">
                        {m.title}
                      </h4>
                      <p className="text-xs text-slate-600 leading-relaxed">
                        {m.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar Affiliation Card & Strategic Pillars */}
          <div className="lg:col-span-4 space-y-6">
            <div className="bg-gdfa-navy text-white rounded-3xl p-6 sm:p-8 shadow-md border-t-4 border-gdfa-red space-y-4">
              <div className="flex items-center space-x-3">
                <Shield size={28} className="text-gdfa-gold" />
                <div>
                  <h3 className="font-heading font-black text-base uppercase text-white">
                    Affiliation Credentials
                  </h3>
                  <span className="text-[11px] text-slate-400">Verified District Charter</span>
                </div>
              </div>

              <div className="space-y-3.5 text-xs pt-3 border-t border-white/10 text-slate-300">
                <div>
                  <span className="text-slate-400 block font-semibold text-[11px]">State Governing Body:</span>
                  <span className="text-white font-bold">Madhya Pradesh Football Association (MPFA)</span>
                </div>
                <div>
                  <span className="text-slate-400 block font-semibold text-[11px]">National Governing Body:</span>
                  <span className="text-white font-bold">All India Football Federation (AIFF)</span>
                </div>
                <div>
                  <span className="text-slate-400 block font-semibold text-[11px]">Registration Certificate:</span>
                  <span className="text-gdfa-gold font-mono">{settings?.registration_no || 'MP-GWL/SOC/1952/GDFA-04'}</span>
                </div>
                <div>
                  <span className="text-slate-400 block font-semibold text-[11px]">Secretariat Headquarters:</span>
                  <span className="text-white">{settings?.office_address || 'Captain Roop Singh Stadium, Gwalior'}</span>
                </div>
              </div>

              <div className="pt-2 border-t border-white/10">
                <Link
                  to="/constitution"
                  className="w-full flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 text-white text-xs font-bold uppercase tracking-wider py-2.5 rounded-sm transition"
                >
                  <BookOpen size={14} />
                  <span>View Official Constitution</span>
                </Link>
              </div>
            </div>

            {/* Core Pillars */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-xs space-y-4">
              <h3 className="font-heading font-black text-base text-gdfa-navy uppercase tracking-wide border-b border-slate-100 pb-3">
                GDFA Strategic Pillars
              </h3>
              <div className="space-y-4 text-xs">
                <div className="flex items-start gap-3">
                  <Target size={18} className="text-gdfa-red shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-bold text-slate-900 text-sm">Grassroots Pipelines</h4>
                    <p className="text-slate-500 mt-0.5">School and municipal scouting tournaments from ages 6 to 19.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Award size={18} className="text-gdfa-red shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-bold text-slate-900 text-sm">Technical Education</h4>
                    <p className="text-slate-500 mt-0.5">Accredited AIFF coaching badges and referee clinics.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Users size={18} className="text-gdfa-red shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-bold text-slate-900 text-sm">Inclusive Football</h4>
                    <p className="text-slate-500 mt-0.5">Expanding girls' district leagues and rural academy outreach.</p>
                  </div>
                </div>
              </div>

              <div className="pt-2 border-t border-slate-100">
                <Link
                  to="/governance"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-gdfa-red hover:text-gdfa-crimson uppercase tracking-wider"
                >
                  <span>Meet Executive Committee</span>
                  <ArrowRight size={13} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
