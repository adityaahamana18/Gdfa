import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Lock, Mail, Shield, AlertCircle, ArrowRight, UserCheck } from 'lucide-react';

export const AdminLogin = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const { login, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  // If already logged in, redirect
  if (isAuthenticated) {
    navigate('/admin-portal');
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);

    try {
      await login(email, password);
      navigate('/admin-portal');
    } catch (err) {
      setError(err.message || 'Invalid administrative credentials.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleQuickLogin = (quickEmail, quickPwd) => {
    setEmail(quickEmail);
    setPassword(quickPwd);
  };

  return (
    <div className="min-h-screen bg-gdfa-dark flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white rounded-3xl shadow-2xl border border-slate-800 overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-gdfa-navy to-gdfa-blue p-8 text-center text-white space-y-3">
          <Link to="/" className="inline-block hover:scale-105 transition-transform">
            <img src="/logo.svg" alt="GDFA Crest" className="w-16 h-16 mx-auto object-contain" />
          </Link>
          <div>
            <h1 className="font-heading font-black text-2xl tracking-wide uppercase">
              GDFA Portal Access
            </h1>
            <p className="text-xs text-gdfa-gold font-semibold uppercase tracking-wider mt-0.5">
              Gwalior District Football Association
            </p>
          </div>
        </div>

        {/* Form Body */}
        <div className="p-8 space-y-6">
          {error && (
            <div className="bg-rose-50 border border-rose-200 text-gdfa-red p-3.5 rounded-xl text-xs flex items-center gap-2">
              <AlertCircle size={16} className="shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-bold uppercase text-slate-700 mb-1.5">
                Staff Email Address
              </label>
              <div className="relative">
                <Mail size={16} className="absolute left-3.5 top-3.5 text-slate-400" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@gwaliorfootball.org"
                  className="w-full bg-slate-50 border border-slate-200 text-xs rounded-xl pl-10 pr-4 py-3 outline-hidden focus:ring-2 focus:ring-gdfa-accent"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase text-slate-700 mb-1.5">
                Password
              </label>
              <div className="relative">
                <Lock size={16} className="absolute left-3.5 top-3.5 text-slate-400" />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••••••"
                  className="w-full bg-slate-50 border border-slate-200 text-xs rounded-xl pl-10 pr-4 py-3 outline-hidden focus:ring-2 focus:ring-gdfa-accent"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full bg-gdfa-navy hover:bg-gdfa-blue text-white text-xs font-bold uppercase tracking-wider py-3.5 rounded-xl shadow-md transition disabled:opacity-50 flex items-center justify-center gap-2 mt-2"
            >
              <Shield size={15} />
              <span>{submitting ? 'Authenticating...' : 'Sign In to Management Portal'}</span>
            </button>
          </form>

          {/* Quick Demo Credentials Panel */}
          <div className="pt-4 border-t border-slate-100">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block mb-2 text-center">
              Quick Role Test Logins (Demo Data)
            </span>
            <div className="grid grid-cols-2 gap-2 text-[11px]">
              <button
                type="button"
                onClick={() => handleQuickLogin('admin@gwaliorfootball.org', 'GdfaAdmin@2026')}
                className="bg-slate-100 hover:bg-slate-200 text-slate-800 p-2 rounded-lg font-semibold text-left transition truncate"
              >
                👑 Super Admin
              </button>
              <button
                type="button"
                onClick={() => handleQuickLogin('editor@gwaliorfootball.org', 'EditorPass@2026')}
                className="bg-slate-100 hover:bg-slate-200 text-slate-800 p-2 rounded-lg font-semibold text-left transition truncate"
              >
                ✍️ Content Editor
              </button>
              <button
                type="button"
                onClick={() => handleQuickLogin('competitions@gwaliorfootball.org', 'CompManager@2026')}
                className="bg-slate-100 hover:bg-slate-200 text-slate-800 p-2 rounded-lg font-semibold text-left transition truncate"
              >
                ⚽ Competition Lead
              </button>
              <button
                type="button"
                onClick={() => handleQuickLogin('auditor@gwaliorfootball.org', 'AuditorPass@2026')}
                className="bg-slate-100 hover:bg-slate-200 text-slate-800 p-2 rounded-lg font-semibold text-left transition truncate"
              >
                👁️ Auditor / Viewer
              </button>
            </div>
          </div>

          <div className="text-center pt-2">
            <Link to="/" className="text-xs font-bold text-slate-400 hover:text-gdfa-red transition">
              ← Return to GDFA Public Website
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};
