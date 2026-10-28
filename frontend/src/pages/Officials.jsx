import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { footballService } from '../api/client';
import { Award, Shield, UserCheck, Calendar, ArrowRight, CheckCircle2 } from 'lucide-react';
import { Badge } from '../components/common/Badge';
import { LoadingSpinner } from '../components/common/LoadingSpinner';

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
    <div className="space-y-12 pb-16">
      {/* Header Banner */}
      <section className="bg-gdfa-navy text-white py-16 px-4 sm:px-6 lg:px-8 border-b-4 border-gdfa-gold">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
          <div>
            <span className="text-xs font-bold text-gdfa-gold uppercase tracking-widest block mb-2">
              Technical Staff & Talent Development
            </span>
            <h1 className="font-heading font-black text-3xl sm:text-5xl tracking-tight">
              Coaches, Referees & Trials
            </h1>
            <p className="text-slate-300 text-sm sm:text-base max-w-2xl mt-3">
              Official roster of accredited AIFF coaches, certified match referees, and talent identification trials.
            </p>
          </div>
          <Link
            to="/get-involved"
            className="inline-flex items-center gap-2 bg-gdfa-red hover:bg-gdfa-crimson text-white text-xs font-bold uppercase tracking-wider px-5 py-3 rounded-lg shadow-md transition"
          >
            <span>Register for Trials</span>
          </Link>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Talent Hunt Trials Spotlight Banner */}
        <div className="bg-gradient-to-r from-gdfa-dark to-gdfa-blue rounded-2xl p-8 text-white shadow-xl flex flex-col lg:flex-row items-center justify-between gap-6 border-l-8 border-gdfa-gold">
          <div className="space-y-2">
            <span className="inline-block bg-gdfa-red text-white text-[11px] font-black uppercase tracking-wider px-2.5 py-0.5 rounded shadow-xs">
              State Championship Scouting
            </span>
            <h2 className="font-heading font-black text-2xl sm:text-3xl text-white">
              GDFA Sub-Junior (Under-15) District Trials 2026
            </h2>
            <p className="text-slate-300 text-xs sm:text-sm max-w-2xl">
              Open to all district boys and girls born between 1st January 2011 and 31st December 2013. The selected squad will represent Gwalior District at the MP State Inter-District Championship.
            </p>
          </div>
          <Link
            to="/get-involved"
            className="shrink-0 bg-gdfa-gold hover:bg-amber-400 text-gdfa-dark text-xs font-black uppercase tracking-wider px-6 py-3.5 rounded-lg shadow-md transition flex items-center gap-2"
          >
            <span>Apply For Trial Slot</span>
            <ArrowRight size={16} />
          </Link>
        </div>

        {/* Officials Directory Section */}
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-slate-200 pb-4">
            <h3 className="font-heading font-black text-2xl text-gdfa-navy uppercase tracking-wide">
              Accredited Technical Personnel
            </h3>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setRoleFilter('ALL')}
                className={`px-3.5 py-2 rounded-lg text-xs font-bold transition ${
                  roleFilter === 'ALL'
                    ? 'bg-gdfa-navy text-white shadow-xs'
                    : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
                }`}
              >
                All Personnel ({officials.length})
              </button>
              <button
                onClick={() => setRoleFilter('COACH')}
                className={`px-3.5 py-2 rounded-lg text-xs font-bold transition ${
                  roleFilter === 'COACH'
                    ? 'bg-gdfa-navy text-white shadow-xs'
                    : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
                }`}
              >
                Certified Coaches
              </button>
              <button
                onClick={() => setRoleFilter('REFEREE')}
                className={`px-3.5 py-2 rounded-lg text-xs font-bold transition ${
                  roleFilter === 'REFEREE'
                    ? 'bg-gdfa-navy text-white shadow-xs'
                    : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
                }`}
              >
                Match Referees
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredOfficials.map((off) => (
              <div
                key={off.id}
                className="bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-xs card-hover flex flex-col justify-between"
              >
                <div>
                  <div className="relative h-56 bg-slate-900 overflow-hidden">
                    <img
                      src={off.photo_url || '/placeholder-person.jpg'}
                      alt={off.name}
                      className="w-full h-full object-cover object-top"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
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
                      Reg. No: {off.registration_number || 'GDFA/LIC/ACTIVE'}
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
        </div>
      </div>
    </div>
  );
};

