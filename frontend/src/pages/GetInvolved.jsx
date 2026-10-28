import React, { useState } from 'react';
import { enquiryService } from '../api/client';
import { 
  Shield, Trophy, Users, Award, HeartHandshake, CheckCircle2, 
  Send, AlertCircle, ArrowRight 
} from 'lucide-react';

export const GetInvolved = () => {
  const [activeFormType, setActiveFormType] = useState('CLUB_AFFILIATION');
  const [formData, setFormData] = useState({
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

  const formTabs = [
    {
      id: 'CLUB_AFFILIATION',
      title: 'Club Affiliation',
      subtitle: 'Apply for annual GDFA club recognition & charter',
      icon: Shield,
    },
    {
      id: 'TOURNAMENT_ENTRY',
      title: 'Tournament Entry',
      subtitle: 'Register your club into district leagues and cups',
      icon: Trophy,
    },
    {
      id: 'TRIALS_REGISTRATION',
      title: 'Youth Trials',
      subtitle: 'Apply for Sub-Junior & Youth district scouting',
      icon: Users,
    },
    {
      id: 'COACH_REFEREE',
      title: 'Coaching & Referees',
      subtitle: 'Register for AIFF licensing courses & clinics',
      icon: Award,
    },
    {
      id: 'VOLUNTEER',
      title: 'Volunteer',
      subtitle: 'Support match-day operations & grassroots events',
      icon: HeartHandshake,
    },
  ];

  const handleTabChange = (type) => {
    setActiveFormType(type);
    setSubmittedRef(null);
    setError('');
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError('');

    try {
      const payload = {
        ...formData,
        enquiry_type: activeFormType,
        subject: formData.subject || `${formTabs.find(t => t.id === activeFormType)?.title} Submission`,
      };

      const res = await enquiryService.submitEnquiry(payload);
      setSubmittedRef(`GDFA-ENQ-${res.id || Math.floor(1000 + Math.random() * 9000)}`);
      setFormData({
        full_name: '',
        email: '',
        phone: '',
        club_or_organization: '',
        subject: '',
        message: '',
        honeypot: '',
      });
    } catch (err) {
      setError(err.message || 'Failed to submit application. Please check all fields.');
    } finally {
      setSubmitting(false);
    }
  };

  const currentTab = formTabs.find((t) => t.id === activeFormType);

  return (
    <div className="space-y-8 sm:space-y-12 pb-16">
      {/* Header Banner */}
      <section className="bg-gdfa-navy text-white py-14 sm:py-20 px-4 sm:px-6 lg:px-8 border-b-4 border-gdfa-red relative overflow-hidden">
        <div className="max-w-7xl mx-auto space-y-3 relative z-10">
          <div className="flex items-center space-x-2 text-xs font-extrabold uppercase tracking-widest text-gdfa-gold">
            <Link to="/" className="hover:text-white transition">Home</Link>
            <span>/</span>
            <span className="text-white">Get Involved</span>
          </div>
          <h1 className="font-heading font-black text-3xl sm:text-5xl text-white tracking-tight">
            Get Involved in Gwalior Football
          </h1>
          <p className="text-slate-300 text-sm sm:text-base max-w-3xl leading-relaxed font-normal">
            Register your club, enter district competitions, enrol for state youth trials, or qualify as an accredited match official.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
          {/* Left Column: Form Selector Tabs */}
          <div className="lg:col-span-4 space-y-2 sm:space-y-3">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-1">
              Select Registration Program
            </span>
            {/* Mobile horizontal snap chip container, vertical stack on desktop */}
            <div className="flex lg:flex-col gap-2 overflow-x-auto pb-2 lg:pb-0 scrollbar-none snap-x">
              {formTabs.map((tab) => {
                const Icon = tab.icon;
                const isSelected = activeFormType === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => handleTabChange(tab.id)}
                    className={`text-left p-3 sm:p-4 rounded-2xl border transition flex items-center lg:items-start space-x-3 shrink-0 lg:shrink w-auto lg:w-full snap-start active:scale-95 ${
                      isSelected
                        ? 'bg-gdfa-navy text-white border-gdfa-navy shadow-md ring-2 ring-gdfa-red'
                        : 'bg-white text-slate-700 hover:bg-slate-50 border-slate-200 shadow-2xs'
                    }`}
                  >
                    <div
                      className={`w-9 h-9 sm:w-10 sm:h-10 rounded-xl flex items-center justify-center shrink-0 ${
                        isSelected ? 'bg-white/10 text-gdfa-gold' : 'bg-slate-100 text-gdfa-navy'
                      }`}
                    >
                      <Icon size={18} />
                    </div>
                    <div className="truncate">
                      <h3 className="font-heading font-bold text-xs sm:text-sm leading-tight truncate">{tab.title}</h3>
                      <p className={`text-[11px] mt-0.5 leading-snug hidden lg:block ${isSelected ? 'text-slate-300' : 'text-slate-500'}`}>
                        {tab.subtitle}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Column: Form Container */}
          <div className="lg:col-span-8 bg-white rounded-2xl sm:rounded-3xl p-5 sm:p-10 border border-slate-200 shadow-xs">
            <div className="pb-4 sm:pb-6 border-b border-slate-100 mb-6">
              <span className="text-xs font-bold text-gdfa-red uppercase tracking-wider block">
                Official Submission Form
              </span>
              <h2 className="font-heading font-black text-xl sm:text-2xl text-gdfa-navy mt-1">
                {currentTab?.title}
              </h2>
              <p className="text-xs text-slate-500 mt-1">{currentTab?.subtitle}</p>
            </div>

            {submittedRef ? (
              <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-6 sm:p-10 text-center space-y-4">
                <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-600 mx-auto flex items-center justify-center">
                  <CheckCircle2 size={32} />
                </div>
                <h3 className="font-heading font-black text-xl sm:text-2xl text-emerald-900">
                  Application Submitted Successfully
                </h3>
                <p className="text-xs sm:text-sm text-emerald-700 max-w-md mx-auto leading-relaxed">
                  Your registration enquiry has been recorded in the GDFA administrative registry. Our secretariat team will review your application and contact you.
                </p>
                <div className="inline-block bg-white border border-emerald-300 rounded-xl px-4 py-2 font-mono text-xs font-bold text-emerald-800 shadow-2xs">
                  Application Ref: {submittedRef}
                </div>
                <div className="pt-2">
                  <button
                    onClick={() => setSubmittedRef(null)}
                    className="text-xs font-bold text-gdfa-navy hover:text-gdfa-red underline"
                  >
                    Submit another application
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">
                {error && (
                  <div className="bg-rose-50 border border-rose-200 text-gdfa-red p-3.5 rounded-xl text-xs flex items-center gap-2">
                    <AlertCircle size={16} className="shrink-0" />
                    <span>{error}</span>
                  </div>
                )}

                {/* Honeypot field */}
                <input
                  type="text"
                  name="honeypot"
                  value={formData.honeypot}
                  onChange={handleChange}
                  className="hidden"
                  tabIndex={-1}
                  autoComplete="off"
                />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase text-slate-700 mb-1.5">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      name="full_name"
                      required
                      autoComplete="name"
                      value={formData.full_name}
                      onChange={handleChange}
                      placeholder="e.g. Ramesh Chandra Sharma"
                      className="w-full bg-slate-50 border border-slate-200 text-base sm:text-sm rounded-xl px-4 py-3.5 outline-hidden focus:ring-2 focus:ring-gdfa-accent transition"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase text-slate-700 mb-1.5">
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
                      placeholder="e.g. ramesh@example.com"
                      className="w-full bg-slate-50 border border-slate-200 text-base sm:text-sm rounded-xl px-4 py-3.5 outline-hidden focus:ring-2 focus:ring-gdfa-accent transition"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase text-slate-700 mb-1.5">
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
                      placeholder="e.g. +91 94251 23456"
                      className="w-full bg-slate-50 border border-slate-200 text-base sm:text-sm rounded-xl px-4 py-3.5 outline-hidden focus:ring-2 focus:ring-gdfa-accent transition"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase text-slate-700 mb-1.5">
                      Club / School / Academy
                    </label>
                    <input
                      type="text"
                      name="club_or_organization"
                      value={formData.club_or_organization}
                      onChange={handleChange}
                      placeholder="e.g. Scindia School / Morar FC"
                      className="w-full bg-slate-50 border border-slate-200 text-base sm:text-sm rounded-xl px-4 py-3.5 outline-hidden focus:ring-2 focus:ring-gdfa-accent transition"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase text-slate-700 mb-1.5">
                    Subject / Application Specifics
                  </label>
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder={`e.g. ${currentTab?.title} Application`}
                    className="w-full bg-slate-50 border border-slate-200 text-base sm:text-sm rounded-xl px-4 py-3.5 outline-hidden focus:ring-2 focus:ring-gdfa-accent transition"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase text-slate-700 mb-1.5">
                    Detailed Notes / Player DOB / Experience *
                  </label>
                  <textarea
                    name="message"
                    rows={4}
                    required
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Provide relevant information (e.g. player date of birth, coaching experience, or club registration history)..."
                    className="w-full bg-slate-50 border border-slate-200 text-base sm:text-sm rounded-xl px-4 py-3.5 outline-hidden focus:ring-2 focus:ring-gdfa-accent transition"
                  />
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center gap-2 bg-gdfa-red hover:bg-gdfa-crimson active:scale-98 text-white text-xs sm:text-sm font-bold uppercase tracking-wider px-8 py-3.5 rounded-xl shadow-md transition disabled:opacity-50"
                  >
                    <Send size={15} />
                    <span>{submitting ? 'Submitting Application...' : 'Submit Official Application'}</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
