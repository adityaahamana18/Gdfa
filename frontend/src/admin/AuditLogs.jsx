import React, { useState, useEffect } from 'react';
import { adminUserService } from '../api/client';
import { History, Shield, Filter, Search } from 'lucide-react';
import { LoadingSpinner } from '../components/common/LoadingSpinner';
import { Badge } from '../components/common/Badge';

export const AuditLogs = () => {
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [actionFilter, setActionFilter] = useState('ALL');

  useEffect(() => {
    adminUserService.getAuditLogs()
      .then((data) => setLogs(data?.results || data || []))
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <LoadingSpinner fullPage text="Retrieving System Audit Trail..." />;

  const filteredLogs = logs.filter((l) => {
    const matchesAction = actionFilter === 'ALL' || l.action === actionFilter;
    const matchesSearch = !search ||
      (l.object_repr && l.object_repr.toLowerCase().includes(search.toLowerCase())) ||
      (l.actor_email && l.actor_email.toLowerCase().includes(search.toLowerCase())) ||
      (l.model_name && l.model_name.toLowerCase().includes(search.toLowerCase()));
    return matchesAction && matchesSearch;
  });

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="font-heading font-black text-2xl text-gdfa-navy uppercase tracking-wide">
            Administrative Audit Trail
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Immutable system logs recording all record modifications, match score finalizations, and publication actions
          </p>
        </div>
      </div>

      {/* Filter / Search Bar */}
      <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-xs flex flex-col sm:flex-row justify-between items-center gap-4">
        <div className="flex flex-wrap items-center gap-1.5 w-full sm:w-auto text-xs">
          <button
            onClick={() => setActionFilter('ALL')}
            className={`px-3 py-1.5 rounded-lg font-bold transition ${
              actionFilter === 'ALL' ? 'bg-gdfa-navy text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            All Logs ({logs.length})
          </button>
          <button
            onClick={() => setActionFilter('FINALIZE_SCORE')}
            className={`px-3 py-1.5 rounded-lg font-bold transition ${
              actionFilter === 'FINALIZE_SCORE' ? 'bg-gdfa-navy text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            Scores
          </button>
          <button
            onClick={() => setActionFilter('PUBLISH')}
            className={`px-3 py-1.5 rounded-lg font-bold transition ${
              actionFilter === 'PUBLISH' ? 'bg-gdfa-navy text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            Publications
          </button>
          <button
            onClick={() => setActionFilter('CREATE')}
            className={`px-3 py-1.5 rounded-lg font-bold transition ${
              actionFilter === 'CREATE' ? 'bg-gdfa-navy text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            Created
          </button>
        </div>

        <div className="relative w-full sm:w-72">
          <Search size={15} className="absolute left-3 top-3 text-slate-400" />
          <input
            type="text"
            placeholder="Search by actor, record or model..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-slate-50 border border-slate-200 text-xs rounded-xl pl-9 pr-3.5 py-2 outline-hidden"
          />
        </div>
      </div>

      {/* Logs Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-900 text-white font-bold uppercase text-[10px]">
              <tr>
                <th className="py-3 px-4">Action</th>
                <th className="py-3 px-3">Target Model</th>
                <th className="py-3 px-4">Record Summary</th>
                <th className="py-3 px-3">Staff Actor</th>
                <th className="py-3 px-3">IP Address</th>
                <th className="py-3 px-4 text-right">Timestamp</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-mono text-[11px]">
              {filteredLogs.map((l) => (
                <tr key={l.id} className="hover:bg-slate-50 transition">
                  <td className="py-3 px-4">
                    <Badge
                      variant={
                        l.action === 'FINALIZE_SCORE'
                          ? 'success'
                          : l.action === 'DELETE'
                          ? 'danger'
                          : l.action === 'PUBLISH'
                          ? 'primary'
                          : 'default'
                      }
                      size="sm"
                    >
                      {l.action}
                    </Badge>
                  </td>
                  <td className="py-3 px-3 font-sans font-bold text-slate-800">{l.model_name}</td>
                  <td className="py-3 px-4 font-sans text-slate-700 max-w-xs truncate">{l.object_repr}</td>
                  <td className="py-3 px-3 text-slate-500">{l.actor_email || 'System'}</td>
                  <td className="py-3 px-3 text-slate-400">{l.ip_address || '127.0.0.1'}</td>
                  <td className="py-3 px-4 text-right text-slate-500">
                    {new Date(l.timestamp).toLocaleString('en-IN', {
                      day: 'numeric',
                      month: 'short',
                      year: 'numeric',
                      hour: '2-digit',
                      minute: '2-digit',
                      second: '2-digit',
                    })}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

