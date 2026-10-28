import React, { useState, useEffect } from 'react';
import { footballService } from '../api/client';
import { Calendar, MapPin, Trophy, Filter, Clock, FileText, ChevronRight } from 'lucide-react';
import { Badge } from '../components/common/Badge';
import { LoadingSpinner } from '../components/common/LoadingSpinner';

export const Matches = () => {
  const [matches, setMatches] = useState([]);
  const [competitions, setCompetitions] = useState([]);
  const [standings, setStandings] = useState([]);
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [selectedCompId, setSelectedCompId] = useState('');
  const [loading, setLoading] = useState(true);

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

  if (loading) return <LoadingSpinner fullPage text="Loading GDFA Match Records..." />;

  const filteredMatches = matches.filter((m) => {
    const matchesStatus = statusFilter === 'ALL' || m.status === statusFilter;
    const matchesComp = !selectedCompId || String(m.competition) === String(selectedCompId);
    return matchesStatus && matchesComp;
  });

  return (
    <div className="space-y-12 pb-16">
      {/* Header Banner */}
      <section className="bg-gdfa-navy text-white py-16 px-4 sm:px-6 lg:px-8 border-b-4 border-gdfa-gold">
        <div className="max-w-7xl mx-auto">
          <span className="text-xs font-bold text-gdfa-gold uppercase tracking-widest block mb-2">
            Match Center
          </span>
          <h1 className="font-heading font-black text-3xl sm:text-5xl tracking-tight">
            Fixtures, Results & Standings
          </h1>
          <p className="text-slate-300 text-sm sm:text-base max-w-3xl mt-3">
            Real-time district schedules, verified scorecards, and live league rankings across all GDFA divisions.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Controls Bar */}
        <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          {/* Status Tabs */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => setStatusFilter('ALL')}
              className={`px-3.5 py-2 rounded-lg text-xs font-bold transition ${
                statusFilter === 'ALL'
                  ? 'bg-gdfa-navy text-white shadow-xs'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              All Matches
            </button>
            <button
              onClick={() => setStatusFilter('UPCOMING')}
              className={`px-3.5 py-2 rounded-lg text-xs font-bold transition ${
                statusFilter === 'UPCOMING'
                  ? 'bg-gdfa-navy text-white shadow-xs'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              Upcoming Fixtures
            </button>
            <button
              onClick={() => setStatusFilter('LIVE')}
              className={`px-3.5 py-2 rounded-lg text-xs font-bold transition ${
                statusFilter === 'LIVE'
                  ? 'bg-gdfa-red text-white shadow-xs'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              Live Matches
            </button>
            <button
              onClick={() => setStatusFilter('FINALIZED')}
              className={`px-3.5 py-2 rounded-lg text-xs font-bold transition ${
                statusFilter === 'FINALIZED'
                  ? 'bg-gdfa-navy text-white shadow-xs'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              Completed Results
            </button>
          </div>

          {/* Competition Selector */}
          <div className="flex items-center gap-2 w-full md:w-auto">
            <Filter size={15} className="text-slate-400 shrink-0" />
            <select
              value={selectedCompId}
              onChange={(e) => setSelectedCompId(e.target.value)}
              className="bg-slate-50 border border-slate-200 text-slate-800 text-xs font-bold rounded-lg px-3 py-2 outline-hidden focus:ring-2 focus:ring-gdfa-accent w-full md:w-64"
            >
              {competitions.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name} ({c.season})
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* 1. Fixtures & Results Grid */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-heading font-black text-xl text-gdfa-navy uppercase tracking-wide">
              Match Schedule & Results
            </h2>
            <span className="text-xs font-semibold text-slate-500">
              Showing {filteredMatches.length} Matches
            </span>
          </div>

          {filteredMatches.length === 0 ? (
            <div className="bg-white rounded-2xl p-8 text-center border border-slate-200 text-slate-500 text-sm">
              No matches found for the selected filter.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredMatches.map((m) => (
                <div
                  key={m.id}
                  className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs card-hover flex flex-col justify-between"
                >
                  <div className="flex items-center justify-between text-xs text-slate-500 pb-3 border-b border-slate-100">
                    <span className="font-bold text-gdfa-blue">{m.round_name || 'Regular Season'}</span>
                    <Badge
                      variant={m.status === 'FINALIZED' ? 'success' : m.status === 'LIVE' ? 'live' : 'default'}
                      size="sm"
                    >
                      {m.status_display}
                    </Badge>
                  </div>

                  {/* Team vs Team Layout */}
                  <div className="py-5 space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3 truncate">
                        <img
                          src={m.home_team_logo || '/placeholder-club.png'}
                          alt={m.home_team_name}
                          className="w-9 h-9 object-contain rounded-full bg-slate-50 border border-slate-200 p-1"
                        />
                        <span className="font-heading font-bold text-base text-slate-900 truncate">
                          {m.home_team_name}
                        </span>
                      </div>
                      <span className="text-xl font-black text-gdfa-navy px-3 py-1 bg-slate-100 rounded-lg border border-slate-200">
                        {m.status === 'UPCOMING' ? '-' : m.home_score}
                      </span>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3 truncate">
                        <img
                          src={m.away_team_logo || '/placeholder-club.png'}
                          alt={m.away_team_name}
                          className="w-9 h-9 object-contain rounded-full bg-slate-50 border border-slate-200 p-1"
                        />
                        <span className="font-heading font-bold text-base text-slate-900 truncate">
                          {m.away_team_name}
                        </span>
                      </div>
                      <span className="text-xl font-black text-gdfa-navy px-3 py-1 bg-slate-100 rounded-lg border border-slate-200">
                        {m.status === 'UPCOMING' ? '-' : m.away_score}
                      </span>
                    </div>
                  </div>

                  {/* Match Details & Report Snippet */}
                  <div className="pt-3 border-t border-slate-100 text-xs text-slate-500 space-y-2">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="flex items-center gap-1">
                        <MapPin size={13} className="text-gdfa-red shrink-0" />
                        {m.venue_name || 'Captain Roop Singh Stadium'}
                      </span>
                      <span className="flex items-center gap-1 font-semibold text-slate-700">
                        <Clock size={13} />
                        {new Date(m.scheduled_at).toLocaleString('en-IN', {
                          day: 'numeric',
                          month: 'short',
                          year: 'numeric',
                          hour: '2-digit',
                          minute: '2-digit',
                        })}
                      </span>
                    </div>

                    {m.match_report && (
                      <p className="text-[11px] text-slate-600 italic bg-slate-50 p-2.5 rounded-lg border border-slate-100">
                        "{m.match_report}"
                      </p>
                    )}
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
              <h2 className="font-heading font-black text-xl text-gdfa-navy uppercase tracking-wide">
                Official Standings Table
              </h2>
            </div>
            <span className="text-xs text-emerald-700 font-bold bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">
              Finalized & Verified
            </span>
          </div>

          <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs sm:text-sm">
                <thead className="bg-slate-900 text-white font-heading font-bold uppercase text-[11px] tracking-wider">
                  <tr>
                    <th className="py-3 px-4 text-center w-12">Pos</th>
                    <th className="py-3 px-4">Club</th>
                    <th className="py-3 px-3 text-center">P</th>
                    <th className="py-3 px-3 text-center">W</th>
                    <th className="py-3 px-3 text-center">D</th>
                    <th className="py-3 px-3 text-center">L</th>
                    <th className="py-3 px-3 text-center hidden sm:table-cell">GF</th>
                    <th className="py-3 px-3 text-center hidden sm:table-cell">GA</th>
                    <th className="py-3 px-3 text-center">GD</th>
                    <th className="py-3 px-4 text-center font-black text-gdfa-gold bg-slate-800">Pts</th>
                    <th className="py-3 px-4 text-center hidden md:table-cell">Form (Last 5)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {standings.map((row) => (
                    <tr key={row.id} className="hover:bg-blue-50/40 transition">
                      <td className="py-3.5 px-4 text-center font-bold text-slate-800">{row.position}</td>
                      <td className="py-3.5 px-4">
                        <div className="flex items-center space-x-3">
                          <img
                            src={row.club_logo || '/placeholder-club.png'}
                            alt={row.club_name}
                            className="w-7 h-7 object-contain rounded-full bg-slate-50 border border-slate-200 p-0.5"
                          />
                          <div>
                            <span className="font-bold text-slate-900 block">{row.club_name}</span>
                            <span className="text-[10px] text-slate-400 font-semibold">{row.club_short}</span>
                          </div>
                        </div>
                      </td>
                      <td className="py-3.5 px-3 text-center text-slate-600 font-semibold">{row.played}</td>
                      <td className="py-3.5 px-3 text-center text-slate-600 font-semibold">{row.won}</td>
                      <td className="py-3.5 px-3 text-center text-slate-600 font-semibold">{row.drawn}</td>
                      <td className="py-3.5 px-3 text-center text-slate-600 font-semibold">{row.lost}</td>
                      <td className="py-3.5 px-3 text-center text-slate-500 hidden sm:table-cell">{row.goals_for}</td>
                      <td className="py-3.5 px-3 text-center text-slate-500 hidden sm:table-cell">{row.goals_against}</td>
                      <td className="py-3.5 px-3 text-center font-bold text-slate-700">
                        {row.goal_difference > 0 ? `+${row.goal_difference}` : row.goal_difference}
                      </td>
                      <td className="py-3.5 px-4 text-center font-black text-gdfa-navy text-sm bg-slate-50">
                        {row.points}
                      </td>
                      <td className="py-3.5 px-4 text-center hidden md:table-cell">
                        <div className="flex items-center justify-center space-x-1">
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

