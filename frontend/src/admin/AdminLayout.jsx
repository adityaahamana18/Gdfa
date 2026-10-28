import React, { useState } from 'react';
import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { 
  LayoutDashboard, Sliders, Newspaper, Trophy, Users2, ShieldAlert, 
  FolderDown, MessageSquareText, Settings, UserCog, History, LogOut, 
  Menu, X, ExternalLink, ShieldCheck, ChevronRight
} from 'lucide-react';
import { Badge } from '../components/common/Badge';

export const AdminLayout = () => {
  const { user, logout, isSuperAdmin, canManageContent, canManageCompetitions, canManageCommittee } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/admin-portal/login');
  };

  const navItems = [
    { label: 'Dashboard', path: '/admin-portal', icon: LayoutDashboard, show: true },
    { label: 'Homepage Manager', path: '/admin-portal/homepage', icon: Sliders, show: canManageContent },
    { label: 'News & Press', path: '/admin-portal/news', icon: Newspaper, show: canManageContent },
    { label: 'Competitions & Scores', path: '/admin-portal/competitions', icon: Trophy, show: canManageCompetitions },
    { label: 'Clubs & Officials', path: '/admin-portal/clubs', icon: Users2, show: canManageCompetitions },
    { label: 'Committee Governance', path: '/admin-portal/committee', icon: ShieldAlert, show: canManageCommittee },
    { label: 'Media & Documents', path: '/admin-portal/media', icon: FolderDown, show: canManageContent },
    { label: 'Enquiries & Submissions', path: '/admin-portal/enquiries', icon: MessageSquareText, show: true },
    { label: 'General Site Settings', path: '/admin-portal/settings', icon: Settings, show: canManageContent },
    { label: 'User & Role Access', path: '/admin-portal/users', icon: UserCog, show: isSuperAdmin },
    { label: 'System Audit Logs', path: '/admin-portal/audit-logs', icon: History, show: true },
  ];

  const isActive = (path) => {
    if (path === '/admin-portal') {
      return location.pathname === '/admin-portal';
    }
    return location.pathname.startsWith(path);
  };

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col md:flex-row">
      {/* Sidebar - Desktop */}
      <aside className="hidden md:flex flex-col w-64 bg-gdfa-navy text-slate-300 border-r border-slate-800 shrink-0 select-none">
        {/* Brand Header */}
        <div className="p-6 border-b border-white/10 flex items-center space-x-3">
          <div className="w-10 h-10 rounded-full bg-white p-1 shadow-sm flex items-center justify-center shrink-0">
            <img src="/logo.png" alt="GDFA Crest" className="w-full h-full object-contain" />
          </div>
          <div>
            <h2 className="font-heading font-black text-white text-base tracking-wide uppercase leading-tight">
              GDFA Portal
            </h2>
            <span className="text-[10px] text-gdfa-gold font-bold uppercase tracking-wider block">
              Management Suite
            </span>
          </div>
        </div>

        {/* Navigation Items */}
        <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
          {navItems
            .filter((item) => item.show)
            .map((item) => {
              const Icon = item.icon;
              const active = isActive(item.path);
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`flex items-center space-x-3 px-3.5 py-2.5 rounded-lg text-xs font-bold transition ${
                    active
                      ? 'bg-gdfa-red text-white shadow-sm'
                      : 'text-slate-300 hover:text-white hover:bg-white/10'
                  }`}
                >
                  <Icon size={16} className={active ? 'text-white' : 'text-slate-400'} />
                  <span>{item.label}</span>
                </Link>
              );
            })}
        </nav>

        {/* User Card & Logout Footer */}
        <div className="p-4 border-t border-white/10 bg-slate-950/40 space-y-3">
          <div className="flex items-center space-x-3">
            <div className="w-9 h-9 rounded-full bg-gdfa-red/20 text-gdfa-red border border-gdfa-red/30 flex items-center justify-center text-white font-bold text-xs uppercase">
              {user?.username?.slice(0, 2) || 'AD'}
            </div>
            <div className="truncate">
              <span className="text-xs font-bold text-white block truncate">
                {user?.username || 'Staff'}
              </span>
              <span className="text-[10px] font-bold text-gdfa-gold uppercase block truncate">
                {user?.role_display || user?.role}
              </span>
            </div>
          </div>

          <button
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-2 bg-slate-900 hover:bg-rose-950/60 hover:text-rose-300 text-slate-400 text-xs font-bold py-2 rounded-lg border border-slate-800 transition"
          >
            <LogOut size={13} />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Content Viewport */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Navbar */}
        <header className="bg-white border-b border-slate-200 h-16 flex items-center justify-between px-4 sm:px-8 shrink-0">
          <div className="flex items-center space-x-3">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="md:hidden p-2 rounded-lg text-slate-600 hover:bg-slate-100"
              aria-label="Toggle Navigation"
            >
              {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
            <span className="font-heading font-black text-gdfa-navy text-sm uppercase tracking-wide hidden sm:inline">
              Gwalior District Football Association • Administrative Console
            </span>
          </div>

          <div className="flex items-center space-x-4">
            <Link
              to="/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-gdfa-navy hover:text-gdfa-red bg-slate-100 px-3 py-1.5 rounded-lg border border-slate-200 transition"
            >
              <span>Public Website</span>
              <ExternalLink size={12} />
            </Link>
          </div>
        </header>

        {/* Mobile Sidebar Overlay */}
        {sidebarOpen && (
          <div className="md:hidden bg-gdfa-dark text-slate-300 p-4 border-b border-slate-800 space-y-1 animate-in slide-in-from-top">
            {navItems
              .filter((item) => item.show)
              .map((item) => {
                const Icon = item.icon;
                const active = isActive(item.path);
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    onClick={() => setSidebarOpen(false)}
                    className={`flex items-center space-x-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold ${
                      active ? 'bg-gdfa-accent text-white' : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    <Icon size={16} />
                    <span>{item.label}</span>
                  </Link>
                );
              })}
            <div className="pt-3 border-t border-slate-800">
              <button
                onClick={handleLogout}
                className="w-full flex items-center justify-center gap-2 bg-slate-900 text-rose-400 text-xs font-semibold py-2.5 rounded-lg"
              >
                <LogOut size={14} />
                <span>Sign Out</span>
              </button>
            </div>
          </div>
        )}

        {/* Main Body */}
        <main className="flex-1 p-4 sm:p-8 max-w-7xl w-full mx-auto overflow-y-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

