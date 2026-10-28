import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { footballService } from '../api/client';
import { Shield, MapPin, Calendar, Mail, Phone, ExternalLink, Award, Users } from 'lucide-react';
import { Badge } from '../components/common/Badge';
import { LoadingSpinner } from '../components/common/LoadingSpinner';
import { Modal } from '../components/common/Modal';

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
    <div className="space-y-12 pb-16">
      {/* Header Banner */}
      <section className="bg-gdfa-navy text-white py-16 px-4 sm:px-6 lg:px-8 border-b-4 border-gdfa-gold">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
          <div>
            <span className="text-xs font-bold text-gdfa-gold uppercase tracking-widest block mb-2">
              District Football Fraternity
            </span>
            <h1 className="font-heading font-black text-3xl sm:text-5xl tracking-tight">
              Clubs & Academies
            </h1>
            <p className="text-slate-300 text-sm sm:text-base max-w-2xl mt-3">
              Registered and affiliated football clubs competing under the jurisdiction of Gwalior District Football Association.
            </p>
          </div>
          <Link
            to="/get-involved"
            className="inline-flex items-center gap-2 bg-gdfa-red hover:bg-gdfa-crimson text-white text-xs font-bold uppercase tracking-wider px-5 py-3 rounded-lg shadow-md transition"
          >
            <span>Club Affiliation Enquiry</span>
          </Link>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Search & Filter Bar */}
        <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
            <button
              onClick={() => setStatusFilter('ALL')}
              className={`px-3.5 py-2 rounded-lg text-xs font-bold transition ${
                statusFilter === 'ALL'
                  ? 'bg-gdfa-navy text-white shadow-xs'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              All Clubs ({clubs.length})
            </button>
            <button
              onClick={() => setStatusFilter('AFFILIATED')}
              className={`px-3.5 py-2 rounded-lg text-xs font-bold transition ${
                statusFilter === 'AFFILIATED'
                  ? 'bg-gdfa-navy text-white shadow-xs'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              Fully Affiliated
            </button>
            <button
              onClick={() => setStatusFilter('PROVISIONAL')}
              className={`px-3.5 py-2 rounded-lg text-xs font-bold transition ${
                statusFilter === 'PROVISIONAL'
                  ? 'bg-gdfa-navy text-white shadow-xs'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              Provisional
            </button>
          </div>

          <input
            type="text"
            placeholder="Search by club name or zone..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full sm:w-72 bg-slate-50 border border-slate-200 text-xs rounded-lg px-3.5 py-2.5 outline-hidden focus:ring-2 focus:ring-gdfa-accent"
          />
        </div>

        {/* Clubs Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredClubs.map((club) => (
            <div
              key={club.id}
              className="bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-xs card-hover flex flex-col justify-between"
            >
              <div>
                {/* Header pattern with Logo */}
                <div className="bg-gradient-to-r from-gdfa-dark to-gdfa-blue p-6 flex items-center justify-between">
                  <div className="w-16 h-16 rounded-full bg-white p-2 border-2 border-gdfa-gold shadow-md flex items-center justify-center">
                    <img
                      src={club.effective_logo || club.logo_url}
                      alt={club.name}
                      className="max-h-full object-contain"
                    />
                  </div>
                  <Badge variant={club.affiliation_status === 'AFFILIATED' ? 'success' : 'warning'} size="sm">
                    {club.affiliation_status_display}
                  </Badge>
                </div>

                <div className="p-6 space-y-3">
                  <div>
                    <h3 className="font-heading font-black text-slate-900 text-lg leading-tight">
                      {club.name}
                    </h3>
                    <span className="text-xs font-semibold text-gdfa-red block mt-0.5">
                      Code: {club.code} • Established {club.established_year}
                    </span>
                  </div>

                  <div className="space-y-1.5 text-xs text-slate-600 pt-2 border-t border-slate-100">
                    <div className="flex items-center gap-2">
                      <MapPin size={13} className="text-gdfa-red shrink-0" />
                      <span>{club.location}</span>
                    </div>
                    {club.home_venue_name && (
                      <div className="flex items-center gap-2">
                        <Shield size={13} className="text-gdfa-blue shrink-0" />
                        <span>Home Ground: {club.home_venue_name}</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              <div className="p-6 pt-0">
                <button
                  onClick={() => setSelectedClub(club)}
                  className="w-full flex items-center justify-center gap-2 bg-slate-100 hover:bg-gdfa-navy hover:text-white text-slate-800 text-xs font-bold uppercase tracking-wider py-2.5 rounded-lg transition"
                >
                  <span>View Club Profile</span>
                </button>
              </div>
            </div>
          ))}
        </div>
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
            <div className="flex items-center space-x-4 pb-4 border-b border-slate-100">
              <div className="w-16 h-16 rounded-full bg-slate-50 border p-2 flex items-center justify-center">
                <img src={selectedClub.effective_logo || selectedClub.logo_url} alt="" className="max-h-full object-contain" />
              </div>
              <div>
                <h3 className="font-heading font-black text-xl text-gdfa-navy">{selectedClub.name}</h3>
                <span className="text-xs text-slate-500 font-semibold">Registered: {selectedClub.registration_no || 'GDFA Official Club'}</span>
              </div>
            </div>

            <div className="space-y-3 text-xs text-slate-700">
              <div>
                <span className="font-bold text-slate-400 uppercase text-[10px] block">Club Biography</span>
                <p className="mt-1 leading-relaxed">{selectedClub.bio || 'Affiliated football club under GDFA district administration.'}</p>
              </div>
              <div className="grid grid-cols-2 gap-4 pt-2">
                <div>
                  <span className="font-bold text-slate-400 uppercase text-[10px] block">Affiliation Status</span>
                  <Badge variant="success" size="sm" className="mt-1">{selectedClub.affiliation_status_display}</Badge>
                </div>
                <div>
                  <span className="font-bold text-slate-400 uppercase text-[10px] block">Home Ground</span>
                  <span className="font-semibold text-slate-800 block mt-1">{selectedClub.home_venue_name || 'Captain Roop Singh Stadium'}</span>
                </div>
              </div>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
};

