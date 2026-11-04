import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { footballService } from '../api/client';
import { Trophy, Calendar, Users, ArrowRight, Shield, Award, CheckCircle, MapPin } from 'lucide-react';
import { Badge } from '../components/common/Badge';
import { LoadingSpinner } from '../components/common/LoadingSpinner';
import { Modal } from '../components/common/Modal';
import { SEO } from '../components/common/SEO';

export const Competitions = () => {
  const [competitions, setCompetitions] = useState([]);
  const [selectedComp, setSelectedComp] = useState(null);
  const [compOverview, setCompOverview] = useState(null);
  const [overviewLoading, setOverviewLoading] = useState(false);
  const [activeTab, setActiveTab] = useState('standings'); // standings | fixtures | clubs
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    footballService.getCompetitions()
      .then((data) => setCompetitions(data?.results || data || []))
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  const openCompetitionModal = async (comp) => {
    setSelectedComp(comp);
    setOverviewLoading(true);
    try {
      const overview = await footballService.getCompetitionOverview(comp.slug);
      setCompOverview(overview);
    } catch (err) {
      console.error('Failed to load overview:', err);
    } finally {
      setOverviewLoading(false);
    }
  };

  const closeModal = () => {
    setSelectedComp(null);
    setCompOverview(null);
  };

  if (loading) return <LoadingSpinner fullPage text="Loading GDFA Competitions..." />;

  const filteredComps = statusFilter === 'ALL'
    ? competitions
    : competitions.filter((c) => c.status === statusFilter);

  return (
    <div className="space-y-8 sm:space-y-12 pb-20">
      <SEO
        title="Football Events & Tournaments | GDFA"
        description="Explore official football tournaments, district leagues, cup championships, and standings organized by Gwalior District Football Association (GDFA)."
        canonical="https://www.gdfa.in/competitions"
        breadcrumbs={[
          { name: "Home", url: "/" },
          { name: "Competitions", url: "/competitions" }
        ]}
        keywords="GDFA Tournaments, Gwalior Football League, Captain Roop Singh Gold Cup, District Football Championship, GDFA Matches"
      />
      {/* Header Banner */}
      <section className="bg-gdfa-navy text-white py-10 sm:py-16 px-3.5 sm:px-6 lg:px-8 border-b-4 border-gdfa-red relative overflow-hidden">
        <div className="max-w-7xl mx-auto space-y-3 relative z-10">
          <div className="flex items-center space-x-2 text-[11px] sm:text-xs font-extrabold uppercase tracking-widest text-gdfa-gold">
            <Link to="/" className="hover:text-white transition">Home</Link>
            <span>/</span>
            <span className="text-white">Competitions</span>
          </div>
          <h1 className="font-heading font-black text-2xl xs:text-3xl sm:text-4xl lg:text-5xl text-white tracking-tight">
            Official Competitions & Leagues
          </h1>
          <p className="text-slate-300 text-xs sm:text-base max-w-3xl leading-relaxed font-normal">
            Sanctioned district leagues, knockout trophy cups, and youth development tournaments conducted across Gwalior District.
          </p>
        </div>
      </section>

      {/* Filter Tabs */}
      <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8">
        <div className="flex items-center gap-1.5 sm:gap-2 border-b border-slate-200 pb-3 sm:pb-4 overflow-x-auto scrollbar-none">
          <button
            onClick={() => setStatusFilter('ALL')}
            className={`shrink-0 px-3 sm:px-4 py-2 sm:py-2.5 rounded-xl text-[11px] sm:text-xs font-bold transition ${
              statusFilter === 'ALL'
                ? 'bg-gdfa-navy text-white shadow-xs'
                : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
            }`}
          >
            All Competitions ({competitions.length})
          </button>
          <button
            onClick={() => setStatusFilter('ONGOING')}
            className={`shrink-0 px-3 sm:px-4 py-2 sm:py-2.5 rounded-xl text-[11px] sm:text-xs font-bold transition ${
              statusFilter === 'ONGOING'
                ? 'bg-gdfa-navy text-white shadow-xs'
                : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
            }`}
          >
            Live & Ongoing
          </button>
          <button
            onClick={() => setStatusFilter('UPCOMING')}
            className={`shrink-0 px-3 sm:px-4 py-2 sm:py-2.5 rounded-xl text-[11px] sm:text-xs font-bold transition ${
              statusFilter === 'UPCOMING'
                ? 'bg-gdfa-navy text-white shadow-xs'
                : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
            }`}
          >
            Upcoming Tournaments
          </button>
          <button
            onClick={() => setStatusFilter('COMPLETED')}
            className={`shrink-0 px-3 sm:px-4 py-2 sm:py-2.5 rounded-xl text-[11px] sm:text-xs font-bold transition ${
              statusFilter === 'COMPLETED'
                ? 'bg-gdfa-navy text-white shadow-xs'
                : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
            }`}
          >
            Concluded Archives
          </button>
        </div>

        {/* Competitions Grid */}
        <div className={`grid gap-6 sm:gap-8 mt-8 ${filteredComps.length === 1 ? 'grid-cols-1 max-w-xl mx-auto' : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'}`}>
          {filteredComps.map((comp) => (
            <div
              key={comp.id}
              className="glass-card-interactive rounded-3xl overflow-hidden flex flex-col justify-between group"
            >
              <div>
                <div className="relative h-52 overflow-hidden bg-slate-900">
                  <img
                    src={comp.banner_url || '/images/gdfa-u15-league-banner.jpg'}
                    alt={comp.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/30 to-transparent" />
                  <div className="absolute top-4 left-4">
                    <Badge
                      variant={comp.status === 'ONGOING' ? 'live' : comp.status === 'COMPLETED' ? 'dark' : 'warning'}
                      size="sm"
                    >
                      {comp.status_display}
                    </Badge>
                  </div>
                  <div className="absolute bottom-4 left-4 right-4">
                    <span className="text-[11px] font-bold text-gdfa-gold uppercase tracking-wider block">
                      Season {comp.season} • {comp.category_display}
                    </span>
                    <h3 className="font-heading font-black text-white text-xl leading-tight mt-0.5 group-hover:text-gdfa-gold transition-colors">
                      {comp.name}
                    </h3>
                  </div>
                </div>

                <div className="p-6 space-y-4">
                  <p className="text-xs text-slate-600 leading-relaxed line-clamp-3">
                    {comp.description}
                  </p>

                  <div className="grid grid-cols-3 gap-2 py-3 border-y border-slate-100 text-center">
                    <div className="bg-slate-50 p-2 rounded-xl border border-slate-100">
                      <span className="block text-xs font-bold text-gdfa-navy">Win</span>
                      <span className="text-[11px] text-slate-500 font-semibold">{comp.points_for_win} Pts</span>
                    </div>
                    <div className="bg-slate-50 p-2 rounded-xl border border-slate-100">
                      <span className="block text-xs font-bold text-gdfa-navy">Draw</span>
                      <span className="text-[11px] text-slate-500 font-semibold">{comp.points_for_draw} Pt</span>
                    </div>
                    <div className="bg-slate-50 p-2 rounded-xl border border-slate-100">
                      <span className="block text-xs font-bold text-gdfa-navy">Loss</span>
                      <span className="text-[11px] text-slate-500 font-semibold">{comp.points_for_loss} Pts</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-6 pt-0">
                <button
                  onClick={() => openCompetitionModal(comp)}
                  className="w-full flex items-center justify-center gap-2 bg-gdfa-navy hover:bg-gdfa-red text-white text-xs font-extrabold uppercase tracking-wider py-3 rounded-xl shadow-xs transition duration-300"
                >
                  <Trophy size={14} className="text-gdfa-gold" />
                  <span>Open Competition Hub</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Competition Hub Modal */}
      {selectedComp && (
        <Modal
          isOpen={!!selectedComp}
          onClose={closeModal}
          title={`${selectedComp.name} (${selectedComp.season})`}
          maxWidth="max-w-4xl"
        >
          {overviewLoading ? (
            <LoadingSpinner text="Retrieving live fixtures and standings..." />
          ) : compOverview ? (
            <div className="space-y-6">
              {/* Tabs */}
              <div className="flex border-b border-slate-200 overflow-x-auto scrollbar-none">
                <button
                  onClick={() => setActiveTab('standings')}
                  className={`shrink-0 py-3 px-4 sm:px-5 text-xs font-bold uppercase tracking-wider border-b-2 transition ${
                    activeTab === 'standings'
                      ? 'border-gdfa-red text-gdfa-red'
                      : 'border-transparent text-slate-500 hover:text-slate-800'
                  }`}
                >
                  Official Standings ({compOverview.standings?.length || 0})
                </button>
                <button
                  onClick={() => setActiveTab('fixtures')}
                  className={`shrink-0 py-3 px-4 sm:px-5 text-xs font-bold uppercase tracking-wider border-b-2 transition ${
                    activeTab === 'fixtures'
                      ? 'border-gdfa-red text-gdfa-red'
                      : 'border-transparent text-slate-500 hover:text-slate-800'
                  }`}
                >
                  Fixtures & Results ({compOverview.matches?.length || 0})
                </button>
                <button
                  onClick={() => setActiveTab('clubs')}
                  className={`shrink-0 py-3 px-4 sm:px-5 text-xs font-bold uppercase tracking-wider border-b-2 transition ${
                    activeTab === 'clubs'
                      ? 'border-gdfa-red text-gdfa-red'
                      : 'border-transparent text-slate-500 hover:text-slate-800'
                  }`}
                >
                  Participating Teams ({compOverview.clubs?.length || 0})
                </button>
              </div>

              {/* Tab 1: Standings */}
              {activeTab === 'standings' && (
                <div className="space-y-2">
                  {/* Mobile Standings Card List */}
                  <div className="block sm:hidden divide-y divide-slate-100 rounded-xl border border-slate-200 overflow-hidden">
                    <div className="bg-slate-900 text-white p-3 flex items-center justify-between text-[11px] font-heading font-black uppercase tracking-wider">
                      <span>Club Ranking</span>
                      <span className="text-gdfa-gold">P / GD / PTS</span>
                    </div>
                    {compOverview.standings?.map((row) => (
                      <div key={row.id} className="p-3 bg-white flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2 min-w-0">
                          <span className={`w-6 h-6 rounded-md text-[11px] font-black flex items-center justify-center shrink-0 ${
                            row.position === 1 ? 'bg-gdfa-gold text-gdfa-navy' : 'bg-slate-100 text-slate-700'
                          }`}>
                            {row.position}
                          </span>
                          <img src={row.club_logo || '/placeholder-club.png'} alt={row.club_name || 'Club'} className="w-6 h-6 rounded-full object-contain shrink-0" />
                          <span className="font-bold text-xs text-slate-900 truncate">{row.club_name}</span>
                        </div>
                        <div className="flex items-center gap-1.5 shrink-0 text-xs">
                          <span className="text-slate-500 bg-slate-100 px-1.5 py-0.5 rounded text-[11px]">P:{row.played}</span>
                          <span className="font-bold text-slate-600 bg-slate-100 px-1.5 py-0.5 rounded text-[11px]">{row.goal_difference}</span>
                          <span className="font-black text-white bg-gdfa-navy px-2 py-0.5 rounded font-mono text-xs">{row.points} PTS</span>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Desktop Full Table */}
                  <div className="hidden sm:block overflow-x-auto rounded-xl border border-slate-200" style={{ WebkitOverflowScrolling: 'touch' }}>
                    <table className="w-full text-left text-xs min-w-[540px]">
                      <thead className="bg-slate-900 text-white font-bold uppercase text-[10px]">
                        <tr>
                          <th className="py-2.5 px-3 text-center">Pos</th>
                          <th className="py-2.5 px-3">Club</th>
                          <th className="py-2.5 px-2 text-center">P</th>
                          <th className="py-2.5 px-2 text-center">W</th>
                          <th className="py-2.5 px-2 text-center">D</th>
                          <th className="py-2.5 px-2 text-center">L</th>
                          <th className="py-2.5 px-2 text-center">GF</th>
                          <th className="py-2.5 px-2 text-center">GA</th>
                          <th className="py-2.5 px-2 text-center">GD</th>
                          <th className="py-2.5 px-3 text-center text-gdfa-gold font-black">Pts</th>
                          <th className="py-2.5 px-3 text-center">Form</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 bg-white">
                      {compOverview.standings?.map((row) => (
                        <tr key={row.id} className="hover:bg-slate-50">
                          <td className="py-2.5 px-3 text-center font-bold">{row.position}</td>
                          <td className="py-2.5 px-3 font-bold text-slate-800 flex items-center gap-2">
                            <img src={row.club_logo || '/placeholder-club.png'} alt={row.club_name || 'Club'} className="w-5 h-5 rounded-full object-contain" />
                            <span>{row.club_name}</span>
                          </td>
                          <td className="py-2.5 px-2 text-center">{row.played}</td>
                          <td className="py-2.5 px-2 text-center">{row.won}</td>
                          <td className="py-2.5 px-2 text-center">{row.drawn}</td>
                          <td className="py-2.5 px-2 text-center">{row.lost}</td>
                          <td className="py-2.5 px-2 text-center text-slate-500">{row.goals_for}</td>
                          <td className="py-2.5 px-2 text-center text-slate-500">{row.goals_against}</td>
                          <td className="py-2.5 px-2 text-center font-semibold">{row.goal_difference}</td>
                          <td className="py-2.5 px-3 text-center font-black bg-slate-50">{row.points}</td>
                          <td className="py-2.5 px-3 text-center">
                            <div className="flex items-center justify-center gap-0.5">
                              {row.form ? row.form.split(',').map((char, i) => (
                                <span key={i} className={`w-4 h-4 rounded-xs text-[9px] font-black flex items-center justify-center text-white ${char === 'W' ? 'bg-emerald-600' : char === 'D' ? 'bg-amber-500' : 'bg-rose-500'}`}>
                                  {char}
                                </span>
                              )) : '-'}
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  </div>
                </div>
              )}

              {/* Tab 2: Fixtures */}
              {activeTab === 'fixtures' && (
                <div className="space-y-3">
                  {compOverview.matches?.map((m) => (
                    <div key={m.id} className="bg-slate-50 p-3.5 sm:p-4 rounded-xl border border-slate-200 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 text-xs">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-bold text-slate-800 text-xs sm:text-sm text-right truncate flex-1">{m.home_team_name}</span>
                        <span className="font-black text-xs sm:text-sm px-3 py-1 bg-white rounded border border-slate-200 text-gdfa-navy shrink-0 shadow-2xs">
                          {m.status === 'UPCOMING' ? 'VS' : `${m.home_score} - ${m.away_score}`}
                        </span>
                        <span className="font-bold text-slate-800 text-xs sm:text-sm truncate flex-1">{m.away_team_name}</span>
                      </div>
                      <div className="flex items-center justify-between sm:justify-end gap-3 text-slate-500 pt-2 sm:pt-0 border-t sm:border-t-0 border-slate-200/60">
                        <span className="flex items-center gap-1 truncate text-[11px]">
                          <MapPin size={11} className="text-gdfa-red shrink-0" />
                          <span className="truncate">{m.venue_name}</span>
                        </span>
                        <span className="shrink-0 text-[11px] font-semibold">{new Date(m.scheduled_at).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}</span>
                        <Badge variant={m.status === 'FINALIZED' ? 'success' : m.status === 'LIVE' ? 'live' : 'default'} size="sm">
                          {m.status_display}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Tab 3: Clubs */}
              {activeTab === 'clubs' && (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2.5 sm:gap-3">
                  {compOverview.clubs?.map((entry) => (
                    <div key={entry.id} className="bg-slate-50 p-3 rounded-xl border border-slate-200 flex items-center space-x-3">
                      <img src={entry.club_logo || '/placeholder-club.png'} alt={entry.club_name || 'Club'} className="w-8 h-8 rounded-full object-contain bg-white p-1" />
                      <div className="truncate">
                        <h4 className="font-bold text-xs text-slate-800 truncate">{entry.club_name}</h4>
                        <span className="text-[10px] text-slate-400 font-semibold">{entry.group_name || 'Division 1'}</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ) : (
            <p className="text-sm text-slate-500">No competition overview available.</p>
          )}
        </Modal>
      )}
    </div>
  );
};

