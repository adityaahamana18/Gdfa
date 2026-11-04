import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { enquiryService } from '../api/client';
import { Shield, Send, CheckCircle2, AlertCircle, ArrowRight } from 'lucide-react';
import { SEO } from '../components/common/SEO';

export const GetInvolved = () => {
  const [formData, setFormData] = useState({
    enquiry_type: 'TRIALS_REGISTRATION',
    full_name: '',
    email: '',
    phone: '',
    club_or_organization: '',
    subject: '',
    message: '',
    honeypot: '',
  });

  const [submitting, setSubmitting] = useState(false);
  const [submittedRef, setSubmittedRef] = useState(null);
  const [error, setError] = useState('');

  const programOptions = [
    { value: 'TRIALS_REGISTRATION', label: 'Youth Trials & Talent Hunt' },
    { value: 'CLUB_AFFILIATION', label: 'Club Affiliation & Charter' },
    { value: 'TOURNAMENT_ENTRY', label: 'Tournament & League Entry' },
    { value: 'COACH_REFEREE', label: 'Coaching & Referee Clinics' },
    { value: 'VOLUNTEER', label: 'Volunteer & Match-Day Support' },
    { value: 'GENERAL_CONTACT', label: 'General Football Inquiry' },
  ];

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError('');

    try {
      const selectedProgramLabel = programOptions.find((p) => p.value === formData.enquiry_type)?.label || 'Application';
      const { honeypot, ...cleanData } = formData;
      const payload = {
        ...cleanData,
        subject: formData.subject.trim() || `${selectedProgramLabel} Application`,
      };
      if (honeypot) {
        payload.honeypot = honeypot;
      }

      const res = await enquiryService.submitEnquiry(payload);
      setSubmittedRef(`GDFA-ENQ-${res?.id || Math.floor(1000 + Math.random() * 9000)}`);
      setFormData({
        enquiry_type: 'TRIALS_REGISTRATION',
        full_name: '',
        email: '',
        phone: '',
        club_or_organization: '',
        subject: '',
        message: '',
        honeypot: '',
      });
    } catch (err) {
      setError(err?.message || 'Failed to submit application. Please verify all fields.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-6 sm:space-y-12 pb-16">
      <SEO
        title="Player Trials, Club Registration & Affiliation | GDFA"
        description="Register for youth football trials, apply for club affiliation, or sign up for coach and referee seminars with Gwalior District Football Association."
        canonical="https://www.gdfa.in/get-involved"
        breadcrumbs={[
          { name: "Home", url: "/" },
          { name: "Get Involved", url: "/get-involved" }
        ]}
        keywords="Football Trials Gwalior, GDFA Player Registration, Club Affiliation Application, Referee Clinic Registration, Youth Football Academy Entry"
      />
      {/* Header Banner */}
      <section className="bg-gdfa-navy text-white py-10 sm:py-16 px-3.5 sm:px-6 lg:px-8 border-b-4 border-gdfa-red relative overflow-hidden">
        {/* Subtle background photo with high-contrast overlay */}
        <div className="absolute inset-0 pointer-events-none opacity-20">
          <img
            src="/images/gdfa-flag-parade.jpg"
            alt=""
            className="w-full h-full object-cover object-center filter blur-xs"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-gdfa-navy via-slate-900/95 to-gdfa-navy/95 pointer-events-none" />

        <div className="max-w-5xl mx-auto space-y-3 relative z-10 text-center sm:text-left">
          <div className="flex items-center justify-center sm:justify-start space-x-2 text-[11px] sm:text-xs font-extrabold uppercase tracking-widest text-gdfa-gold">
            <Link to="/" className="hover:text-white transition">Home</Link>
            <span>/</span>
            <span className="text-white">Get Involved</span>
          </div>
          <h1 className="font-heading font-black text-2xl xs:text-3xl sm:text-4xl lg:text-5xl text-white tracking-tight">
            Get Involved in Gwalior Football
          </h1>
          <p className="text-slate-200 text-xs sm:text-base max-w-2xl leading-relaxed font-normal">
            Register your club, apply for youth scouting trials, enrol in referee courses, or join official district football programs.
          </p>
        </div>
      </section>

      {/* Main Content Area */}
      <div className="max-w-3xl mx-auto px-3.5 sm:px-6 lg:px-8">
        <div className="bg-white rounded-2xl sm:rounded-3xl p-4 sm:p-10 border border-slate-200 shadow-sm">
          <div className="pb-5 border-b border-slate-100 mb-6">
            <div className="inline-flex items-center gap-2 text-xs font-bold text-gdfa-red uppercase tracking-wider mb-1">
              <Shield size={14} />
              <span>Official Registration Form</span>
            </div>
            <h2 className="font-heading font-black text-2xl text-gdfa-navy">
              Application & Participation Form
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 mt-1">
              Please enter your details below. All submissions are directly recorded in the GDFA administrative registry.
            </p>
          </div>

          {submittedRef ? (
            <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-6 sm:p-10 text-center space-y-4">
              <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 mx-auto flex items-center justify-center shadow-xs">
                <CheckCircle2 size={36} />
              </div>
              <h3 className="font-heading font-black text-2xl text-emerald-950">
                Application Submitted Successfully
              </h3>
              <p className="text-xs sm:text-sm text-emerald-800 max-w-md mx-auto leading-relaxed">
                Your application has been received by the secretariat. Our administrative desk will review your details and connect with you.
              </p>
              <div className="inline-block bg-white border border-emerald-300 rounded-xl px-5 py-2.5 font-mono text-xs sm:text-sm font-bold text-emerald-900 shadow-xs">
                Application Ref: {submittedRef}
              </div>
              <div className="pt-3">
                <button
                  type="button"
                  onClick={() => setSubmittedRef(null)}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-gdfa-navy hover:text-gdfa-red transition underline"
                >
                  <span>Submit another application</span>
                  <ArrowRight size={13} />
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              {error && (
                <div className="bg-rose-50 border border-rose-200 text-gdfa-red p-4 rounded-xl text-xs flex items-center gap-2.5">
                  <AlertCircle size={16} className="shrink-0" />
                  <span>{error}</span>
                </div>
              )}

              {/* Honeypot field (anti-spam) */}
              <input
                type="text"
                name="honeypot"
                value={formData.honeypot}
                onChange={handleChange}
                className="hidden"
                tabIndex={-1}
                autoComplete="off"
              />

              {/* Program Category Selector */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                  Select Program / Category *
                </label>
                <select
                  name="enquiry_type"
                  value={formData.enquiry_type}
                  onChange={handleChange}
                  required
                  className="w-full bg-slate-50 border border-slate-300 text-sm font-semibold text-slate-900 rounded-xl px-4 py-3.5 outline-hidden focus:border-gdfa-navy focus:bg-white focus:ring-2 focus:ring-gdfa-navy/20 transition cursor-pointer"
                >
                  {programOptions.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>

              {/* Full Name & Email */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-800 mb-1.5">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    name="full_name"
                    required
                    autoComplete="name"
                    value={formData.full_name}
                    onChange={handleChange}
                    placeholder="Enter your full name"
                    className="w-full bg-slate-50 border border-slate-300 text-slate-900 placeholder:text-slate-400 font-medium text-base sm:text-sm rounded-xl px-4 py-3.5 outline-hidden focus:bg-white focus:border-gdfa-navy focus:ring-2 focus:ring-gdfa-navy/20 transition"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-800 mb-1.5">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    name="email"
                    required
                    inputMode="email"
                    autoComplete="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="yourname@gmail.com"
                    className="w-full bg-slate-50 border border-slate-300 text-slate-900 placeholder:text-slate-400 font-medium text-base sm:text-sm rounded-xl px-4 py-3.5 outline-hidden focus:bg-white focus:border-gdfa-navy focus:ring-2 focus:ring-gdfa-navy/20 transition"
                  />
                </div>
              </div>

              {/* Phone & Club/Academy */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-800 mb-1.5">
                    Contact Phone Number *
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    required
                    inputMode="tel"
                    autoComplete="tel"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+91 98765 43210"
                    className="w-full bg-slate-50 border border-slate-300 text-slate-900 placeholder:text-slate-400 font-medium text-base sm:text-sm rounded-xl px-4 py-3.5 outline-hidden focus:bg-white focus:border-gdfa-navy focus:ring-2 focus:ring-gdfa-navy/20 transition"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-800 mb-1.5">
                    Club / School / Academy <span className="text-slate-400 font-normal lowercase">(optional)</span>
                  </label>
                  <input
                    type="text"
                    name="club_or_organization"
                    value={formData.club_or_organization}
                    onChange={handleChange}
                    placeholder="Enter affiliated organization name"
                    className="w-full bg-slate-50 border border-slate-300 text-slate-900 placeholder:text-slate-400 font-medium text-base sm:text-sm rounded-xl px-4 py-3.5 outline-hidden focus:bg-white focus:border-gdfa-navy focus:ring-2 focus:ring-gdfa-navy/20 transition"
                  />
                </div>
              </div>

              {/* Subject */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-800 mb-1.5">
                  Subject / Application Title <span className="text-slate-400 font-normal lowercase">(optional)</span>
                </label>
                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="e.g. Under-15 Trials Registration / Club Affiliation"
                  className="w-full bg-slate-50 border border-slate-300 text-slate-900 placeholder:text-slate-400 font-medium text-base sm:text-sm rounded-xl px-4 py-3.5 outline-hidden focus:bg-white focus:border-gdfa-navy focus:ring-2 focus:ring-gdfa-navy/20 transition"
                />
              </div>

              {/* Detailed Message */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-800 mb-1.5">
                  Application Details / Message *
                </label>
                <textarea
                  name="message"
                  rows={4}
                  required
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Please enter your player date of birth, previous playing experience, club background, or any specific questions..."
                  className="w-full bg-slate-50 border border-slate-300 text-slate-900 placeholder:text-slate-400 font-medium text-base sm:text-sm rounded-xl px-4 py-3.5 outline-hidden focus:bg-white focus:border-gdfa-navy focus:ring-2 focus:ring-gdfa-navy/20 transition"
                />
              </div>

              {/* Submit CTA */}
              <div className="pt-2">
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center gap-2 bg-gdfa-red hover:bg-gdfa-crimson active:scale-98 text-white text-xs sm:text-sm font-extrabold uppercase tracking-wider px-8 py-3.5 rounded-xl shadow-md transition disabled:opacity-50"
                >
                  <Send size={15} />
                  <span>{submitting ? 'Submitting Application...' : 'Submit Application'}</span>
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
