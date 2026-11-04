import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { footballService } from '../api/client';
import { Shield, MapPin, Calendar, Mail, Phone, ExternalLink, Award, Users } from 'lucide-react';
import { Badge } from '../components/common/Badge';
import { LoadingSpinner } from '../components/common/LoadingSpinner';
import { Modal } from '../components/common/Modal';
import { SEO } from '../components/common/SEO';

export const Clubs = () => {
  const [clubs, setClubs] = useState([]);
  const [selectedClub, setSelectedClub] = useState(null);
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    footballService.getClubs()
      .then((data) => setClubs(data?.results || data || []))
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <LoadingSpinner fullPage text="Loading Affiliated Football Clubs..." />;

  const filteredClubs = clubs.filter((c) => {
    const matchesStatus = statusFilter === 'ALL' || c.affiliation_status === statusFilter;
    const matchesSearch = !search || c.name.toLowerCase().includes(search.toLowerCase()) || (c.location && c.location.toLowerCase().includes(search.toLowerCase()));
    return matchesStatus && matchesSearch;
  });

  return (
    <div className="space-y-8 sm:space-y-12 pb-20">
      <SEO
        title="Affiliated Clubs & Academies | GDFA Gwalior"
        description="Directory of official accredited football clubs and youth academies affiliated with Gwalior District Football Association (GDFA) in Madhya Pradesh."
        canonical="https://www.gdfa.in/clubs"
        breadcrumbs={[
          { name: "Home", url: "/" },
          { name: "Clubs & Academies", url: "/clubs" }
        ]}
        keywords="GDFA Clubs, Gwalior Football Clubs, Accredited Football Academies, Club Affiliation, Youth Football Gwalior"
      />
      {/* Header Banner */}
      <section className="bg-gdfa-navy text-white py-10 sm:py-16 px-3.5 sm:px-6 lg:px-8 border-b-4 border-gdfa-red relative overflow-hidden">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-end gap-5 sm:gap-6 relative z-10">
          <div className="space-y-3">
            <div className="flex items-center space-x-2 text-[11px] sm:text-xs font-extrabold uppercase tracking-widest text-gdfa-gold">
              <Link to="/" className="hover:text-white transition">Home</Link>
              <span>/</span>
              <span className="text-white">Clubs & Academies</span>
            </div>
            <h1 className="font-heading font-black text-2xl xs:text-3xl sm:text-4xl lg:text-5xl text-white tracking-tight">
              Clubs & Academies Directory
            </h1>
            <p className="text-slate-300 text-xs sm:text-base max-w-2xl leading-relaxed font-normal">
              Official roster of accredited football clubs and developmental academies competing under GDFA district jurisdiction.
            </p>
          </div>
          <Link
            to="/get-involved"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-gdfa-red hover:bg-gdfa-crimson active:scale-98 text-white text-xs font-extrabold uppercase tracking-wider px-5 sm:px-6 py-3 sm:py-3.5 rounded-xl shadow-md transition shrink-0"
          >
            <span>Club Affiliation Enquiry</span>
          </Link>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 space-y-6 sm:space-y-8">
        {/* Search & Filter Bar */}
        <div className="bg-white rounded-2xl p-3 sm:p-5 border border-slate-200 shadow-xs flex flex-col md:flex-row justify-between items-stretch md:items-center gap-3 sm:gap-4">
          <div className="flex items-center gap-1.5 sm:gap-2 overflow-x-auto pb-1 md:pb-0 scrollbar-none">
            <button
              onClick={() => setStatusFilter('ALL')}
              className={`shrink-0 px-3 sm:px-4 py-2 sm:py-2.5 rounded-xl text-[11px] sm:text-xs font-bold transition active:scale-95 ${
                statusFilter === 'ALL'
                  ? 'bg-gdfa-navy text-white shadow-xs'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              All Clubs ({clubs.length})
            </button>
            <button
              onClick={() => setStatusFilter('AFFILIATED')}
              className={`shrink-0 px-3 sm:px-4 py-2 sm:py-2.5 rounded-xl text-[11px] sm:text-xs font-bold transition active:scale-95 ${
                statusFilter === 'AFFILIATED'
                  ? 'bg-gdfa-navy text-white shadow-xs'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              Fully Affiliated
            </button>
            <button
              onClick={() => setStatusFilter('PROVISIONAL')}
              className={`shrink-0 px-3 sm:px-4 py-2 sm:py-2.5 rounded-xl text-[11px] sm:text-xs font-bold transition active:scale-95 ${
                statusFilter === 'PROVISIONAL'
                  ? 'bg-gdfa-navy text-white shadow-xs'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              Provisional
            </button>
          </div>

          <div className="w-full md:w-72">
            <input
              type="text"
              placeholder="Search by club name or zone..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 text-xs sm:text-sm rounded-xl px-3 sm:px-4 py-2.5 sm:py-2.5 outline-hidden focus:ring-2 focus:ring-gdfa-accent transition"
            />
          </div>
        </div>

        {/* Clubs Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {filteredClubs.map((club) => (
            <div
              key={club.id}
              className="bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-xs card-hover flex flex-col justify-between"
            >
              <div>
                {/* Header pattern with Logo */}
                <div className="bg-gradient-to-r from-gdfa-dark to-gdfa-blue p-5 sm:p-6 flex items-center justify-between">
                  <div className="w-16 h-16 rounded-full bg-white p-1 border-2 border-gdfa-gold shadow-md flex items-center justify-center shrink-0 overflow-hidden">
                    <img
                      src={club.effective_logo || club.logo_url}
                      alt={club.name}
                      className="w-full h-full object-cover rounded-full"
                    />
                  </div>
                  <Badge variant={club.affiliation_status === 'AFFILIATED' ? 'success' : 'warning'} size="sm">
                    {club.affiliation_status_display}
                  </Badge>
                </div>

                <div className="p-5 sm:p-6 space-y-3">
                  <div>
                    <h3 className="font-heading font-black text-slate-900 text-lg leading-snug">
                      {club.name}
                    </h3>
                    <span className="text-xs font-bold text-gdfa-red block mt-0.5">
                      Code: {club.code} • Established {club.established_year}
                    </span>
                  </div>

                  <div className="space-y-2 text-xs text-slate-600 pt-3 border-t border-slate-100">
                    <div className="flex items-start gap-2">
                      <MapPin size={14} className="text-gdfa-red shrink-0 mt-0.5" />
                      <span className="leading-tight">{club.location}</span>
                    </div>
                    {club.home_venue_name && (
                      <div className="flex items-start gap-2">
                        <Shield size={14} className="text-gdfa-blue shrink-0 mt-0.5" />
                        <span className="leading-tight">Home Ground: {club.home_venue_name}</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              <div className="p-5 sm:p-6 pt-0">
                <button
                  onClick={() => setSelectedClub(club)}
                  className="w-full flex items-center justify-center gap-2 bg-slate-100 hover:bg-gdfa-navy hover:text-white text-slate-800 text-xs font-bold uppercase tracking-wider py-2.5 rounded-xl transition"
                >
                  <span>View Club Profile</span>
                </button>
              </div>
            </div>
          ))}
        </div>

        {filteredClubs.length === 0 && (
          <div className="text-center py-16 bg-white rounded-2xl border border-slate-200 space-y-2">
            <Shield size={40} className="mx-auto text-slate-300" />
            <h4 className="font-heading font-bold text-slate-700">No clubs found</h4>
            <p className="text-xs text-slate-400">Try adjusting your search criteria or filter tags.</p>
          </div>
        )}
      </div>

      {/* Club Profile Modal */}
      {selectedClub && (
        <Modal
          isOpen={!!selectedClub}
          onClose={() => setSelectedClub(null)}
          title={selectedClub.name}
          maxWidth="max-w-xl"
        >
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4 p-4 bg-slate-50 rounded-2xl border border-slate-200 text-center sm:text-left">
              <div className="w-16 h-16 rounded-full bg-white border-2 border-gdfa-gold p-2 flex items-center justify-center shrink-0 shadow-xs">
                <img src={selectedClub.effective_logo || selectedClub.logo_url} alt={selectedClub.name || 'Football Club Crest'} className="max-h-full object-contain" />
              </div>
              <div className="space-y-1">
                <Badge variant={selectedClub.affiliation_status === 'AFFILIATED' ? 'success' : 'warning'} size="sm">
                  {selectedClub.affiliation_status_display}
                </Badge>
                <h3 className="font-heading font-black text-xl text-gdfa-navy leading-tight mt-1">{selectedClub.name}</h3>
                <span className="text-xs text-slate-500 font-semibold block">Club Code: <span className="font-mono text-gdfa-red">{selectedClub.code}</span> • Reg: {selectedClub.registration_no || 'GDFA Official Club'}</span>
              </div>
            </div>

            <div className="space-y-3 text-xs text-slate-700">
              <div>
                <span className="font-bold text-slate-400 uppercase text-[10px] block">Club Biography</span>
                <p className="mt-1 leading-relaxed text-slate-600">{selectedClub.bio || 'Affiliated football club under GDFA district administration, actively participating in official leagues and youth development.'}</p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                <div className="bg-slate-50 p-3 rounded-xl border border-slate-200">
                  <span className="font-bold text-slate-400 uppercase text-[10px] block">Home Ground</span>
                  <span className="font-bold text-slate-800 block mt-1">{selectedClub.home_venue_name || 'Captain Roop Singh Stadium'}</span>
                </div>
                <div className="bg-slate-50 p-3 rounded-xl border border-slate-200">
                  <span className="font-bold text-slate-400 uppercase text-[10px] block">Location Zone</span>
                  <span className="font-bold text-slate-800 block mt-1">{selectedClub.location}</span>
                </div>
              </div>

              {selectedClub.president_name && (
                <div className="bg-slate-50 p-3 rounded-xl border border-slate-200">
                  <span className="font-bold text-slate-400 uppercase text-[10px] block">Club Leadership</span>
                  <span className="font-bold text-slate-800 block mt-1">{selectedClub.president_name}</span>
                </div>
              )}
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
};

