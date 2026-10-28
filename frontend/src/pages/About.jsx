import React, { useState, useEffect } from 'react';
import { contentService, siteService } from '../api/client';
import { Award, Shield, Target, Users, BookOpen, Clock } from 'lucide-react';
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

  if (loading) return <LoadingSpinner fullPage text="Loading Association History..." />;

  return (
    <div className="space-y-12 pb-16">
      {/* Header Banner */}
      <section className="bg-gdfa-navy text-white py-16 px-4 sm:px-6 lg:px-8 border-b-4 border-gdfa-gold">
        <div className="max-w-7xl mx-auto">
          <span className="text-xs font-bold text-gdfa-gold uppercase tracking-widest block mb-2">
            Official Federation Profile
          </span>
          <h1 className="font-heading font-black text-3xl sm:text-5xl tracking-tight">
            About GDFA
          </h1>
          <p className="text-slate-300 text-sm sm:text-base max-w-3xl mt-3">
            Governing, developing, and inspiring football excellence across Gwalior district since 1952.
          </p>
        </div>
      </section>

      {/* Main Content Area */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Main Body */}
          <div className="lg:col-span-8 bg-white rounded-2xl p-8 border border-slate-200 shadow-xs space-y-6">
            {page?.content ? (
              <div
                className="prose prose-slate max-w-none text-slate-700 leading-relaxed space-y-4"
                dangerouslySetInnerHTML={{ __html: page.content }}
              />
            ) : (
              <div className="space-y-4 text-slate-700 leading-relaxed">
                <h2 className="text-2xl font-bold text-gdfa-navy">Historical Overview</h2>
                <p>
                  Established in 1952, the <strong>Gwalior District Football Association (GDFA)</strong> is the official recognized governing body for football across Gwalior district, working in direct affiliation with the Madhya Pradesh Football Association (MPFA) and the All India Football Federation (AIFF).
                </p>
                <p>
                  Over seven decades, GDFA has organized premier tournaments including the historic Captain Roop Singh Gold Cup, the Scindia Memorial Trophy, and the annual District Senior Division League, fostering generations of talented footballers who have represented Madhya Pradesh and national teams.
                </p>
              </div>
            )}
          </div>

          {/* Sidebar Affiliation Card */}
          <div className="lg:col-span-4 space-y-6">
            <div className="bg-slate-900 text-white rounded-2xl p-6 shadow-md border border-slate-800 space-y-4">
              <div className="flex items-center space-x-3">
                <Shield size={28} className="text-gdfa-gold" />
                <div>
                  <h3 className="font-heading font-bold text-base uppercase">Affiliation Credentials</h3>
                  <span className="text-[11px] text-slate-400">Verified District Charter</span>
                </div>
              </div>

              <div className="space-y-3 text-xs pt-3 border-t border-slate-800 text-slate-300">
                <div>
                  <span className="text-slate-400 block font-semibold">State Governing Body:</span>
                  <span className="text-white font-bold">Madhya Pradesh Football Association (MPFA)</span>
                </div>
                <div>
                  <span className="text-slate-400 block font-semibold">National Governing Body:</span>
                  <span className="text-white font-bold">All India Football Federation (AIFF)</span>
                </div>
                <div>
                  <span className="text-slate-400 block font-semibold">Registration Certificate:</span>
                  <span className="text-gdfa-gold font-mono">{settings?.registration_no || 'MP-GWL/SOC/1952/GDFA-04'}</span>
                </div>
                <div>
                  <span className="text-slate-400 block font-semibold">Secretariat Headquarters:</span>
                  <span className="text-white">{settings?.office_address || 'Captain Roop Singh Stadium, Gwalior'}</span>
                </div>
              </div>
            </div>

            {/* Core Pillars */}
            <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs space-y-4">
              <h3 className="font-heading font-bold text-base text-gdfa-navy uppercase tracking-wide border-b border-slate-100 pb-3">
                GDFA Strategic Pillars
              </h3>
              <div className="space-y-3 text-xs">
                <div className="flex items-start gap-2.5">
                  <Target size={16} className="text-gdfa-red shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-bold text-slate-800">Grassroots Pipelines</h4>
                    <p className="text-slate-500">School and municipal scouting from ages 6 to 19.</p>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <Award size={16} className="text-gdfa-red shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-bold text-slate-800">Technical Education</h4>
                    <p className="text-slate-500">Accredited AIFF coaching badges and referee courses.</p>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <Users size={16} className="text-gdfa-red shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-bold text-slate-800">Inclusive Football</h4>
                    <p className="text-slate-500">Expanding girls' district leagues and rural academy reach.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

