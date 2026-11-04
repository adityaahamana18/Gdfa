import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { authService } from '../api/client';
import { Lock, User, Shield, AlertCircle, Eye, EyeOff, KeyRound, CheckCircle2, ArrowLeft, RefreshCw } from 'lucide-react';

export const AdminLogin = () => {
  const [mode, setMode] = useState('login'); // 'login' | 'reset'
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [submitting, setSubmitting] = useState(false);

  // Reset form state
  const [resetUsername, setResetUsername] = useState('');
  const [securityKey, setSecurityKey] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showNewPassword, setShowNewPassword] = useState(false);

  const { login, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  if (isAuthenticated) {
    navigate('/admin-portal');
  }

  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccessMsg('');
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

  const handleResetSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccessMsg('');

    if (newPassword.length < 6) {
      setError('New password must be at least 6 characters.');
      return;
    }

    if (newPassword !== confirmPassword) {
      setError('Passwords do not match. Please verify and re-type.');
      return;
    }

    setSubmitting(true);

    try {
      const res = await authService.resetPassword({
        username: resetUsername,
        security_key: securityKey,
        new_password: newPassword,
        confirm_password: confirmPassword,
      });

      setSuccessMsg(res?.message || 'Password has been successfully reset! You can now sign in.');
      setUsername(resetUsername);
      setPassword('');
      setSecurityKey('');
      setNewPassword('');
      setConfirmPassword('');
      setTimeout(() => {
        setMode('login');
      }, 2000);
    } catch (err) {
      setError(err.message || 'Failed to reset password. Please check your Secretariat Recovery Key.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gdfa-dark flex items-center justify-center p-4 relative overflow-hidden">
      {/* Ambient stadium lighting */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,rgba(230,57,70,0.18)_0%,rgba(10,17,40,0.92)_50%,#060B1A_100%)] pointer-events-none" />
      <div className="absolute inset-0 bg-grid-pattern opacity-10 pointer-events-none" />

      <div className="max-w-md w-full bg-white rounded-3xl shadow-2xl border border-white/20 overflow-hidden relative z-10 transition-all duration-300">
        {/* Header */}
        <div className="bg-gradient-to-r from-gdfa-dark via-gdfa-navy to-gdfa-dark p-7 text-center text-white space-y-2.5 relative overflow-hidden">
          <div className="absolute -top-10 -right-10 w-40 h-40 bg-red-600/10 rounded-full blur-2xl pointer-events-none" />
          
          <Link to="/" className="inline-block hover:scale-105 transition-transform">
            <div className="w-18 h-18 rounded-full bg-white p-2 shadow-2xl mx-auto flex items-center justify-center ring-4 ring-white/10">
              <img src="/logo.png" alt="GDFA Crest" className="w-full h-full object-contain" />
            </div>
          </Link>
          <div>
            <h1 className="font-heading font-black text-xl sm:text-2xl tracking-wide uppercase">
              {mode === 'login' ? 'GDFA Portal Access' : 'Secretariat Password Reset'}
            </h1>
            <p className="text-xs text-gdfa-gold font-bold uppercase tracking-wider mt-0.5">
              Gwalior District Football Association
            </p>
          </div>
        </div>

        {/* Form Body */}
        <div className="p-7 space-y-5">
          {error && (
            <div className="bg-rose-50 border border-rose-200 text-gdfa-red p-3.5 rounded-xl text-xs flex items-center gap-2">
              <AlertCircle size={16} className="shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {successMsg && (
            <div className="bg-emerald-50 border border-emerald-200 text-emerald-700 p-3.5 rounded-xl text-xs flex items-center gap-2">
              <CheckCircle2 size={16} className="shrink-0 text-emerald-600" />
              <span>{successMsg}</span>
            </div>
          )}

          {mode === 'login' ? (
            /* ================= LOGIN MODE ================= */
            <>
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-3.5 text-xs text-slate-700 flex items-start gap-2.5">
                <KeyRound size={16} className="shrink-0 mt-0.5 text-gdfa-red" />
                <div>
                  <span className="font-bold block text-slate-900">Authorized Secretariat Staff</span>
                  <span className="text-[11px] text-slate-500 leading-relaxed block mt-0.5">
                    Sign in with your administrative username and password to manage competitions, news, and official records.
                  </span>
                </div>
              </div>

              <form onSubmit={handleLoginSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                    Username or Email
                  </label>
                  <div className="relative">
                    <User size={16} className="absolute left-3.5 top-3.5 text-slate-400" />
                    <input
                      type="text"
                      required
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                      placeholder="e.g. vinaykadam or staff@gwaliorfootball.org"
                      className="w-full bg-slate-50 border border-slate-200 text-xs rounded-xl pl-10 pr-4 py-3 outline-hidden focus:ring-2 focus:ring-gdfa-red transition"
                    />
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-700">
                      Password
                    </label>
                    <button
                      type="button"
                      onClick={() => {
                        setResetUsername(username);
                        setError('');
                        setSuccessMsg('');
                        setMode('reset');
                      }}
                      className="text-[11px] font-bold text-gdfa-navy hover:text-gdfa-red transition cursor-pointer"
                    >
                      Forgot Password?
                    </button>
                  </div>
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
                      className="absolute right-3.5 top-3.5 text-slate-400 hover:text-slate-600 transition"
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
            </>
          ) : (
            /* ================= RESET PASSWORD MODE ================= */
            <>
              <div className="bg-amber-50 border border-amber-200 rounded-xl p-3.5 text-xs text-amber-900 flex items-start gap-2.5">
                <RefreshCw size={16} className="shrink-0 mt-0.5 text-amber-600" />
                <div>
                  <span className="font-bold block text-amber-950">Administrative Self-Service Reset</span>
                  <span className="text-[11px] text-amber-800 leading-relaxed block mt-0.5">
                    Enter your registered administrator username or email, along with the designated Secretariat Security Master Key.
                  </span>
                </div>
              </div>

              <form onSubmit={handleResetSubmit} className="space-y-3.5">
                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-700 mb-1">
                    Username or Registered Email
                  </label>
                  <div className="relative">
                    <User size={15} className="absolute left-3.5 top-3 text-slate-400" />
                    <input
                      type="text"
                      required
                      value={resetUsername}
                      onChange={(e) => setResetUsername(e.target.value)}
                      placeholder="e.g. vinaykadam or email address"
                      className="w-full bg-slate-50 border border-slate-200 text-xs rounded-xl pl-9 pr-3 py-2.5 outline-hidden focus:ring-2 focus:ring-gdfa-red transition"
                    />
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-700">
                      Secretariat Security Key
                    </label>
                    <span className="text-[10px] font-mono text-slate-400">
                      Master Key: GDFA@GWL2026
                    </span>
                  </div>
                  <div className="relative">
                    <KeyRound size={15} className="absolute left-3.5 top-3 text-amber-600" />
                    <input
                      type="password"
                      required
                      value={securityKey}
                      onChange={(e) => setSecurityKey(e.target.value)}
                      placeholder="Enter GDFA Secretariat Security Key"
                      className="w-full bg-slate-50 border border-slate-200 text-xs rounded-xl pl-9 pr-3 py-2.5 outline-hidden focus:ring-2 focus:ring-gdfa-red transition"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-700 mb-1">
                    New Password (min. 6 chars)
                  </label>
                  <div className="relative">
                    <Lock size={15} className="absolute left-3.5 top-3 text-slate-400" />
                    <input
                      type={showNewPassword ? 'text' : 'password'}
                      required
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                      placeholder="Enter new password"
                      className="w-full bg-slate-50 border border-slate-200 text-xs rounded-xl pl-9 pr-9 py-2.5 outline-hidden focus:ring-2 focus:ring-gdfa-red transition"
                    />
                    <button
                      type="button"
                      onClick={() => setShowNewPassword(!showNewPassword)}
                      className="absolute right-3 top-3 text-slate-400 hover:text-slate-600 transition"
                      aria-label="Toggle password"
                    >
                      {showNewPassword ? <EyeOff size={15} /> : <Eye size={15} />}
                    </button>
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-700 mb-1">
                    Confirm New Password
                  </label>
                  <div className="relative">
                    <Lock size={15} className="absolute left-3.5 top-3 text-slate-400" />
                    <input
                      type={showNewPassword ? 'text' : 'password'}
                      required
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      placeholder="Re-type new password"
                      className="w-full bg-slate-50 border border-slate-200 text-xs rounded-xl pl-9 pr-3 py-2.5 outline-hidden focus:ring-2 focus:ring-gdfa-red transition"
                    />
                  </div>
                </div>

                <div className="pt-1.5 space-y-2">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full bg-gdfa-red hover:bg-gdfa-crimson text-white text-xs font-black uppercase tracking-wider py-3 rounded-xl shadow-md transition disabled:opacity-50 flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <RefreshCw size={14} className={submitting ? 'animate-spin' : ''} />
                    <span>{submitting ? 'Updating Password...' : 'Reset & Update Password'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setError('');
                      setSuccessMsg('');
                      setMode('login');
                    }}
                    className="w-full bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold py-2.5 rounded-xl transition flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <ArrowLeft size={14} />
                    <span>Back to Portal Sign In</span>
                  </button>
                </div>
              </form>
            </>
          )}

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