import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { governanceService } from '../api/client';
import { Users, Award, Shield, Mail, Phone, Calendar, CheckCircle2 } from 'lucide-react';
import { LoadingSpinner } from '../components/common/LoadingSpinner';

export const Governance = () => {
  const [categories, setCategories] = useState([]);
  const [members, setMembers] = useState([]);
  const [selectedCat, setSelectedCat] = useState('ALL');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      governanceService.getCategories(),
      governanceService.getMembers(),
    ])
      .then(([catsRes, membersRes]) => {
        setCategories(catsRes?.results || catsRes || []);
        setMembers(membersRes?.results || membersRes || []);
      })
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <LoadingSpinner fullPage text="Loading Committee Members & Leadership..." />;

  const filteredMembers = selectedCat === 'ALL'
    ? members
    : members.filter((m) => String(m.committee_category) === String(selectedCat));

  return (
    <div className="space-y-12 pb-20">
      {/* Header Banner */}
      <section className="bg-gdfa-navy text-white py-14 sm:py-20 px-4 sm:px-6 lg:px-8 border-b-4 border-gdfa-red relative overflow-hidden">
        <div className="max-w-7xl mx-auto space-y-3 relative z-10">
          <div className="flex items-center space-x-2 text-xs font-extrabold uppercase tracking-widest text-gdfa-gold">
            <Link to="/" className="hover:text-white transition">Home</Link>
            <span>/</span>
            <Link to="/about" className="hover:text-white transition">About</Link>
            <span>/</span>
            <span className="text-white">Governance</span>
          </div>
          <h1 className="font-heading font-black text-3xl sm:text-5xl text-white tracking-tight">
            Governance & Executive Council
          </h1>
          <p className="text-slate-300 text-sm sm:text-base max-w-3xl leading-relaxed font-normal">
            Elected office bearers, executive council, and technical directors stewards of Gwalior football (Mandate 2024–2028).
          </p>
        </div>
      </section>

      {/* Filter Tabs & Member Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex items-center gap-2 border-b border-slate-200 pb-4 overflow-x-auto scrollbar-none">
          <button
            onClick={() => setSelectedCat('ALL')}
            className={`shrink-0 px-4 py-2.5 rounded-sm text-xs font-extrabold uppercase tracking-wider transition ${
              selectedCat === 'ALL'
                ? 'bg-gdfa-navy text-white shadow-xs'
                : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
            }`}
          >
            All Office Bearers ({members.length})
          </button>
          {categories.map((c) => (
            <button
              key={c.id}
              onClick={() => setSelectedCat(c.id)}
              className={`shrink-0 px-4 py-2.5 rounded-sm text-xs font-extrabold uppercase tracking-wider transition ${
                selectedCat === c.id
                  ? 'bg-gdfa-navy text-white shadow-xs'
                  : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
              }`}
            >
              {c.name}
            </button>
          ))}
        </div>

        {/* Member Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {filteredMembers.map((m) => (
            <div
              key={m.id}
              className="bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-xs card-hover flex flex-col justify-between"
            >
              <div>
                <div className="relative h-64 overflow-hidden bg-gradient-to-br from-gdfa-navy via-slate-900 to-gdfa-navy flex items-center justify-center">
                  {m.photo_url ? (
                    <img
                      src={m.photo_url}
                      alt={m.name}
                      className="w-full h-full object-cover object-top transition-transform duration-500 hover:scale-103"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center text-white/40 p-6 text-center">
                      <div className="w-20 h-20 rounded-full border-2 border-white/20 flex items-center justify-center mb-3 bg-white/5 shadow-inner">
                        <Shield size={36} className="text-gdfa-gold/80" />
                      </div>
                      <span className="text-[11px] font-mono tracking-widest text-slate-300 uppercase">GDFA Executive Council</span>
                    </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/20 to-transparent pointer-events-none" />
                  <div className="absolute bottom-4 left-4 right-4">
                    <span className="inline-block bg-gdfa-red text-white text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded-xs shadow-xs mb-1">
                      {m.category_name || 'Executive Member'}
                    </span>
                    <h3 className="font-heading font-black text-white text-lg sm:text-xl leading-tight">
                      {m.name}
                    </h3>
                    <p className="text-xs font-bold text-gdfa-gold mt-0.5">
                      {m.designation}
                    </p>
                  </div>
                </div>

                <div className="p-6 space-y-3">
                  <div className="flex items-center text-xs text-slate-500 font-semibold gap-1.5 pb-2 border-b border-slate-100">
                    <Calendar size={13} className="text-gdfa-red shrink-0" />
                    <span>Elected Mandate: {m.term_start} – {m.term_end}</span>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {m.bio || 'Member of the governing council of Gwalior District Football Association.'}
                  </p>
                </div>
              </div>

              {/* Verified Badge footer */}
              <div className="px-6 py-3.5 bg-slate-50 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500">
                <span className="flex items-center gap-1 font-bold text-emerald-700">
                  <CheckCircle2 size={13} />
                  <span>Verified Credentials</span>
                </span>
                <span className="text-[10px] font-mono text-slate-400">GDFA/GOV/2024</span>
              </div>
            </div>
          ))}
        </div>

        {filteredMembers.length === 0 && (
          <div className="text-center py-16 bg-white rounded-2xl border border-slate-200 space-y-2">
            <Users size={40} className="mx-auto text-slate-300" />
            <h4 className="font-heading font-bold text-slate-700">No members found</h4>
            <p className="text-xs text-slate-400">No members listed under this committee category.</p>
          </div>
        )}
      </div>
    </div>
  );
};
