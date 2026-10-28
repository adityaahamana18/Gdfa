import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Lock, Mail, Shield, AlertCircle, ArrowRight, UserCheck, KeyRound } from 'lucide-react';

export const AdminLogin = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const { login, isAuthenticated } = useAuth();
  const navigate = useNavigate();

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

  const handleQuickMasterAdmin = () => {
    setEmail('admin@gwaliorfootball.org');
    setPassword('GdfaAdmin@2026');
  };

  return (
    <div className="min-h-screen bg-gdfa-dark flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white rounded-3xl shadow-2xl border border-slate-800 overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-gdfa-navy to-gdfa-blue p-8 text-center text-white space-y-3">
          <Link to="/" className="inline-block hover:scale-105 transition-transform">
            <div className="w-20 h-20 rounded-full bg-white p-2 shadow-xl mx-auto flex items-center justify-center border-2 border-white/40">
              <img src="/logo.png" alt="GDFA Crest" className="w-full h-full object-contain" />
            </div>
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

          {/* Master Admin Notice */}
          <div className="bg-blue-50 border border-blue-200 rounded-xl p-3 text-xs text-gdfa-blue flex items-start gap-2.5">
            <KeyRound size={16} className="shrink-0 mt-0.5 text-gdfa-accent" />
            <div>
              <span className="font-bold block">Primary Administrator Account</span>
              <span className="text-[11px] text-slate-600">
                Log in as the Primary Admin to manage the association portal and grant/revoke access to other staff.
              </span>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-bold uppercase text-slate-700 mb-1.5">
                Admin Email Address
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
              <span>{submitting ? 'Authenticating...' : 'Sign In as Primary Admin'}</span>
            </button>
          </form>

          {/* One-Click Master Admin Auto-Fill Button */}
          <div className="pt-2">
            <button
              type="button"
              onClick={handleQuickMasterAdmin}
              className="w-full bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold py-2.5 rounded-xl border border-slate-200 transition flex items-center justify-center gap-2"
            >
              <span>👑 Auto-Fill Master Admin Credentials</span>
            </button>
            <span className="text-[11px] text-slate-400 text-center block mt-1">
              admin@gwaliorfootball.org / GdfaAdmin@2026
            </span>
          </div>

          <div className="text-center pt-2 border-t border-slate-100">
            <Link to="/" className="text-xs font-bold text-slate-400 hover:text-gdfa-red transition">
              ← Return to GDFA Public Website
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};
