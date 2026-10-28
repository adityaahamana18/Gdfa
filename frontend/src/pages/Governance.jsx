import React, { useState, useEffect } from 'react';
import { governanceService } from '../api/client';
import { Users, Award, Shield, Mail, Phone, Calendar } from 'lucide-react';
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

  if (loading) return <LoadingSpinner fullPage text="Loading Committee Members..." />;

  const filteredMembers = selectedCat === 'ALL'
    ? members
    : members.filter((m) => String(m.committee_category) === String(selectedCat));

  return (
    <div className="space-y-12 pb-16">
      {/* Header Banner */}
      <section className="bg-gdfa-navy text-white py-16 px-4 sm:px-6 lg:px-8 border-b-4 border-gdfa-gold">
        <div className="max-w-7xl mx-auto">
          <span className="text-xs font-bold text-gdfa-gold uppercase tracking-widest block mb-2">
            Governance & Leadership
          </span>
          <h1 className="font-heading font-black text-3xl sm:text-5xl tracking-tight">
            GDFA Committee & Office Bearers
          </h1>
          <p className="text-slate-300 text-sm sm:text-base max-w-3xl mt-3">
            Elected executive council, technical directors, and advisory board stewards of Gwalior football (Mandate 2024–2028).
          </p>
        </div>
      </section>

      {/* Filter Tabs */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center gap-2 border-b border-slate-200 pb-4">
          <button
            onClick={() => setSelectedCat('ALL')}
            className={`px-4 py-2 rounded-lg text-xs font-bold transition ${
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
              className={`px-4 py-2 rounded-lg text-xs font-bold transition ${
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
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-8">
          {filteredMembers.map((m) => (
            <div
              key={m.id}
              className="bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-xs card-hover flex flex-col justify-between"
            >
              <div>
                <div className="relative h-64 overflow-hidden bg-slate-900">
                  <img
                    src={m.effective_photo || m.photo_url || '/placeholder-person.jpg'}
                    alt={m.name}
                    className="w-full h-full object-cover object-top"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4">
                    <span className="inline-block bg-gdfa-gold text-gdfa-dark text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded shadow-xs mb-1">
                      {m.category_name || 'Executive Member'}
                    </span>
                    <h3 className="font-heading font-black text-white text-lg leading-tight">
                      {m.name}
                    </h3>
                    <p className="text-xs font-semibold text-slate-200 mt-0.5">
                      {m.designation}
                    </p>
                  </div>
                </div>

                <div className="p-6 space-y-3">
                  <div className="flex items-center text-xs text-slate-500 font-semibold gap-1.5 pb-2 border-b border-slate-100">
                    <Calendar size={13} className="text-gdfa-red" />
                    <span>Term: {m.term_start} – {m.term_end}</span>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {m.bio || 'Member of the governing committee of Gwalior District Football Association.'}
                  </p>
                </div>
              </div>

              {/* Verified Badge footer */}
              <div className="px-6 py-3 bg-slate-50 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500">
                <span className="flex items-center gap-1 font-semibold text-emerald-700">
                  <Shield size={12} />
                  <span>Accredited Member</span>
                </span>
                <span className="text-[10px] font-mono">GDFA/GOV/2024</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

