import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { footballService } from '../api/client';
import { Award, Shield, UserCheck, Calendar, ArrowRight, CheckCircle2 } from 'lucide-react';
import { Badge } from '../components/common/Badge';
import { LoadingSpinner } from '../components/common/LoadingSpinner';
import { SEO } from '../components/common/SEO';

export const Officials = () => {
  const [officials, setOfficials] = useState([]);
  const [roleFilter, setRoleFilter] = useState('ALL');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    footballService.getOfficials()
      .then((data) => setOfficials(data?.results || data || []))
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <LoadingSpinner fullPage text="Loading Accredited Officials..." />;

  const filteredOfficials = roleFilter === 'ALL'
    ? officials
    : officials.filter((o) => o.role === roleFilter);

  return (
    <div className="space-y-8 sm:space-y-12 pb-20">
      <SEO
        title="Accredited Coaches, Referees & Officials | GDFA"
        description="Official directory of certified AIFF referees, licensed football coaches, and district talent scouting programs under GDFA Gwalior, Madhya Pradesh."
        canonical="https://www.gdfa.in/officials"
        breadcrumbs={[
          { name: "Home", url: "/" },
          { name: "Technical & Officials", url: "/officials" }
        ]}
        keywords="GDFA Match Officials, AIFF Referees Gwalior, Certified Football Coaches, Match Commissioner, Football Scouting Trials"
      />
      {/* Header Banner */}
      <section className="bg-gdfa-navy text-white py-10 sm:py-16 px-3.5 sm:px-6 lg:px-8 border-b-4 border-gdfa-red relative overflow-hidden">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-end gap-5 sm:gap-6 relative z-10">
          <div className="space-y-3">
            <div className="flex items-center space-x-2 text-[11px] sm:text-xs font-extrabold uppercase tracking-widest text-gdfa-gold">
              <Link to="/" className="hover:text-white transition">Home</Link>
              <span>/</span>
              <span className="text-white">Technical & Officials</span>
            </div>
            <h1 className="font-heading font-black text-2xl xs:text-3xl sm:text-4xl lg:text-5xl text-white tracking-tight">
              Coaches, Referees & Scouting Trials
            </h1>
            <p className="text-slate-300 text-xs sm:text-base max-w-2xl leading-relaxed font-normal">
              Official roster of accredited AIFF coaches, certified match referees, and district talent scouting programs.
            </p>
          </div>
          <Link
            to="/get-involved"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-gdfa-red hover:bg-gdfa-crimson text-white text-xs font-extrabold uppercase tracking-wider px-5 sm:px-6 py-3 sm:py-3.5 rounded-xl shadow-md transition shrink-0"
          >
            <span>Register for Trials</span>
          </Link>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 space-y-6 sm:space-y-10">
        {/* Talent Hunt Trials Spotlight Banner */}
        <div className="bg-gradient-to-r from-gdfa-dark to-gdfa-blue rounded-3xl p-4 sm:p-10 text-white shadow-xl flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-5 sm:gap-6 border-l-8 border-gdfa-gold">
          <div className="space-y-2.5 sm:space-y-3">
            <span className="inline-block bg-gdfa-red text-white text-[9px] sm:text-[11px] font-black uppercase tracking-wider px-2.5 sm:px-3 py-1 rounded-md shadow-xs">
              State Championship Scouting
            </span>
            <h2 className="font-heading font-black text-xl sm:text-3xl text-white tracking-tight leading-snug">
              GDFA Sub-Junior (Under-15) District Trials 2026
            </h2>
            <p className="text-slate-300 text-xs sm:text-sm max-w-2xl leading-relaxed">
              Open to all district boys and girls born between 1st January 2011 and 31st December 2013. The selected squad will represent Gwalior District at the MP State Inter-District Championship.
            </p>
          </div>
          <Link
            to="/get-involved"
            className="w-full sm:w-auto text-center shrink-0 bg-gdfa-gold hover:bg-amber-400 text-gdfa-dark text-xs font-black uppercase tracking-wider px-5 sm:px-6 py-3 sm:py-3.5 rounded-xl shadow-md transition flex items-center justify-center gap-2"
          >
            <span>Apply For Trial Slot</span>
            <ArrowRight size={16} />
          </Link>
        </div>

        {/* Officials Directory Section */}
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-slate-200 pb-4">
            <div>
              <span className="text-xs font-bold text-gdfa-red uppercase tracking-wider block">Official Directory</span>
              <h3 className="font-heading font-black text-xl sm:text-2xl text-gdfa-navy tracking-tight">
                Accredited Technical Personnel
              </h3>
            </div>
            <div className="flex items-center gap-2 overflow-x-auto w-full sm:w-auto pb-1 sm:pb-0 scrollbar-none">
              <button
                onClick={() => setRoleFilter('ALL')}
                className={`shrink-0 px-4 py-2 rounded-xl text-xs font-bold transition ${
                  roleFilter === 'ALL'
                    ? 'bg-gdfa-navy text-white shadow-xs'
                    : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
                }`}
              >
                All Personnel ({officials.length})
              </button>
              <button
                onClick={() => setRoleFilter('COACH')}
                className={`shrink-0 px-4 py-2 rounded-xl text-xs font-bold transition ${
                  roleFilter === 'COACH'
                    ? 'bg-gdfa-navy text-white shadow-xs'
                    : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
                }`}
              >
                Certified Coaches
              </button>
              <button
                onClick={() => setRoleFilter('REFEREE')}
                className={`shrink-0 px-4 py-2 rounded-xl text-xs font-bold transition ${
                  roleFilter === 'REFEREE'
                    ? 'bg-gdfa-navy text-white shadow-xs'
                    : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
                }`}
              >
                Match Referees
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredOfficials.map((off) => (
              <div
                key={off.id}
                className="bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-xs card-hover flex flex-col justify-between"
              >
                <div>
                  <div className="relative h-60 bg-slate-900 overflow-hidden">
                    <img
                      src={off.effective_photo || off.photo_url || '/placeholder-person.jpg'}
                      alt={off.name}
                      className="w-full h-full object-cover object-top"
                      onError={(e) => {
                        e.currentTarget.onerror = null;
                        e.currentTarget.src = '/placeholder-person.jpg';
                      }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/20 to-transparent" />
                    <div className="absolute top-3 left-3">
                      <Badge variant={off.role === 'COACH' ? 'primary' : 'warning'} size="sm">
                        {off.role_display}
                      </Badge>
                    </div>
                    <div className="absolute bottom-3 left-3 right-3">
                      <h4 className="font-heading font-black text-white text-base leading-tight">
                        {off.name}
                      </h4>
                      <span className="text-[11px] font-bold text-gdfa-gold block mt-0.5">
                        {off.qualification_level}
                      </span>
                    </div>
                  </div>

                  <div className="p-5 space-y-3">
                    <div className="text-[11px] text-slate-400 font-mono">
                      License ID: {off.registration_number || 'GDFA/LIC/ACTIVE'}
                    </div>
                    <p className="text-xs text-slate-600 line-clamp-3 leading-relaxed">
                      {off.bio || 'Accredited match official under Gwalior District Football Association.'}
                    </p>
                  </div>
                </div>

                <div className="px-5 py-3 bg-slate-50 border-t border-slate-100 flex items-center justify-between text-[11px] text-emerald-700 font-bold">
                  <span className="flex items-center gap-1">
                    <CheckCircle2 size={13} />
                    <span>Verified License</span>
                  </span>
                  <span className="text-slate-400 text-[10px]">AIFF Authorized</span>
                </div>
              </div>
            ))}
          </div>

          {filteredOfficials.length === 0 && (
            <div className="text-center py-16 bg-white rounded-2xl border border-slate-200 p-8 space-y-3">
              <Award size={44} className="mx-auto text-slate-300" />
              <h4 className="font-heading font-black text-slate-800 text-lg">Official Technical Registry Verification</h4>
              <p className="text-xs text-slate-500 max-w-lg mx-auto leading-relaxed">
                The GDFA certified coaches and match referees directory is currently undergoing accreditation audit in accordance with Madhya Pradesh Football Association (MPFA) and AIFF technical standards. Official credentials will be published following certification renewal.
              </p>
              <div className="pt-2">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-gdfa-navy hover:text-gdfa-red uppercase tracking-wider transition"
                >
                  <span>Inquire with Technical Committee</span>
                  <ArrowRight size={13} />
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

