import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { authService } from '../api/client';
import { 
  Lock, User, Shield, AlertCircle, Eye, EyeOff, KeyRound, 
  CheckCircle2, ArrowLeft, RefreshCw, Send, Mail, Sparkles 
} from 'lucide-react';

export const AdminLogin = () => {
  const [mode, setMode] = useState('login'); // 'login' | 'otp' | 'security_key'
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [submitting, setSubmitting] = useState(false);

  // OTP Reset State
  const [otpStep, setOtpStep] = useState(1); // 1 = Request OTP, 2 = Verify OTP & Reset
  const [resetUsername, setResetUsername] = useState('');
  const [otpCode, setOtpCode] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [maskedEmail, setMaskedEmail] = useState('');
  const [otpPreview, setOtpPreview] = useState('');
  const [countdown, setCountdown] = useState(0);

  // Security Master Key Recovery State
  const [securityKey, setSecurityKey] = useState('');

  const { login, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  if (isAuthenticated) {
    navigate('/admin-portal');
  }

  // Timer for OTP resend cooldown
  useEffect(() => {
    if (countdown <= 0) return;
    const timer = setInterval(() => {
      setCountdown((prev) => prev - 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [countdown]);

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

  const handleRequestOtp = async (e) => {
    if (e) e.preventDefault();
    setError('');
    setSuccessMsg('');

    if (!resetUsername.trim()) {
      setError('Please enter your administrative username or registered email.');
      return;
    }

    setSubmitting(true);

    try {
      const res = await authService.requestOtp(resetUsername.trim());
      setMaskedEmail(res?.masked_email || '');
      setOtpPreview(res?.otp_preview || '');
      setSuccessMsg(res?.message || 'A 6-digit OTP has been dispatched.');
      setOtpStep(2);
      setCountdown(60); // 60s cooldown
    } catch (err) {
      setError(err.message || 'Failed to generate OTP. Please verify your username or email.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleVerifyOtpReset = async (e) => {
    e.preventDefault();
    setError('');
    setSuccessMsg('');

    if (!otpCode.trim() || otpCode.trim().length < 6) {
      setError('Please enter the 6-digit OTP code.');
      return;
    }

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
      const res = await authService.verifyOtpReset({
        username: resetUsername.trim(),
        otp: otpCode.trim(),
        new_password: newPassword,
        confirm_password: confirmPassword,
      });

      setSuccessMsg(res?.message || 'Password reset successfully! Redirecting to sign in...');
      setUsername(resetUsername.trim());
      setPassword('');
      setOtpCode('');
      setNewPassword('');
      setConfirmPassword('');
      setOtpStep(1);

      setTimeout(() => {
        setMode('login');
      }, 2000);
    } catch (err) {
      setError(err.message || 'OTP verification failed. Please re-check code or resend OTP.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleSecurityKeyReset = async (e) => {
    e.preventDefault();
    setError('');
    setSuccessMsg('');

    if (newPassword.length < 6) {
      setError('New password must be at least 6 characters.');
      return;
    }

    if (newPassword !== confirmPassword) {
      setError('Passwords do not match. Please verify.');
      return;
    }

    setSubmitting(true);

    try {
      const res = await authService.resetPassword({
        username: resetUsername.trim(),
        security_key: securityKey.trim(),
        new_password: newPassword,
        confirm_password: confirmPassword,
      });

      setSuccessMsg(res?.message || 'Password reset successfully! Redirecting...');
      setUsername(resetUsername.trim());
      setPassword('');
      setSecurityKey('');
      setNewPassword('');
      setConfirmPassword('');

      setTimeout(() => {
        setMode('login');
      }, 2000);
    } catch (err) {
      setError(err.message || 'Invalid Secretariat Recovery Key.');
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

          {mode === 'login' && (
            /* ================= 1. LOGIN MODE ================= */
            <>
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-3.5 text-xs text-slate-700 flex items-start gap-2.5">
                <KeyRound size={16} className="shrink-0 mt-0.5 text-gdfa-red" />
                <div>
                  <span className="font-bold block text-slate-900">Authorized Secretariat Staff</span>
                  <span className="text-[11px] text-slate-500 leading-relaxed block mt-0.5">
                    Sign in with your administrative credentials to manage competitions, news, and official records.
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
                        setOtpStep(1);
                        setMode('otp');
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
                      className="absolute right-3.5 top-3.5 text-slate-400 hover:text-slate-600 transition cursor-pointer"
                      aria-label="Toggle password visibility"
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
          )}

          {mode === 'otp' && otpStep === 1 && (
            /* ================= 2. OTP STEP 1: REQUEST OTP ================= */
            <>
              <div className="bg-blue-50 border border-blue-200 rounded-xl p-3.5 text-xs text-blue-900 flex items-start gap-2.5">
                <Mail size={16} className="shrink-0 mt-0.5 text-blue-600" />
                <div>
                  <span className="font-bold block text-blue-950">Password Reset via 6-Digit OTP</span>
                  <span className="text-[11px] text-blue-800 leading-relaxed block mt-0.5">
                    Enter your administrative username or registered email. We will generate and send a 6-digit verification code.
                  </span>
                </div>
              </div>

              <form onSubmit={handleRequestOtp} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                    Username or Registered Email
                  </label>
                  <div className="relative">
                    <User size={16} className="absolute left-3.5 top-3.5 text-slate-400" />
                    <input
                      type="text"
                      required
                      value={resetUsername}
                      onChange={(e) => setResetUsername(e.target.value)}
                      placeholder="e.g. vinaykadam or adityaahamana"
                      className="w-full bg-slate-50 border border-slate-200 text-xs rounded-xl pl-10 pr-4 py-3 outline-hidden focus:ring-2 focus:ring-gdfa-red transition"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full bg-gdfa-red hover:bg-gdfa-crimson text-white text-xs font-black uppercase tracking-wider py-3.5 rounded-xl shadow-md transition disabled:opacity-50 flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Send size={15} />
                  <span>{submitting ? 'Generating OTP...' : 'Send 6-Digit OTP Code'}</span>
                </button>

                <div className="flex items-center justify-between pt-1">
                  <button
                    type="button"
                    onClick={() => {
                      setError('');
                      setSuccessMsg('');
                      setMode('security_key');
                    }}
                    className="text-[11px] font-bold text-amber-700 hover:text-amber-800 underline transition cursor-pointer"
                  >
                    Or reset via Secretariat Master Key
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setError('');
                      setSuccessMsg('');
                      setMode('login');
                    }}
                    className="text-[11px] font-bold text-slate-600 hover:text-slate-800 transition flex items-center gap-1 cursor-pointer"
                  >
                    <ArrowLeft size={12} />
                    <span>Back to Sign In</span>
                  </button>
                </div>
              </form>
            </>
          )}

          {mode === 'otp' && otpStep === 2 && (
            /* ================= 3. OTP STEP 2: VERIFY OTP & SET PASSWORD ================= */
            <>
              <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-3.5 text-xs text-emerald-900 space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="font-bold flex items-center gap-1.5 text-emerald-950">
                    <CheckCircle2 size={15} className="text-emerald-600" />
                    <span>OTP Sent Successfully!</span>
                  </span>
                  <button
                    type="button"
                    onClick={() => setOtpStep(1)}
                    className="text-[10px] font-bold text-emerald-700 underline cursor-pointer"
                  >
                    Change User
                  </button>
                </div>
                <p className="text-[11px] text-emerald-800">
                  Target Account: <strong>{resetUsername}</strong> {maskedEmail && `(${maskedEmail})`}
                </p>
                {otpPreview && (
                  <div className="mt-2 p-2 bg-white/80 rounded-lg border border-emerald-300 flex items-center justify-between">
                    <div>
                      <span className="text-[10px] text-slate-500 uppercase font-bold block">Generated OTP (Code):</span>
                      <span className="font-mono text-sm font-black text-gdfa-navy tracking-widest">{otpPreview}</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => setOtpCode(otpPreview)}
                      className="text-[10px] font-bold bg-emerald-600 text-white px-2 py-1 rounded-md hover:bg-emerald-700 cursor-pointer"
                    >
                      Auto-Fill
                    </button>
                  </div>
                )}
              </div>

              <form onSubmit={handleVerifyOtpReset} className="space-y-3.5">
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-700">
                      Enter 6-Digit OTP
                    </label>
                    <span className="text-[10px] font-mono text-slate-400">
                      Valid 10 mins (Emergency Key: GDFA@GWL2026)
                    </span>
                  </div>
                  <div className="relative">
                    <KeyRound size={15} className="absolute left-3.5 top-3 text-emerald-600" />
                    <input
                      type="text"
                      required
                      maxLength={12}
                      value={otpCode}
                      onChange={(e) => setOtpCode(e.target.value)}
                      placeholder="e.g. 583921"
                      className="w-full bg-slate-50 border border-slate-200 text-xs rounded-xl pl-9 pr-3 py-2.5 outline-hidden focus:ring-2 focus:ring-emerald-500 font-mono tracking-wider font-bold transition"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-700 mb-1">
                    New Password (min. 6 characters)
                  </label>
                  <div className="relative">
                    <Lock size={15} className="absolute left-3.5 top-3 text-slate-400" />
                    <input
                      type={showNewPassword ? 'text' : 'password'}
                      required
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                      placeholder="Enter your new password"
                      className="w-full bg-slate-50 border border-slate-200 text-xs rounded-xl pl-9 pr-9 py-2.5 outline-hidden focus:ring-2 focus:ring-gdfa-red transition"
                    />
                    <button
                      type="button"
                      onClick={() => setShowNewPassword(!showNewPassword)}
                      className="absolute right-3 top-3 text-slate-400 hover:text-slate-600 transition cursor-pointer"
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
                      placeholder="Re-type your new password"
                      className="w-full bg-slate-50 border border-slate-200 text-xs rounded-xl pl-9 pr-3 py-2.5 outline-hidden focus:ring-2 focus:ring-gdfa-red transition"
                    />
                  </div>
                </div>

                <div className="pt-1.5 space-y-2">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-black uppercase tracking-wider py-3 rounded-xl shadow-md transition disabled:opacity-50 flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <RefreshCw size={14} className={submitting ? 'animate-spin' : ''} />
                    <span>{submitting ? 'Verifying OTP & Updating...' : 'Verify OTP & Reset Password'}</span>
                  </button>

                  <div className="flex items-center justify-between text-xs pt-1">
                    <button
                      type="button"
                      disabled={countdown > 0 || submitting}
                      onClick={handleRequestOtp}
                      className="text-[11px] font-bold text-gdfa-navy hover:text-gdfa-red disabled:text-slate-400 transition cursor-pointer"
                    >
                      {countdown > 0 ? `Resend OTP in ${countdown}s` : 'Resend OTP Code'}
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setError('');
                        setSuccessMsg('');
                        setMode('login');
                      }}
                      className="text-[11px] font-bold text-slate-600 hover:text-slate-900 transition flex items-center gap-1 cursor-pointer"
                    >
                      <ArrowLeft size={12} />
                      <span>Back to Sign In</span>
                    </button>
                  </div>
                </div>
              </form>
            </>
          )}

          {mode === 'security_key' && (
            /* ================= 4. EMERGENCY MASTER KEY RECOVERY ================= */
            <>
              <div className="bg-amber-50 border border-amber-200 rounded-xl p-3.5 text-xs text-amber-900 flex items-start gap-2.5">
                <Sparkles size={16} className="shrink-0 mt-0.5 text-amber-600" />
                <div>
                  <span className="font-bold block text-amber-950">Secretariat Master Key Override</span>
                  <span className="text-[11px] text-amber-800 leading-relaxed block mt-0.5">
                    Direct administrative reset using the designated Secretariat Master Key (Default: GDFA@GWL2026).
                  </span>
                </div>
              </div>

              <form onSubmit={handleSecurityKeyReset} className="space-y-3.5">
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
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-700 mb-1">
                    Secretariat Master Security Key
                  </label>
                  <div className="relative">
                    <KeyRound size={15} className="absolute left-3.5 top-3 text-amber-600" />
                    <input
                      type="password"
                      required
                      value={securityKey}
                      onChange={(e) => setSecurityKey(e.target.value)}
                      placeholder="Enter GDFA Master Security Key"
                      className="w-full bg-slate-50 border border-slate-200 text-xs rounded-xl pl-9 pr-3 py-2.5 outline-hidden focus:ring-2 focus:ring-gdfa-red transition"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-700 mb-1">
                    New Password (min. 6 characters)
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
                      className="absolute right-3 top-3 text-slate-400 hover:text-slate-600 transition cursor-pointer"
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
                    <span>{submitting ? 'Resetting Password...' : 'Reset & Update Password'}</span>
                  </button>

                  <div className="flex items-center justify-between text-xs pt-1">
                    <button
                      type="button"
                      onClick={() => {
                        setError('');
                        setSuccessMsg('');
                        setMode('otp');
                        setOtpStep(1);
                      }}
                      className="text-[11px] font-bold text-blue-700 hover:text-blue-800 underline transition cursor-pointer"
                    >
                      Switch to 6-Digit OTP Reset
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setError('');
                        setSuccessMsg('');
                        setMode('login');
                      }}
                      className="text-[11px] font-bold text-slate-600 hover:text-slate-900 transition flex items-center gap-1 cursor-pointer"
                    >
                      <ArrowLeft size={12} />
                      <span>Back to Sign In</span>
                    </button>
                  </div>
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
