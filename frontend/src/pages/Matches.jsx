import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { footballService } from '../api/client';
import { Calendar, MapPin, Trophy, Filter, Clock, FileText, ChevronRight, ArrowRight, Shield } from 'lucide-react';
import { Badge } from '../components/common/Badge';
import { LoadingSpinner } from '../components/common/LoadingSpinner';
import { SEO } from '../components/common/SEO';

export const Matches = () => {
  const [matches, setMatches] = useState([]);
  const [competitions, setCompetitions] = useState([]);
  const [standings, setStandings] = useState([]);
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [selectedCompId, setSelectedCompId] = useState('');
  const [loading, setLoading] = useState(true);
  const [expandedClubId, setExpandedClubId] = useState(null);

  useEffect(() => {
    Promise.all([
      footballService.getMatches(),
      footballService.getCompetitions(),
      footballService.getStandings(),
    ])
      .then(([matchesRes, compsRes, standingsRes]) => {
        setMatches(matchesRes?.results || matchesRes || []);
        const comps = compsRes?.results || compsRes || [];
        setCompetitions(comps);
        setStandings(standingsRes?.results || standingsRes || []);
        if (comps.length > 0) {
          setSelectedCompId(comps[0].id);
        }
      })
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    if (selectedCompId) {
      footballService.getStandings({ competition: selectedCompId })
        .then((res) => setStandings(res?.results || res || []))
        .catch((err) => console.error(err));
    }
  }, [selectedCompId]);

  if (loading) return <LoadingSpinner fullPage text="Loading Match Centers & Scorecards..." />;

  const filteredMatches = matches.filter((m) => {
    const matchesStatus = statusFilter === 'ALL' || m.status === statusFilter;
    const matchesComp = !selectedCompId || String(m.competition) === String(selectedCompId);
    return matchesStatus && matchesComp;
  });

  const selectedComp = competitions.find(c => String(c.id) === String(selectedCompId));

  return (
    <div className="space-y-8 sm:space-y-12 pb-20">
      <SEO
        title="Fixtures, Results & Standings | GDFA Matches"
        description="Follow official Gwalior football fixtures, live match results, scorecards, and district league standings organized by GDFA in Madhya Pradesh."
        canonical="https://www.gdfa.in/matches"
        breadcrumbs={[
          { name: "Home", url: "/" },
          { name: "Competitions", url: "/competitions" },
          { name: "Matches & Fixtures", url: "/matches" }
        ]}
        keywords="GDFA Match Center, Gwalior Football Schedule, Football Fixtures, GDFA Match Results, District League Standings"
      />
      {/* Editorial Header Banner */}
      <section className="bg-gdfa-navy text-white py-10 sm:py-16 px-3.5 sm:px-6 lg:px-8 border-b-4 border-gdfa-red relative overflow-hidden">
        <div className="max-w-7xl mx-auto space-y-3 relative z-10">
          <div className="flex items-center space-x-2 text-[11px] sm:text-xs font-extrabold uppercase tracking-widest text-gdfa-gold">
            <Link to="/" className="hover:text-white transition">Home</Link>
            <span>/</span>
            <Link to="/competitions" className="hover:text-white transition">Competitions</Link>
            <span>/</span>
            <span className="text-white">Match Center</span>
          </div>
          <h1 className="font-heading font-black text-2xl xs:text-3xl sm:text-4xl lg:text-5xl text-white tracking-tight">
            Fixtures, Results & Standings
          </h1>
          <p className="text-slate-300 text-xs sm:text-base max-w-3xl leading-relaxed font-normal">
            Real-time district schedules, verified referee scorecards, and live league rankings across all GDFA divisions.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 space-y-6 sm:space-y-10">
        {/* Controls & Filter Bar */}
        <div className="bg-white rounded-2xl p-3 sm:p-5 border border-slate-200 shadow-xs flex flex-col md:flex-row justify-between items-stretch md:items-center gap-3 sm:gap-4">
          {/* Status Tabs */}
          <div className="flex items-center gap-1.5 sm:gap-2 overflow-x-auto pb-1 md:pb-0 scrollbar-none">
            <button
              onClick={() => setStatusFilter('ALL')}
              className={`shrink-0 px-3 sm:px-4 py-2 sm:py-2.5 rounded-lg text-[11px] sm:text-xs font-extrabold uppercase tracking-wider transition ${
                statusFilter === 'ALL'
                  ? 'bg-gdfa-navy text-white shadow-xs'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              All Matches
            </button>
            <button
              onClick={() => setStatusFilter('UPCOMING')}
              className={`shrink-0 px-3 sm:px-4 py-2 sm:py-2.5 rounded-lg text-[11px] sm:text-xs font-extrabold uppercase tracking-wider transition ${
                statusFilter === 'UPCOMING'
                  ? 'bg-gdfa-navy text-white shadow-xs'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              Upcoming
            </button>
            <button
              onClick={() => setStatusFilter('LIVE')}
              className={`shrink-0 px-3 sm:px-4 py-2 sm:py-2.5 rounded-lg text-[11px] sm:text-xs font-extrabold uppercase tracking-wider transition ${
                statusFilter === 'LIVE'
                  ? 'bg-gdfa-red text-white shadow-xs'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              Live
            </button>
            <button
              onClick={() => setStatusFilter('FINALIZED')}
              className={`shrink-0 px-3 sm:px-4 py-2 sm:py-2.5 rounded-lg text-[11px] sm:text-xs font-extrabold uppercase tracking-wider transition ${
                statusFilter === 'FINALIZED'
                  ? 'bg-gdfa-navy text-white shadow-xs'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              Results
            </button>
          </div>

          {/* Competition Selector */}
          <div className="flex items-center gap-2 w-full md:w-auto">
            <Filter size={14} className="text-slate-400 shrink-0" />
            <select
              value={selectedCompId}
              onChange={(e) => setSelectedCompId(e.target.value)}
              className="bg-slate-50 border border-slate-200 text-slate-900 text-xs font-bold rounded-xl px-3 py-2 sm:px-3.5 sm:py-2.5 outline-hidden focus:ring-2 focus:ring-gdfa-accent w-full md:w-64"
            >
              {competitions.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name} ({c.season})
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* 1. Fixtures & Results Cards Grid */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <span className="text-xs font-extrabold text-gdfa-red uppercase tracking-wider block">Season Schedule</span>
              <h2 className="font-heading font-black text-xl sm:text-2xl text-gdfa-navy tracking-tight">
                Match Centers & Results
              </h2>
            </div>
            <span className="text-xs font-bold text-slate-500">
              {filteredMatches.length} Matches Found
            </span>
          </div>

          {filteredMatches.length === 0 ? (
            <div className="text-center py-16 bg-white rounded-2xl border border-slate-200 space-y-2">
              <Calendar size={40} className="mx-auto text-slate-300" />
              <h4 className="font-heading font-bold text-slate-700">No matches found</h4>
              <p className="text-xs text-slate-400">No fixtures currently match the selected status filter.</p>
            </div>
          ) : (
            <div className={`grid gap-6 ${filteredMatches.length === 1 ? 'grid-cols-1 max-w-xl mx-auto' : 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'}`}>
              {filteredMatches.map((m) => (
                <div
                  key={m.id}
                  className="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs card-hover flex flex-col justify-between"
                >
                  <div>
                    {/* Header: Competition & Status */}
                    <div className="flex justify-between items-center text-[11px] text-slate-500 pb-3 border-b border-slate-100">
                      <span className="font-extrabold text-gdfa-navy truncate max-w-[180px]">
                        {m.competition_name}
                      </span>
                      <Badge
                        variant={m.status === 'FINALIZED' ? 'success' : m.status === 'LIVE' ? 'live' : 'default'}
                        size="sm"
                      >
                        {m.status_display}
                      </Badge>
                    </div>

                    {/* Team Logos, Names and Scores */}
                    <div className="space-y-3 py-4">
                      {/* Home Team */}
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-3 truncate">
                          <img
                            src={m.home_team_logo || '/placeholder-club.png'}
                            alt={m.home_team_name}
                            className="w-8 h-8 object-contain rounded-full bg-slate-50 border border-slate-200 p-0.5 shrink-0"
                          />
                          <span className="text-sm font-bold text-slate-900 truncate">
                            {m.home_team_name}
                          </span>
                        </div>
                        <span className="text-base font-black text-gdfa-navy font-mono px-3 py-0.5 rounded-md bg-slate-50 border border-slate-200 shrink-0">
                          {m.status === 'UPCOMING' ? '-' : m.home_score}
                        </span>
                      </div>

                      {/* Away Team */}
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-3 truncate">
                          <img
                            src={m.away_team_logo || '/placeholder-club.png'}
                            alt={m.away_team_name}
                            className="w-8 h-8 object-contain rounded-full bg-slate-50 border border-slate-200 p-0.5 shrink-0"
                          />
                          <span className="text-sm font-bold text-slate-900 truncate">
                            {m.away_team_name}
                          </span>
                        </div>
                        <span className="text-base font-black text-gdfa-navy font-mono px-3 py-0.5 rounded-md bg-slate-50 border border-slate-200 shrink-0">
                          {m.status === 'UPCOMING' ? '-' : m.away_score}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Venue & Kickoff Footer */}
                  <div className="pt-3.5 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                    <span className="flex items-center gap-1.5 truncate text-slate-600">
                      <MapPin size={13} className="text-gdfa-red shrink-0" />
                      <span className="truncate">{m.venue_name || 'Roop Singh Stadium'}</span>
                    </span>
                    <span className="font-bold text-slate-900 shrink-0">
                      {new Date(m.scheduled_at).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* 2. Official Standings Table */}
        <div className="space-y-4 pt-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Trophy size={20} className="text-gdfa-gold" />
              <div>
                <span className="text-xs font-extrabold text-gdfa-red uppercase tracking-wider block">Official Rankings</span>
                <h2 className="font-heading font-black text-xl sm:text-2xl text-gdfa-navy tracking-tight">
                  {selectedComp ? `${selectedComp.name} (${selectedComp.season}) Standings` : 'Official League Standings'}
                </h2>
              </div>
            </div>
            <span className="text-[11px] text-emerald-700 font-bold bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
              Computed from Finalized Matches
            </span>
          </div>

          <div className="bg-white rounded-3xl shadow-xs border border-slate-200 overflow-hidden">
            {/* 1. Mobile-Native Standings List (Visible strictly on mobile screens < 640px) */}
            <div className="block sm:hidden divide-y divide-slate-100">
              <div className="bg-slate-900 text-white p-3.5 flex items-center justify-between text-xs font-heading font-black uppercase tracking-wider">
                <span>Club Ranking</span>
                <span className="text-gdfa-gold">P / GD / PTS</span>
              </div>

              {standings.map((row) => {
                const isExpanded = expandedClubId === row.id;
                return (
                  <div key={row.id} className="p-3.5 bg-white transition hover:bg-slate-50">
                    <div 
                      onClick={() => setExpandedClubId(isExpanded ? null : row.id)}
                      className="flex items-center justify-between gap-3 cursor-pointer select-none"
                    >
                      {/* Left: Position & Club */}
                      <div className="flex items-center gap-2.5 min-w-0">
                        <span className={`w-7 h-7 rounded-lg text-xs font-black flex items-center justify-center shrink-0 ${
                          row.position === 1 
                            ? 'bg-gdfa-gold text-gdfa-navy font-black shadow-xs' 
                            : row.position <= 3
                            ? 'bg-slate-100 text-gdfa-navy font-bold'
                            : 'bg-slate-50 text-slate-500'
                        }`}>
                          {row.position}
                        </span>

                        <img
                          src={row.club_logo || '/placeholder-club.png'}
                          alt={row.club_name}
                          className="w-8 h-8 object-contain rounded-full bg-slate-50 border border-slate-200 p-0.5 shrink-0"
                        />

                        <div className="min-w-0 truncate">
                          <span className="font-heading font-black text-xs text-slate-900 block truncate">
                            {row.club_name}
                          </span>
                          <span className="text-[10px] text-slate-400 font-semibold block uppercase">
                            {row.club_short || 'FC'} • Tap for breakdown
                          </span>
                        </div>
                      </div>

                      {/* Right: Summary Metrics Pills */}
                      <div className="flex items-center gap-1.5 shrink-0">
                        <span className="text-[11px] font-bold text-slate-500 px-2 py-1 rounded-md bg-slate-100">
                          P:{row.played}
                        </span>
                        <span className="text-[11px] font-bold text-slate-600 px-2 py-1 rounded-md bg-slate-100">
                          {row.goal_difference > 0 ? `+${row.goal_difference}` : row.goal_difference}
                        </span>
                        <span className="text-xs font-black text-white px-2.5 py-1 rounded-md bg-gdfa-navy font-mono shadow-2xs">
                          {row.points} <span className="text-[9px] text-gdfa-gold font-bold">PTS</span>
                        </span>
                      </div>
                    </div>

                    {/* Expandable Match Breakdown Drawer */}
                    {isExpanded && (
                      <div className="mt-3 pt-3 border-t border-slate-100 bg-slate-50/80 rounded-xl p-3 space-y-2.5 animate-in fade-in duration-150">
                        <div className="grid grid-cols-4 gap-2 text-center text-xs">
                          <div className="bg-white p-2 rounded-lg border border-slate-200">
                            <span className="block text-[10px] text-slate-400 font-bold uppercase">Won</span>
                            <span className="font-black text-emerald-700">{row.won}</span>
                          </div>
                          <div className="bg-white p-2 rounded-lg border border-slate-200">
                            <span className="block text-[10px] text-slate-400 font-bold uppercase">Drawn</span>
                            <span className="font-black text-amber-600">{row.drawn}</span>
                          </div>
                          <div className="bg-white p-2 rounded-lg border border-slate-200">
                            <span className="block text-[10px] text-slate-400 font-bold uppercase">Lost</span>
                            <span className="font-black text-rose-600">{row.lost}</span>
                          </div>
                          <div className="bg-white p-2 rounded-lg border border-slate-200">
                            <span className="block text-[10px] text-slate-400 font-bold uppercase">Goals</span>
                            <span className="font-bold text-slate-700">{row.goals_for}:{row.goals_against}</span>
                          </div>
                        </div>

                        {/* Form Last 5 */}
                        <div className="flex items-center justify-between pt-1 text-[11px]">
                          <span className="font-bold text-slate-500 uppercase tracking-wide">Recent Form:</span>
                          <div className="flex items-center gap-1">
                            {row.form ? (
                              row.form.split(',').map((char, i) => (
                                <span
                                  key={i}
                                  className={`w-5 h-5 rounded-xs text-[10px] font-black flex items-center justify-center text-white ${
                                    char === 'W'
                                      ? 'bg-emerald-600'
                                      : char === 'D'
                                      ? 'bg-amber-500'
                                      : 'bg-rose-500'
                                  }`}
                                >
                                  {char}
                                </span>
                              ))
                            ) : (
                              <span className="text-slate-400">-</span>
                            )}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* 2. Desktop Full Table (Visible on sm: 640px and up) */}
            <div className="hidden sm:block table-scrollable">
              <table className="w-full text-left text-xs sm:text-sm min-w-[620px] sm:min-w-full">
                <thead className="bg-slate-900 text-white font-heading font-bold uppercase text-[10px] tracking-wider">
                  <tr>
                    <th className="py-3 px-3 text-center w-10">Pos</th>
                    <th className="py-3 px-4">Club</th>
                    <th className="py-3 px-2 text-center">P</th>
                    <th className="py-3 px-2 text-center">W</th>
                    <th className="py-3 px-2 text-center">D</th>
                    <th className="py-3 px-2 text-center">L</th>
                    <th className="py-3 px-2 text-center">GF</th>
                    <th className="py-3 px-2 text-center">GA</th>
                    <th className="py-3 px-2 text-center">GD</th>
                    <th className="py-3 px-4 text-center font-black text-gdfa-gold bg-slate-800">Pts</th>
                    <th className="py-3 px-4 text-center">Form (Last 5)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {standings.map((row) => (
                    <tr key={row.id} className="hover:bg-blue-50/50 transition">
                      <td className="py-3 px-3 text-center font-bold text-slate-800">{row.position}</td>
                      <td className="py-3 px-4">
                        <div className="flex items-center space-x-2.5">
                          <img
                            src={row.club_logo || '/placeholder-club.png'}
                            alt={row.club_name}
                            className="w-6 h-6 object-contain rounded-full bg-slate-50 border border-slate-200 p-0.5 shrink-0"
                          />
                          <div>
                            <span className="font-bold text-slate-900 block">{row.club_name}</span>
                            <span className="text-[10px] text-slate-400 font-semibold">{row.club_short}</span>
                          </div>
                        </div>
                      </td>
                      <td className="py-3 px-2 text-center text-slate-600 font-semibold">{row.played}</td>
                      <td className="py-3 px-2 text-center text-slate-600 font-semibold">{row.won}</td>
                      <td className="py-3 px-2 text-center text-slate-600 font-semibold">{row.drawn}</td>
                      <td className="py-3 px-2 text-center text-slate-600 font-semibold">{row.lost}</td>
                      <td className="py-3 px-2 text-center text-slate-500">{row.goals_for}</td>
                      <td className="py-3 px-2 text-center text-slate-500">{row.goals_against}</td>
                      <td className="py-3 px-2 text-center font-bold text-slate-700">
                        {row.goal_difference > 0 ? `+${row.goal_difference}` : row.goal_difference}
                      </td>
                      <td className="py-3 px-4 text-center font-black text-gdfa-navy text-sm bg-slate-50 font-mono">
                        {row.points}
                      </td>
                      <td className="py-3 px-4 text-center">
                        <div className="flex items-center justify-center space-x-1">
                          {row.form ? (
                            row.form.split(',').map((char, i) => (
                              <span
                                key={i}
                                className={`w-4 h-4 rounded-xs text-[9px] font-black flex items-center justify-center text-white ${
                                  char === 'W'
                                    ? 'bg-emerald-600'
                                    : char === 'D'
                                    ? 'bg-amber-500'
                                    : 'bg-rose-500'
                                }`}
                              >
                                {char}
                              </span>
                            ))
                          ) : (
                            <span className="text-slate-400 text-xs">-</span>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
