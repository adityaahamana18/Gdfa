import React, { useState } from 'react';
import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { authService } from '../api/client';
import { 
  LayoutDashboard, Sliders, Newspaper, Trophy, Users2, ShieldAlert, 
  FolderDown, MessageSquareText, Settings, UserCog, History, LogOut, 
  Menu, X, ExternalLink, ShieldCheck, ChevronRight, KeyRound, Lock, Eye, EyeOff, CheckCircle2, AlertCircle
} from 'lucide-react';
import { Badge } from '../components/common/Badge';
import { Modal } from '../components/common/Modal';
import { SEO } from '../components/common/SEO';

export const AdminLayout = () => {
  const { user, logout, isSuperAdmin, canManageContent, canManageCompetitions, canManageCommittee } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  // Change Password state
  const [changePassOpen, setChangePassOpen] = useState(false);
  const [oldPassword, setOldPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [passError, setPassError] = useState('');
  const [passSuccess, setPassSuccess] = useState('');
  const [passLoading, setPassLoading] = useState(false);

  const handleLogout = async () => {
    await logout();
    navigate('/admin-portal/login');
  };

  const handleChangePassword = async (e) => {
    e.preventDefault();
    setPassError('');
    setPassSuccess('');

    if (newPassword.length < 6) {
      setPassError('New password must be at least 6 characters.');
      return;
    }

    if (newPassword !== confirmPassword) {
      setPassError('New passwords do not match. Please verify.');
      return;
    }

    setPassLoading(true);

    try {
      const res = await authService.changePassword({
        old_password: oldPassword,
        new_password: newPassword,
        confirm_password: confirmPassword,
      });

      setPassSuccess(res?.message || 'Password changed successfully!');
      setOldPassword('');
      setNewPassword('');
      setConfirmPassword('');
      setTimeout(() => {
        setChangePassOpen(false);
        setPassSuccess('');
      }, 1800);
    } catch (err) {
      setPassError(err.message || 'Failed to change password. Please verify your current password.');
    } finally {
      setPassLoading(false);
    }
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
      <SEO
        title="Admin Control Center | GDFA"
        description="Administrative management portal for Gwalior District Football Association officials."
        noindex={true}
      />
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

          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={() => {
                setPassError('');
                setPassSuccess('');
                setChangePassOpen(true);
              }}
              className="flex items-center justify-center gap-1.5 bg-slate-900 hover:bg-slate-800 text-slate-300 text-[11px] font-bold py-2 px-2 rounded-lg border border-slate-800 transition cursor-pointer"
              title="Change Account Password"
            >
              <KeyRound size={12} className="text-gdfa-gold" />
              <span>Password</span>
            </button>
            <button
              onClick={handleLogout}
              className="flex items-center justify-center gap-1.5 bg-slate-900 hover:bg-rose-950/60 hover:text-rose-300 text-slate-400 text-[11px] font-bold py-2 px-2 rounded-lg border border-slate-800 transition cursor-pointer"
            >
              <LogOut size={12} />
              <span>Sign Out</span>
            </button>
          </div>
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
            <div className="pt-3 border-t border-slate-800 grid grid-cols-2 gap-2">
              <button
                onClick={() => {
                  setSidebarOpen(false);
                  setPassError('');
                  setPassSuccess('');
                  setChangePassOpen(true);
                }}
                className="flex items-center justify-center gap-1.5 bg-slate-900 text-amber-300 text-xs font-semibold py-2.5 rounded-lg"
              >
                <KeyRound size={14} />
                <span>Password</span>
              </button>
              <button
                onClick={handleLogout}
                className="flex items-center justify-center gap-1.5 bg-slate-900 text-rose-400 text-xs font-semibold py-2.5 rounded-lg"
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

      {/* In-Portal Change Password Modal */}
      <Modal
        isOpen={changePassOpen}
        onClose={() => setChangePassOpen(false)}
        title="Change Secretariat Account Password"
        maxWidth="max-w-md"
      >
        <form onSubmit={handleChangePassword} className="space-y-4">
          {passError && (
            <div className="bg-rose-50 border border-rose-200 text-gdfa-red p-3 rounded-xl text-xs flex items-center gap-2">
              <AlertCircle size={15} className="shrink-0" />
              <span>{passError}</span>
            </div>
          )}

          {passSuccess && (
            <div className="bg-emerald-50 border border-emerald-200 text-emerald-700 p-3 rounded-xl text-xs flex items-center gap-2">
              <CheckCircle2 size={15} className="shrink-0 text-emerald-600" />
              <span>{passSuccess}</span>
            </div>
          )}

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
              Current Password
            </label>
            <div className="relative">
              <Lock size={15} className="absolute left-3.5 top-3 text-slate-400" />
              <input
                type={showPassword ? 'text' : 'password'}
                required
                value={oldPassword}
                onChange={(e) => setOldPassword(e.target.value)}
                placeholder="Enter current password"
                className="w-full bg-slate-50 border border-slate-200 text-xs rounded-xl pl-9 pr-9 py-2.5 outline-hidden focus:ring-2 focus:ring-gdfa-red transition"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-3 text-slate-400 hover:text-slate-600 transition cursor-pointer"
                aria-label="Toggle password visibility"
              >
                {showPassword ? <EyeOff size={15} /> : <Eye size={15} />}
              </button>
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
              New Password (min. 6 characters)
            </label>
            <div className="relative">
              <Lock size={15} className="absolute left-3.5 top-3 text-slate-400" />
              <input
                type={showPassword ? 'text' : 'password'}
                required
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                placeholder="Enter new password"
                className="w-full bg-slate-50 border border-slate-200 text-xs rounded-xl pl-9 pr-3 py-2.5 outline-hidden focus:ring-2 focus:ring-gdfa-red transition"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
              Confirm New Password
            </label>
            <div className="relative">
              <Lock size={15} className="absolute left-3.5 top-3 text-slate-400" />
              <input
                type={showPassword ? 'text' : 'password'}
                required
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Re-type new password"
                className="w-full bg-slate-50 border border-slate-200 text-xs rounded-xl pl-9 pr-3 py-2.5 outline-hidden focus:ring-2 focus:ring-gdfa-red transition"
              />
            </div>
          </div>

          <div className="pt-2 flex justify-end gap-2 border-t border-slate-100">
            <button
              type="button"
              onClick={() => setChangePassOpen(false)}
              className="px-4 py-2 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-100 transition cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={passLoading}
              className="px-5 py-2 rounded-xl text-xs font-black uppercase tracking-wider bg-gdfa-navy hover:bg-gdfa-blue text-white shadow-md transition disabled:opacity-50 cursor-pointer"
            >
              {passLoading ? 'Updating...' : 'Update Password'}
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

