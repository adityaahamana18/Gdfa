import React, { useState, useEffect } from 'react';
import { footballService } from '../api/client';
import { 
  Trophy, Calendar, Plus, Edit2, Trash2, RefreshCw, CheckCircle2, 
  MapPin, Clock, Shield, Award 
} from 'lucide-react';
import { LoadingSpinner } from '../components/common/LoadingSpinner';
import { Modal } from '../components/common/Modal';
import { Badge } from '../components/common/Badge';

export const CompetitionManager = () => {
  const [competitions, setCompetitions] = useState([]);
  const [selectedComp, setSelectedComp] = useState(null);
  const [matches, setMatches] = useState([]);
  const [standings, setStandings] = useState([]);
  const [clubs, setClubs] = useState([]);
  const [venues, setVenues] = useState([]);
  const [loading, setLoading] = useState(true);
  const [recalculating, setRecalculating] = useState(false);
  const [notice, setNotice] = useState('');

  // Modals
  const [scoreModalOpen, setScoreModalOpen] = useState(false);
  const [selectedMatch, setSelectedMatch] = useState(null);
  const [scoreForm, setScoreForm] = useState({ home_score: 0, away_score: 0, finalize: true, match_report: '' });

  const [matchModalOpen, setMatchModalOpen] = useState(false);
  const [matchForm, setMatchForm] = useState({
    competition: '',
    round_name: 'Matchday 1',
    home_team: '',
    away_team: '',
    venue: '',
    scheduled_at: '',
    status: 'UPCOMING',
  });

  const [compModalOpen, setCompModalOpen] = useState(false);
  const [compForm, setCompForm] = useState({
    name: '',
    season: '2025-26',
    category: 'SENIOR_MEN',
    status: 'ONGOING',
    points_for_win: 3,
    points_for_draw: 1,
    points_for_loss: 0,
    description: '',
  });

  const loadAll = async () => {
    try {
      const [compsRes, clubsRes, venuesRes] = await Promise.all([
        footballService.getCompetitions(),
        footballService.getClubs(),
        footballService.getVenues(),
      ]);
      const comps = compsRes?.results || compsRes || [];
      setCompetitions(comps);
      setClubs(clubsRes?.results || clubsRes || []);
      setVenues(venuesRes?.results || venuesRes || []);

      if (comps.length > 0 && !selectedComp) {
        selectCompetition(comps[0]);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const selectCompetition = async (comp) => {
    setSelectedComp(comp);
    try {
      const [matchesRes, standingsRes] = await Promise.all([
        footballService.getMatches({ competition: comp.id }),
        footballService.getStandings({ competition: comp.id }),
      ]);
      setMatches(matchesRes?.results || matchesRes || []);
      setStandings(standingsRes?.results || standingsRes || []);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    loadAll();
  }, []);

  const handleRecalculate = async () => {
    if (!selectedComp) return;
    setRecalculating(true);
    setNotice('');
    try {
      const res = await footballService.recalculateStandings(selectedComp.slug);
      setStandings(res.standings || []);
      setNotice('Official standings recalculated and locked in database!');
      setTimeout(() => setNotice(''), 4000);
    } catch (err) {
      alert(err.message || 'Failed to recalculate standings.');
    } finally {
      setRecalculating(false);
    }
  };

  const handleOpenScore = (match) => {
    setSelectedMatch(match);
    setScoreForm({
      home_score: match.home_score,
      away_score: match.away_score,
      finalize: match.status === 'FINALIZED',
      match_report: match.match_report || '',
    });
    setScoreModalOpen(true);
  };

  const handleSaveScore = async (e) => {
    e.preventDefault();
    try {
      await footballService.recordScore(selectedMatch.id, scoreForm);
      setScoreModalOpen(false);
      selectCompetition(selectedComp);
      setNotice('Match score recorded and standings updated automatically!');
      setTimeout(() => setNotice(''), 4000);
    } catch (err) {
      alert(err.message || 'Failed to record score.');
    }
  };

  const handleOpenAddMatch = () => {
    if (!selectedComp) return;
    setMatchForm({
      competition: selectedComp.id,
      round_name: 'Matchday 1',
      home_team: clubs[0]?.id || '',
      away_team: clubs[1]?.id || '',
      venue: venues[0]?.id || '',
      scheduled_at: new Date(Date.now() + 86400000 * 3).toISOString().slice(0, 16),
      status: 'UPCOMING',
    });
    setMatchModalOpen(true);
  };

  const handleSaveMatch = async (e) => {
    e.preventDefault();
    if (matchForm.home_team === matchForm.away_team) {
      alert('Home team and Away team cannot be the same!');
      return;
    }
    try {
      await footballService.createMatch(matchForm);
      setMatchModalOpen(false);
      selectCompetition(selectedComp);
    } catch (err) {
      alert(err.message || 'Failed to create match fixture.');
    }
  };

  const handleDeleteMatch = async (id) => {
    if (!window.confirm('Are you sure you want to delete this fixture?')) return;
    try {
      await footballService.deleteMatch(id);
      selectCompetition(selectedComp);
    } catch (err) {
      alert(err.message || 'Failed to delete fixture.');
    }
  };

  if (loading) return <LoadingSpinner fullPage text="Loading Competitions & Fixtures..." />;

  return (
    <div className="space-y-8">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="font-heading font-black text-2xl text-gdfa-navy uppercase tracking-wide">
            Competitions, Fixtures & Standings
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Configure tournament brackets, record official scores, and trigger atomic standings recalculation
          </p>
        </div>

        <div className="flex items-center space-x-2">
          <button
            onClick={handleRecalculate}
            disabled={recalculating || !selectedComp}
            className="inline-flex items-center gap-1.5 bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold uppercase tracking-wider px-3.5 py-2.5 rounded-xl shadow-xs transition disabled:opacity-50"
          >
            <RefreshCw size={14} className={recalculating ? 'animate-spin' : ''} />
            <span>{recalculating ? 'Recalculating...' : 'Recalculate Standings'}</span>
          </button>
          <button
            onClick={handleOpenAddMatch}
            className="inline-flex items-center gap-1.5 bg-gdfa-navy hover:bg-gdfa-blue text-white text-xs font-bold uppercase tracking-wider px-3.5 py-2.5 rounded-xl shadow-xs transition"
          >
            <Plus size={14} />
            <span>Schedule Fixture</span>
          </button>
        </div>
      </div>

      {notice && (
        <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 p-3.5 rounded-xl text-xs font-semibold flex items-center gap-2">
          <CheckCircle2 size={16} />
          <span>{notice}</span>
        </div>
      )}

      {/* Select Competition Bar */}
      <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-xs flex flex-wrap items-center gap-2">
        <span className="text-xs font-bold uppercase text-slate-400 mr-2">Select Competition:</span>
        {competitions.map((c) => (
          <button
            key={c.id}
            onClick={() => selectCompetition(c)}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold transition flex items-center gap-1.5 ${
              selectedComp?.id === c.id
                ? 'bg-gdfa-navy text-white shadow-xs'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            <Trophy size={13} className={selectedComp?.id === c.id ? 'text-gdfa-gold' : 'text-slate-400'} />
            <span>{c.name} ({c.season})</span>
          </button>
        ))}
      </div>

      {/* Grid: Fixtures & Scores on Left, Standings on Right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Matches list */}
        <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
          <div className="p-5 border-b border-slate-100 flex items-center justify-between">
            <h2 className="font-heading font-bold text-sm text-gdfa-navy uppercase tracking-wide">
              Fixtures & Scores ({matches.length})
            </h2>
            <span className="text-xs text-slate-400 font-semibold">{selectedComp?.name}</span>
          </div>

          <div className="divide-y divide-slate-100">
            {matches.length === 0 ? (
              <div className="p-8 text-center text-xs text-slate-500">
                No fixtures scheduled yet for this competition.
              </div>
            ) : (
              matches.map((m) => (
                <div key={m.id} className="p-4 hover:bg-slate-50 transition flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <div className="space-y-1 w-full sm:w-auto">
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-bold text-gdfa-blue uppercase bg-blue-50 px-2 py-0.5 rounded">
                        {m.round_name}
                      </span>
                      <Badge variant={m.status === 'FINALIZED' ? 'success' : m.status === 'LIVE' ? 'live' : 'default'} size="sm">
                        {m.status_display}
                      </Badge>
                      {m.is_result_verified && (
                        <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded border border-emerald-200">
                          Verified
                        </span>
                      )}
                    </div>

                    {/* Teams & Score */}
                    <div className="flex items-center space-x-2 text-xs font-bold text-slate-800 pt-1">
                      <span className="truncate max-w-[120px]">{m.home_team_name}</span>
                      <span className="px-2 py-0.5 bg-slate-100 rounded text-gdfa-navy font-black">
                        {m.status === 'UPCOMING' ? 'vs' : `${m.home_score} - ${m.away_score}`}
                      </span>
                      <span className="truncate max-w-[120px]">{m.away_team_name}</span>
                    </div>

                    <div className="flex items-center gap-3 text-[11px] text-slate-400">
                      <span className="flex items-center gap-1">
                        <MapPin size={11} className="text-gdfa-red" />
                        {m.venue_name}
                      </span>
                      <span>{new Date(m.scheduled_at).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}</span>
                    </div>
                  </div>

                  <div className="flex items-center space-x-2 shrink-0 self-end sm:self-auto">
                    <button
                      onClick={() => handleOpenScore(m)}
                      className="px-3 py-1.5 bg-gdfa-navy hover:bg-gdfa-blue text-white text-xs font-bold rounded-lg shadow-xs transition"
                    >
                      Record Score
                    </button>
                    <button
                      onClick={() => handleDeleteMatch(m.id)}
                      className="p-1.5 text-slate-400 hover:text-gdfa-red hover:bg-red-50 rounded-lg transition"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Right Column: Standings Table */}
        <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
          <div className="p-5 border-b border-slate-100 flex items-center justify-between">
            <h2 className="font-heading font-bold text-sm text-gdfa-navy uppercase tracking-wide">
              Official Standings Table
            </h2>
            <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
              Live Verified
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-900 text-white font-bold uppercase text-[10px]">
                <tr>
                  <th className="py-2.5 px-3 text-center">#</th>
                  <th className="py-2.5 px-3">Club</th>
                  <th className="py-2.5 px-2 text-center">P</th>
                  <th className="py-2.5 px-2 text-center">GD</th>
                  <th className="py-2.5 px-3 text-center text-gdfa-gold font-black">Pts</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {standings.map((row) => (
                  <tr key={row.id} className="hover:bg-slate-50">
                    <td className="py-2.5 px-3 text-center font-bold text-slate-700">{row.position}</td>
                    <td className="py-2.5 px-3 font-bold text-slate-800 truncate max-w-[140px]">
                      {row.club_name}
                    </td>
                    <td className="py-2.5 px-2 text-center text-slate-600">{row.played}</td>
                    <td className="py-2.5 px-2 text-center font-semibold text-slate-700">{row.goal_difference}</td>
                    <td className="py-2.5 px-3 text-center font-black text-gdfa-navy bg-slate-50">{row.points}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Record Score Modal */}
      {scoreModalOpen && selectedMatch && (
        <Modal
          isOpen={scoreModalOpen}
          onClose={() => setScoreModalOpen(false)}
          title="Record Match Score & Status"
          maxWidth="max-w-md"
        >
          <form onSubmit={handleSaveScore} className="space-y-4">
            <div className="text-center pb-2 border-b border-slate-100">
              <span className="text-[11px] font-bold text-gdfa-blue uppercase">{selectedMatch.competition_name}</span>
              <h3 className="font-heading font-black text-base text-slate-900 mt-1">
                {selectedMatch.home_team_name} vs {selectedMatch.away_team_name}
              </h3>
            </div>

            <div className="grid grid-cols-2 gap-4 text-center">
              <div className="bg-slate-50 p-3 rounded-xl border border-slate-200">
                <label className="block text-xs font-bold uppercase text-slate-700 mb-1">
                  {selectedMatch.home_team_short || selectedMatch.home_team_name}
                </label>
                <input
                  type="number"
                  min="0"
                  required
                  value={scoreForm.home_score}
                  onChange={(e) => setScoreForm({ ...scoreForm, home_score: parseInt(e.target.value) || 0 })}
                  className="w-20 text-center font-black text-xl bg-white border border-slate-300 rounded-lg p-2 outline-hidden mx-auto block"
                />
              </div>

              <div className="bg-slate-50 p-3 rounded-xl border border-slate-200">
                <label className="block text-xs font-bold uppercase text-slate-700 mb-1">
                  {selectedMatch.away_team_short || selectedMatch.away_team_name}
                </label>
                <input
                  type="number"
                  min="0"
                  required
                  value={scoreForm.away_score}
                  onChange={(e) => setScoreForm({ ...scoreForm, away_score: parseInt(e.target.value) || 0 })}
                  className="w-20 text-center font-black text-xl bg-white border border-slate-300 rounded-lg p-2 outline-hidden mx-auto block"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase text-slate-700 mb-1">
                Official Match Summary / Key Goals
              </label>
              <textarea
                rows={2}
                value={scoreForm.match_report}
                onChange={(e) => setScoreForm({ ...scoreForm, match_report: e.target.value })}
                placeholder="Match report comments..."
                className="w-full bg-slate-50 border border-slate-200 text-xs rounded-xl p-2.5 outline-hidden"
              />
            </div>

            <div className="p-3 bg-blue-50 border border-blue-200 rounded-xl space-y-1">
              <label className="flex items-center space-x-2 text-xs font-bold text-gdfa-blue cursor-pointer">
                <input
                  type="checkbox"
                  checked={scoreForm.finalize}
                  onChange={(e) => setScoreForm({ ...scoreForm, finalize: e.target.checked })}
                  className="rounded border-blue-400 text-gdfa-accent"
                />
                <span>Finalize & Officially Verify Match Result</span>
              </label>
              <p className="text-[11px] text-slate-500 pl-6">
                Locking this score immediately recalculates official standings points and goal differences.
              </p>
            </div>

            <div className="pt-3 border-t border-slate-100 flex justify-end space-x-3">
              <button
                type="button"
                onClick={() => setScoreModalOpen(false)}
                className="px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 rounded-lg"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2 bg-gdfa-red hover:bg-gdfa-crimson text-white text-xs font-bold uppercase tracking-wider rounded-lg shadow-xs"
              >
                Save Scorecard
              </button>
            </div>
          </form>
        </Modal>
      )}

      {/* Schedule Fixture Modal */}
      {matchModalOpen && (
        <Modal
          isOpen={matchModalOpen}
          onClose={() => setMatchModalOpen(false)}
          title="Schedule New League Fixture"
          maxWidth="max-w-lg"
        >
          <form onSubmit={handleSaveMatch} className="space-y-4">
            <div>
              <label className="block text-xs font-bold uppercase text-slate-700 mb-1">Round / Matchday</label>
              <input
                type="text"
                required
                value={matchForm.round_name}
                onChange={(e) => setMatchForm({ ...matchForm, round_name: e.target.value })}
                placeholder="e.g. Matchday 3 or Quarter Final"
                className="w-full bg-slate-50 border border-slate-200 text-xs rounded-xl p-2.5 outline-hidden"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold uppercase text-slate-700 mb-1">Home Team</label>
                <select
                  value={matchForm.home_team}
                  onChange={(e) => setMatchForm({ ...matchForm, home_team: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 text-xs rounded-xl p-2.5 outline-hidden"
                >
                  {clubs.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-slate-700 mb-1">Away Team</label>
                <select
                  value={matchForm.away_team}
                  onChange={(e) => setMatchForm({ ...matchForm, away_team: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 text-xs rounded-xl p-2.5 outline-hidden"
                >
                  {clubs.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold uppercase text-slate-700 mb-1">Stadium Venue</label>
                <select
                  value={matchForm.venue}
                  onChange={(e) => setMatchForm({ ...matchForm, venue: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 text-xs rounded-xl p-2.5 outline-hidden"
                >
                  {venues.map((v) => (
                    <option key={v.id} value={v.id}>
                      {v.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-slate-700 mb-1">Kickoff Time</label>
                <input
                  type="datetime-local"
                  required
                  value={matchForm.scheduled_at}
                  onChange={(e) => setMatchForm({ ...matchForm, scheduled_at: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 text-xs rounded-xl p-2.5 outline-hidden"
                />
              </div>
            </div>

            <div className="pt-3 border-t border-slate-100 flex justify-end space-x-3">
              <button
                type="button"
                onClick={() => setMatchModalOpen(false)}
                className="px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 rounded-lg"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2 bg-gdfa-navy hover:bg-gdfa-blue text-white text-xs font-bold uppercase tracking-wider rounded-lg shadow-xs"
              >
                Save Fixture
              </button>
            </div>
          </form>
        </Modal>
      )}
    </div>
  );
};

