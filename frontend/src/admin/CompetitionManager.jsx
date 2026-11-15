import React, { useState, useEffect } from 'react';
import { footballService } from '../api/client';
import { 
  Trophy, Calendar, Plus, Edit2, Trash2, RefreshCw, CheckCircle2, 
  MapPin, Clock, Shield, Award, Sparkles, Upload, FileText, X, 
  AlertCircle, ArrowRight, Eye, Check, Bot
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

  // AI Scanner Modal States
  const [aiModalOpen, setAiModalOpen] = useState(false);
  const [aiStep, setAiStep] = useState('upload'); // 'upload' | 'preview'
  const [aiFileObj, setAiFileObj] = useState(null);
  const [aiImagePreview, setAiImagePreview] = useState('');
  const [aiDocInfo, setAiDocInfo] = useState(null); // { name, size, type }
  const [aiTextData, setAiTextData] = useState('');
  const [aiScanning, setAiScanning] = useState(false);
  const [aiScanError, setAiScanError] = useState('');
  const [aiExtractedRows, setAiExtractedRows] = useState([]);
  const [aiCompetitionName, setAiCompetitionName] = useState('');
  const [aiKnockouts, setAiKnockouts] = useState([]);
  const [aiApplying, setAiApplying] = useState(false);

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

  // AI Standings Scanner Handlers
  const handleOpenAiModal = () => {
    setAiStep('upload');
    setAiFileObj(null);
    setAiImagePreview('');
    setAiDocInfo(null);
    setAiTextData('');
    setAiScanError('');
    setAiExtractedRows([]);
    setAiCompetitionName('');
    setAiKnockouts([]);
    setAiModalOpen(true);
  };

  const handleAiFileSelect = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setAiScanError('');
    setAiFileObj(file);

    const name = file.name.toLowerCase();
    const isDoc = name.endsWith('.docx') || name.endsWith('.doc') || file.type.includes('word') || file.type.includes('officedocument');
    const isPdf = name.endsWith('.pdf') || file.type === 'application/pdf';
    const isImg = file.type.startsWith('image/');

    if (isDoc || isPdf) {
      setAiImagePreview('');
      setAiDocInfo({
        name: file.name,
        size: (file.size / 1024).toFixed(1) + ' KB',
        type: isPdf ? 'PDF Document' : 'Word Document'
      });
    } else if (isImg) {
      setAiDocInfo(null);
      const reader = new FileReader();
      reader.onload = (event) => {
        setAiImagePreview(event.target.result);
      };
      reader.readAsDataURL(file);
    } else {
      setAiDocInfo({
        name: file.name,
        size: (file.size / 1024).toFixed(1) + ' KB',
        type: 'Document'
      });
    }
  };

  const handleRunAiScan = async () => {
    if (!aiFileObj && !aiImagePreview && !aiTextData.trim()) {
      setAiScanError('Please select a document (Word, PDF, image) or paste table text first.');
      return;
    }

    setAiScanning(true);
    setAiScanError('');
    try {
      let res;
      if (aiFileObj) {
        const formData = new FormData();
        formData.append('file', aiFileObj);
        if (aiTextData.trim()) {
          formData.append('table_text', aiTextData.trim());
        }
        res = await footballService.aiScanStandings(selectedComp.slug, formData);
      } else {
        const payload = {
          image_data: aiImagePreview || undefined,
          table_text: aiTextData.trim() || undefined,
        };
        res = await footballService.aiScanStandings(selectedComp.slug, payload);
      }

      if (res && res.rows && res.rows.length > 0) {
        setAiExtractedRows(res.rows);
        setAiCompetitionName(res.competition_name || selectedComp.name);
        setAiKnockouts(res.knockouts || []);
        setAiStep('preview');
      } else {
        setAiScanError('Could not detect any standing table rows in the provided document. Please check the file or paste table text.');
      }
    } catch (err) {
      console.error('AI Scan Error:', err);
      setAiScanError(err?.message || 'AI Scan failed. Please verify the document clarity and try again.');
    } finally {
      setAiScanning(false);
    }
  };

  const handleRowFieldChange = (index, field, value) => {
    setAiExtractedRows((prev) => {
      const updated = [...prev];
      const row = { ...updated[index] };

      if (field === 'club_name') {
        row.club_name = value;
      } else {
        const numVal = parseInt(value, 10);
        row[field] = isNaN(numVal) ? 0 : numVal;

        // Auto calculate GD = GF - GA
        if (field === 'goals_for' || field === 'goals_against') {
          const gf = field === 'goals_for' ? row[field] : row.goals_for;
          const ga = field === 'goals_against' ? row[field] : row.goals_against;
          row.goal_difference = gf - ga;
        }

        // Auto calculate Points = Won * 3 + Drawn * 1
        if (field === 'won' || field === 'drawn') {
          const w = field === 'won' ? row[field] : row.won;
          const d = field === 'drawn' ? row[field] : row.drawn;
          row.points = (w * 3) + (d * 1);
        }
      }

      updated[index] = row;
      return updated;
    });
  };

  const handleDeleteAiRow = (index) => {
    setAiExtractedRows((prev) => {
      const filtered = prev.filter((_, i) => i !== index);
      // Re-index positions
      return filtered.map((r, i) => ({ ...r, position: i + 1 }));
    });
  };

  const handleAddAiRow = () => {
    setAiExtractedRows((prev) => [
      ...prev,
      {
        position: prev.length + 1,
        club_name: 'NEW CLUB',
        played: 0,
        won: 0,
        drawn: 0,
        lost: 0,
        goals_for: 0,
        goals_against: 0,
        goal_difference: 0,
        points: 0,
      }
    ]);
  };

  const handleApplyAiStandings = async () => {
    if (!aiExtractedRows || aiExtractedRows.length === 0) {
      alert('No rows to apply.');
      return;
    }

    setAiApplying(true);
    try {
      const res = await footballService.applyAiStandings(selectedComp.slug, { rows: aiExtractedRows });
      setStandings(res.standings || []);
      setAiModalOpen(false);
      setNotice(`AI Standings successfully applied & locked for ${selectedComp.name}!`);
      setTimeout(() => setNotice(''), 5000);
      selectCompetition(selectedComp);
    } catch (err) {
      console.error('Apply AI Standings Error:', err);
      alert(err?.message || 'Failed to apply AI standings.');
    } finally {
      setAiApplying(false);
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

        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={handleOpenAiModal}
            disabled={!selectedComp}
            className="inline-flex items-center gap-1.5 bg-gradient-to-r from-purple-600 via-indigo-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white text-xs font-bold uppercase tracking-wider px-3.5 py-2.5 rounded-xl shadow-xs transition disabled:opacity-50"
            title="Scan points table image with AI"
          >
            <Sparkles size={14} className="text-amber-300" />
            <span>AI Scan Points Table</span>
          </button>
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
          <div className="p-4 sm:p-5 border-b border-slate-100 flex items-center justify-between gap-2">
            <div>
              <h2 className="font-heading font-bold text-sm text-gdfa-navy uppercase tracking-wide">
                Official Standings Table
              </h2>
              <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                Live Verified
              </span>
            </div>
            <button
              onClick={handleOpenAiModal}
              disabled={!selectedComp}
              className="inline-flex items-center gap-1 text-[11px] font-extrabold text-purple-700 hover:text-purple-900 bg-purple-50 hover:bg-purple-100 border border-purple-200 px-2.5 py-1.5 rounded-xl transition shadow-2xs"
            >
              <Sparkles size={12} className="text-purple-600" />
              <span>AI Auto-Update</span>
            </button>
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

      {/* AI Standings Scanner & Editable Preview Modal */}
      {aiModalOpen && (
        <Modal
          isOpen={aiModalOpen}
          onClose={() => !aiScanning && !aiApplying && setAiModalOpen(false)}
          title={`AI Points Table Scanner • ${selectedComp?.name || 'Tournament'}`}
          maxWidth={aiStep === 'preview' ? 'max-w-5xl' : 'max-w-xl'}
        >
          <div className="space-y-5">
            {/* AI Engine Status Badge */}
            <div className="flex items-center justify-between p-3 bg-gradient-to-r from-purple-50 via-indigo-50 to-blue-50 border border-purple-200 rounded-2xl">
              <div className="flex items-center gap-2 text-xs">
                <span className="p-1.5 rounded-xl bg-purple-600 text-white shadow-xs">
                  <Sparkles size={14} />
                </span>
                <div>
                  <span className="font-extrabold text-purple-950 block">Google Gemini Vision Engine</span>
                  <span className="text-[11px] text-purple-700">Autonomous OCR & points calculation for GDFA tournaments</span>
                </div>
              </div>
              <span className="text-[10px] font-bold uppercase tracking-wider bg-purple-200/60 text-purple-900 px-2 py-0.5 rounded-full">
                {aiStep === 'upload' ? 'Step 1: Upload' : 'Step 2: Edit & Confirm'}
              </span>
            </div>

            {aiScanError && (
              <div className="p-3 bg-red-50 border border-red-200 text-red-700 rounded-xl text-xs flex items-center gap-2">
                <AlertCircle size={16} className="shrink-0" />
                <span>{aiScanError}</span>
              </div>
            )}

            {/* STEP 1: UPLOAD STAGE */}
            {aiStep === 'upload' && (
              <div className="space-y-4">
                {/* File Upload Box */}
                <div className="border-2 border-dashed border-slate-300 hover:border-purple-500 rounded-2xl p-6 text-center transition bg-slate-50/50">
                  {aiDocInfo ? (
                    <div className="space-y-3">
                      <div className="max-w-md mx-auto p-4 rounded-xl border border-purple-200 bg-purple-50/60 flex items-center gap-3 text-left">
                        <div className="w-12 h-12 rounded-xl bg-purple-600 text-white flex items-center justify-center shrink-0 shadow-sm">
                          <FileText size={24} />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="font-heading font-black text-sm text-slate-800 truncate" title={aiDocInfo.name}>
                            {aiDocInfo.name}
                          </p>
                          <div className="flex items-center gap-2 mt-1">
                            <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-md bg-purple-200 text-purple-800">
                              {aiDocInfo.type}
                            </span>
                            <span className="text-xs text-slate-500 font-medium">{aiDocInfo.size}</span>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center justify-center gap-2">
                        <label className="cursor-pointer text-xs font-bold text-purple-700 bg-purple-100 hover:bg-purple-200 px-3 py-1.5 rounded-lg transition">
                          Change Document
                          <input
                            type="file"
                            accept="image/png,image/jpeg,image/jpg,image/webp,application/pdf,.doc,.docx,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                            className="hidden"
                            onChange={handleAiFileSelect}
                          />
                        </label>
                        <button
                          type="button"
                          onClick={() => {
                            setAiDocInfo(null);
                            setAiFileObj(null);
                          }}
                          className="text-xs font-semibold text-slate-500 hover:text-red-600 px-2 py-1"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  ) : aiImagePreview ? (
                    <div className="space-y-3">
                      <div className="max-h-60 mx-auto rounded-xl overflow-hidden border border-slate-200 shadow-sm bg-black/5 flex items-center justify-center">
                        <img
                          src={aiImagePreview}
                          alt="Points Table Preview"
                          className="max-h-60 w-auto object-contain"
                        />
                      </div>
                      <div className="flex items-center justify-center gap-2">
                        <label className="cursor-pointer text-xs font-bold text-purple-700 bg-purple-100 hover:bg-purple-200 px-3 py-1.5 rounded-lg transition">
                          Change Image
                          <input
                            type="file"
                            accept="image/png,image/jpeg,image/jpg,image/webp,application/pdf,.doc,.docx,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                            className="hidden"
                            onChange={handleAiFileSelect}
                          />
                        </label>
                        <button
                          type="button"
                          onClick={() => {
                            setAiImagePreview('');
                            setAiFileObj(null);
                          }}
                          className="text-xs font-semibold text-slate-500 hover:text-red-600 px-2 py-1"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  ) : (
                    <label className="cursor-pointer flex flex-col items-center space-y-2 block">
                      <div className="w-12 h-12 rounded-2xl bg-purple-100 text-purple-700 flex items-center justify-center shadow-xs">
                        <Upload size={22} />
                      </div>
                      <span className="font-heading font-black text-sm text-slate-800">
                        Upload Points Table Document or Image
                      </span>
                      <p className="text-xs text-slate-500 max-w-sm">
                        Supports Word documents (.docx, .doc), PDFs (.pdf), or Image screenshots (PNG, JPG). AI will detect clubs, matches played, goals, and points automatically.
                      </p>
                      <input
                        type="file"
                        accept="image/png,image/jpeg,image/jpg,image/webp,application/pdf,.doc,.docx,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                        className="hidden"
                        onChange={handleAiFileSelect}
                      />
                    </label>
                  )}
                </div>

                {/* Optional Text Paste Alternative */}
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-700 mb-1">
                    Or Paste Raw Text / WhatsApp Table (Optional)
                  </label>
                  <textarea
                    rows={3}
                    value={aiTextData}
                    onChange={(e) => setAiTextData(e.target.value)}
                    placeholder="e.g. 1. BNFC M:7 W:6 D:1 L:0 GF:23 GA:6 GD:17 PTS:19..."
                    className="w-full bg-slate-50 border border-slate-200 text-xs rounded-xl p-3 outline-hidden font-mono"
                  />
                </div>

                <div className="pt-2 flex justify-end space-x-3">
                  <button
                    type="button"
                    onClick={() => setAiModalOpen(false)}
                    className="px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 rounded-lg"
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    onClick={handleRunAiScan}
                    disabled={aiScanning || (!aiFileObj && !aiImagePreview && !aiTextData.trim())}
                    className="inline-flex items-center gap-1.5 px-5 py-2.5 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white text-xs font-bold uppercase tracking-wider rounded-xl shadow-xs transition disabled:opacity-50"
                  >
                    <Sparkles size={14} className={aiScanning ? 'animate-spin' : ''} />
                    <span>{aiScanning ? 'Analyzing with Gemini AI...' : 'Scan & Extract with AI'}</span>
                  </button>
                </div>
              </div>
            )}

            {/* STEP 2: EDITABLE PREVIEW STAGE */}
            {aiStep === 'preview' && (
              <div className="space-y-4">
                {/* Header Instruction Alert */}
                <div className="bg-amber-50 border border-amber-200 p-3 rounded-xl flex items-start justify-between gap-3 text-xs text-amber-900">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 size={16} className="text-amber-600 shrink-0" />
                    <span>
                      <strong>AI Extraction Complete!</strong> Har row aur number fully editable hai. Agar koi number galat ho toh aap wahi click karke edit kar sakte hain. GD aur Points live auto-calculate hote hain.
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={handleAddAiRow}
                    className="shrink-0 inline-flex items-center gap-1 bg-white hover:bg-amber-100 text-amber-900 border border-amber-300 font-extrabold px-2.5 py-1 rounded-lg transition"
                  >
                    <Plus size={12} />
                    <span>Add Team</span>
                  </button>
                </div>

                {/* Split View: Original Photo preview (collapsible) + Editable Table */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
                  {/* Left Column: Original Uploaded Image for quick cross-check */}
                  {aiImagePreview && (
                    <div className="lg:col-span-4 bg-slate-900 rounded-2xl p-3 flex flex-col justify-between text-white">
                      <div>
                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-2">
                          Original Uploaded Image (Cross-Check):
                        </span>
                        <div className="max-h-72 overflow-auto rounded-xl bg-black/40 p-1 flex items-center justify-center">
                          <img
                            src={aiImagePreview}
                            alt="Original Source"
                            className="max-h-64 w-auto object-contain"
                          />
                        </div>
                      </div>
                      <span className="text-[10px] text-slate-400 mt-2 block">
                        Verify team names and points side-by-side.
                      </span>
                    </div>
                  )}

                  {/* Right Column: Full Interactive Spreadsheet Table */}
                  <div className={`${aiImagePreview ? 'lg:col-span-8' : 'lg:col-span-12'} overflow-x-auto rounded-2xl border border-slate-200 bg-white`}>
                    <table className="w-full text-left text-xs min-w-[620px]">
                      <thead className="bg-slate-900 text-white font-bold uppercase text-[10px]">
                        <tr>
                          <th className="py-2 px-2 text-center w-10">Pos</th>
                          <th className="py-2 px-3 min-w-[130px]">Club Name</th>
                          <th className="py-2 px-1.5 text-center w-12" title="Matches Played">M</th>
                          <th className="py-2 px-1.5 text-center w-12" title="Won">W</th>
                          <th className="py-2 px-1.5 text-center w-12" title="Drawn">D</th>
                          <th className="py-2 px-1.5 text-center w-12" title="Lost">L</th>
                          <th className="py-2 px-1.5 text-center w-12" title="Goals For">GF</th>
                          <th className="py-2 px-1.5 text-center w-12" title="Goals Against">GA</th>
                          <th className="py-2 px-1.5 text-center w-14" title="Goal Difference">GD</th>
                          <th className="py-2 px-2 text-center w-16 text-gdfa-gold font-black" title="Points">Pts</th>
                          <th className="py-2 px-2 text-center w-10">Del</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {aiExtractedRows.map((row, idx) => (
                          <tr key={idx} className="hover:bg-slate-50">
                            {/* Position */}
                            <td className="py-1.5 px-2 text-center font-bold text-slate-600">
                              <input
                                type="number"
                                value={row.position}
                                onChange={(e) => handleRowFieldChange(idx, 'position', e.target.value)}
                                className="w-8 text-center bg-slate-50 border border-slate-200 rounded p-1 font-bold text-xs"
                              />
                            </td>

                            {/* Club Name */}
                            <td className="py-1.5 px-3">
                              <input
                                type="text"
                                value={row.club_name}
                                onChange={(e) => handleRowFieldChange(idx, 'club_name', e.target.value)}
                                className="w-full bg-slate-50 border border-slate-200 rounded p-1 font-bold text-xs uppercase"
                              />
                            </td>

                            {/* Played (M) */}
                            <td className="py-1.5 px-1.5 text-center">
                              <input
                                type="number"
                                value={row.played}
                                onChange={(e) => handleRowFieldChange(idx, 'played', e.target.value)}
                                className="w-10 text-center bg-slate-50 border border-slate-200 rounded p-1 font-semibold text-xs"
                              />
                            </td>

                            {/* Won (W) */}
                            <td className="py-1.5 px-1.5 text-center">
                              <input
                                type="number"
                                value={row.won}
                                onChange={(e) => handleRowFieldChange(idx, 'won', e.target.value)}
                                className="w-10 text-center bg-emerald-50 border border-emerald-200 text-emerald-800 rounded p-1 font-bold text-xs"
                              />
                            </td>

                            {/* Drawn (D) */}
                            <td className="py-1.5 px-1.5 text-center">
                              <input
                                type="number"
                                value={row.drawn}
                                onChange={(e) => handleRowFieldChange(idx, 'drawn', e.target.value)}
                                className="w-10 text-center bg-amber-50 border border-amber-200 text-amber-800 rounded p-1 font-semibold text-xs"
                              />
                            </td>

                            {/* Lost (L) */}
                            <td className="py-1.5 px-1.5 text-center">
                              <input
                                type="number"
                                value={row.lost}
                                onChange={(e) => handleRowFieldChange(idx, 'lost', e.target.value)}
                                className="w-10 text-center bg-red-50 border border-red-200 text-red-800 rounded p-1 font-semibold text-xs"
                              />
                            </td>

                            {/* GF */}
                            <td className="py-1.5 px-1.5 text-center">
                              <input
                                type="number"
                                value={row.goals_for}
                                onChange={(e) => handleRowFieldChange(idx, 'goals_for', e.target.value)}
                                className="w-10 text-center bg-slate-50 border border-slate-200 rounded p-1 text-xs"
                              />
                            </td>

                            {/* GA */}
                            <td className="py-1.5 px-1.5 text-center">
                              <input
                                type="number"
                                value={row.goals_against}
                                onChange={(e) => handleRowFieldChange(idx, 'goals_against', e.target.value)}
                                className="w-10 text-center bg-slate-50 border border-slate-200 rounded p-1 text-xs"
                              />
                            </td>

                            {/* GD */}
                            <td className="py-1.5 px-1.5 text-center">
                              <input
                                type="number"
                                value={row.goal_difference}
                                onChange={(e) => handleRowFieldChange(idx, 'goal_difference', e.target.value)}
                                className="w-12 text-center bg-slate-100 border border-slate-200 rounded p-1 font-bold text-xs"
                              />
                            </td>

                            {/* Points */}
                            <td className="py-1.5 px-2 text-center">
                              <input
                                type="number"
                                value={row.points}
                                onChange={(e) => handleRowFieldChange(idx, 'points', e.target.value)}
                                className="w-12 text-center bg-gdfa-navy text-white rounded p-1 font-black text-xs font-mono"
                              />
                            </td>

                            {/* Delete Action */}
                            <td className="py-1.5 px-2 text-center">
                              <button
                                type="button"
                                onClick={() => handleDeleteAiRow(idx)}
                                className="p-1 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded"
                                title="Remove team"
                              >
                                <Trash2 size={13} />
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Knockouts Detected (e.g. Semi Finals / Finals) */}
                {aiKnockouts && aiKnockouts.length > 0 && (
                  <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl space-y-1">
                    <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-500 block">
                      Knockout Stages Detected in Document:
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {aiKnockouts.map((k, i) => (
                        <span key={i} className="text-xs font-bold text-gdfa-navy bg-white border border-slate-200 px-2.5 py-1 rounded-md shadow-2xs">
                          {k}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Footer Modal Actions */}
                <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => setAiStep('upload')}
                    className="px-3.5 py-2 text-xs font-bold text-slate-600 hover:bg-slate-100 rounded-xl transition"
                  >
                    ← Back to Upload
                  </button>

                  <div className="flex items-center space-x-2">
                    <button
                      type="button"
                      onClick={() => setAiModalOpen(false)}
                      className="px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 rounded-xl"
                    >
                      Cancel
                    </button>
                    <button
                      type="button"
                      onClick={handleApplyAiStandings}
                      disabled={aiApplying || aiExtractedRows.length === 0}
                      className="inline-flex items-center gap-1.5 px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-black uppercase tracking-wider rounded-xl shadow-md transition disabled:opacity-50"
                    >
                      <Check size={14} className={aiApplying ? 'animate-spin' : ''} />
                      <span>{aiApplying ? 'Updating Database...' : 'Approve & Lock in Database'}</span>
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </Modal>
      )}
    </div>
  );
};

