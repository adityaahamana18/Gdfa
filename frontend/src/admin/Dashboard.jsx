import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { siteService } from '../api/client';
import { 
  Trophy, Calendar, Users2, Newspaper, MessageSquareText, 
  ShieldCheck, ArrowRight, PlusCircle, CheckCircle2, History 
} from 'lucide-react';
import { LoadingSpinner } from '../components/common/LoadingSpinner';
import { Badge } from '../components/common/Badge';

export const Dashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    siteService.getStats()
      .then((data) => setStats(data))
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <LoadingSpinner fullPage text="Loading Association Metrics..." />;

  const statCards = [
    {
      label: 'Published News Articles',
      value: `${stats?.news_published || 0} / ${stats?.news_total || 0}`,
      desc: 'Active press releases',
      icon: Newspaper,
      color: 'text-blue-600 bg-blue-50',
      link: '/admin-portal/news',
    },
    {
      label: 'District Competitions',
      value: stats?.competitions_active || 0,
      desc: `${stats?.competitions_total || 0} total season tournaments`,
      icon: Trophy,
      color: 'text-amber-600 bg-amber-50',
      link: '/admin-portal/competitions',
    },
    {
      label: 'Upcoming Fixtures',
      value: stats?.matches_upcoming || 0,
      desc: `${stats?.matches_completed || 0} finalized results`,
      icon: Calendar,
      color: 'text-emerald-600 bg-emerald-50',
      link: '/admin-portal/competitions',
    },
    {
      label: 'Affiliated Clubs',
      value: `${stats?.clubs_affiliated || 0} / ${stats?.clubs_total || 0}`,
      desc: 'Active district member clubs',
      icon: Users2,
      color: 'text-indigo-600 bg-indigo-50',
      link: '/admin-portal/clubs',
    },
    {
      label: 'Pending Enquiries',
      value: stats?.enquiries_pending || 0,
      desc: 'Trials & affiliation requests',
      icon: MessageSquareText,
      color: 'text-rose-600 bg-rose-50',
      link: '/admin-portal/enquiries',
    },
    {
      label: 'Official Documents',
      value: stats?.documents_count || 0,
      desc: 'Circulars & regulations',
      icon: ShieldCheck,
      color: 'text-slate-700 bg-slate-100',
      link: '/admin-portal/media',
    },
  ];

  return (
    <div className="space-y-8">
      {/* Page Title */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="font-heading font-black text-2xl sm:text-3xl text-gdfa-navy uppercase tracking-wide">
            Administrative Dashboard
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Gwalior District Football Association Central Management Console
          </p>
        </div>
      </div>

      {/* Stats Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {statCards.map((card, idx) => {
          const Icon = card.icon;
          return (
            <Link
              key={idx}
              to={card.link}
              className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs hover:border-gdfa-accent transition card-hover flex items-start justify-between"
            >
              <div className="space-y-2">
                <span className="text-xs font-semibold text-slate-500">{card.label}</span>
                <div className="text-2xl font-black text-slate-900">{card.value}</div>
                <p className="text-[11px] text-slate-400 font-medium">{card.desc}</p>
              </div>
              <div className={`p-3 rounded-xl ${card.color}`}>
                <Icon size={22} />
              </div>
            </Link>
          );
        })}
      </div>

      {/* Quick Action Shortcuts */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs space-y-4">
        <h2 className="font-heading font-bold text-sm text-gdfa-navy uppercase tracking-wider">
          Quick Administrative Actions
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <Link
            to="/admin-portal/news"
            className="flex items-center gap-2 p-3 bg-slate-50 hover:bg-slate-100 rounded-xl text-xs font-bold text-slate-700 transition"
          >
            <PlusCircle size={15} className="text-gdfa-red" />
            <span>Publish Article</span>
          </Link>
          <Link
            to="/admin-portal/competitions"
            className="flex items-center gap-2 p-3 bg-slate-50 hover:bg-slate-100 rounded-xl text-xs font-bold text-slate-700 transition"
          >
            <PlusCircle size={15} className="text-gdfa-blue" />
            <span>Record Match Score</span>
          </Link>
          <Link
            to="/admin-portal/homepage"
            className="flex items-center gap-2 p-3 bg-slate-50 hover:bg-slate-100 rounded-xl text-xs font-bold text-slate-700 transition"
          >
            <PlusCircle size={15} className="text-emerald-600" />
            <span>Update Hero Banner</span>
          </Link>
          <Link
            to="/admin-portal/enquiries"
            className="flex items-center gap-2 p-3 bg-slate-50 hover:bg-slate-100 rounded-xl text-xs font-bold text-slate-700 transition"
          >
            <PlusCircle size={15} className="text-amber-600" />
            <span>Review Enquiries</span>
          </Link>
        </div>
      </div>

      {/* Recent System Activity / Audit Log Stream */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
        <div className="p-6 border-b border-slate-100 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <History size={18} className="text-gdfa-navy" />
            <h2 className="font-heading font-bold text-base text-gdfa-navy uppercase tracking-wide">
              Recent Administrative Actions
            </h2>
          </div>
          <Link
            to="/admin-portal/audit-logs"
            className="text-xs font-bold text-gdfa-accent hover:text-gdfa-navy flex items-center gap-1"
          >
            <span>View Full Audit Log</span>
            <ArrowRight size={13} />
          </Link>
        </div>

        <div className="divide-y divide-slate-100 text-xs">
          {stats?.recent_logs?.map((log) => (
            <div key={log.id} className="p-4 hover:bg-slate-50/60 flex items-center justify-between gap-4">
              <div className="space-y-0.5 truncate">
                <div className="flex items-center gap-2">
                  <Badge variant="default" size="sm">
                    {log.action}
                  </Badge>
                  <span className="font-bold text-slate-800">{log.model_name}:</span>
                  <span className="text-slate-600 truncate">{log.object_repr}</span>
                </div>
                <span className="text-[11px] text-slate-400 block">
                  By {log.actor_email || 'System User'} • IP: {log.ip_address || '127.0.0.1'}
                </span>
              </div>
              <span className="text-[11px] text-slate-400 font-mono shrink-0">
                {new Date(log.timestamp).toLocaleString('en-IN', {
                  day: 'numeric',
                  month: 'short',
                  hour: '2-digit',
                  minute: '2-digit',
                })}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

