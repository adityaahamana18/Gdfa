import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Lock, User, Shield, AlertCircle, Eye, EyeOff, KeyRound } from 'lucide-react';
import { SEO } from '../components/common/SEO';

export const AdminLogin = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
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
      await login(username, password);
      navigate('/admin-portal');
    } catch (err) {
      setError(err.message || 'Invalid administrative credentials. Please verify and retry.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gdfa-dark flex items-center justify-center p-4 relative overflow-hidden">
      <SEO
        title="Admin Portal Login | GDFA"
        description="Administrative portal login for Gwalior District Football Association officials."
        noindex={true}
      />
      {/* Ambient stadium lighting */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,rgba(230,57,70,0.18)_0%,rgba(10,17,40,0.92)_50%,#060B1A_100%)] pointer-events-none" />
      <div className="absolute inset-0 bg-grid-pattern opacity-10 pointer-events-none" />

      <div className="max-w-md w-full bg-white rounded-3xl shadow-2xl border border-white/20 overflow-hidden relative z-10">
        {/* Header */}
        <div className="bg-gradient-to-r from-gdfa-dark via-gdfa-navy to-gdfa-dark p-8 text-center text-white space-y-3 relative overflow-hidden">
          <div className="absolute -top-10 -right-10 w-40 h-40 bg-red-600/10 rounded-full blur-2xl pointer-events-none" />
          
          <Link to="/" className="inline-block hover:scale-105 transition-transform">
            <div className="w-20 h-20 rounded-full bg-white p-2 shadow-2xl mx-auto flex items-center justify-center ring-4 ring-white/10">
              <img src="/logo.png" alt="GDFA Crest" className="w-full h-full object-contain" />
            </div>
          </Link>
          <div>
            <h1 className="font-heading font-black text-2xl tracking-wide uppercase">
              GDFA Portal Access
            </h1>
            <p className="text-xs text-gdfa-gold font-bold uppercase tracking-wider mt-0.5">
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

          <div className="bg-slate-50 border border-slate-200 rounded-xl p-3.5 text-xs text-slate-700 flex items-start gap-2.5">
            <KeyRound size={16} className="shrink-0 mt-0.5 text-gdfa-red" />
            <div>
              <span className="font-bold block text-slate-900">Authorized Secretariat Staff</span>
              <span className="text-[11px] text-slate-500 leading-relaxed block mt-0.5">
                Sign in with your designated GDFA administrative username and password to manage competitions, news, and enquiries.
              </span>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                Username
              </label>
              <div className="relative">
                <User size={16} className="absolute left-3.5 top-3.5 text-slate-400" />
                <input
                  type="text"
                  required
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="Enter your username"
                  className="w-full bg-slate-50 border border-slate-200 text-xs rounded-xl pl-10 pr-4 py-3 outline-hidden focus:ring-2 focus:ring-gdfa-red transition"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                Password
              </label>
              <div className="relative">
                <Lock size={16} className="absolute left-3.5 top-3.5 text-slate-400" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className="w-full bg-slate-50 border border-slate-200 text-xs rounded-xl pl-10 pr-10 py-3 outline-hidden focus:ring-2 focus:ring-gdfa-red transition"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-3.5 text-slate-400 hover:text-slate-600 transition cursor-pointer"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full bg-gdfa-navy hover:bg-gdfa-blue text-white text-xs font-black uppercase tracking-wider py-3.5 rounded-xl shadow-md transition disabled:opacity-50 flex items-center justify-center gap-2 mt-2 cursor-pointer"
            >
              <Shield size={15} />
              <span>{submitting ? 'Authenticating...' : 'Sign In to Secretariat Portal'}</span>
            </button>
          </form>

          <div className="text-center pt-3 border-t border-slate-100">
            <Link to="/" className="text-xs font-bold text-slate-500 hover:text-gdfa-red transition inline-flex items-center gap-1">
              <span>← Return to GDFA Public Website</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};
