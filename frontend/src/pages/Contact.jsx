import React, { useState, useEffect } from 'react';
import { siteService, enquiryService } from '../api/client';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle2, AlertCircle, Shield } from 'lucide-react';
import { LoadingSpinner } from '../components/common/LoadingSpinner';

export const Contact = () => {
  const [settings, setSettings] = useState(null);
  const [formData, setFormData] = useState({
    full_name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
    honeypot: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    siteService.getSettings()
      .then((data) => setSettings(data))
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError('');

    try {
      await enquiryService.submitEnquiry({
        ...formData,
        enquiry_type: 'GENERAL_CONTACT',
      });
      setSubmitted(true);
      setFormData({
        full_name: '',
        email: '',
        phone: '',
        subject: '',
        message: '',
        honeypot: '',
      });
    } catch (err) {
      setError(err.message || 'Failed to send message.');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <LoadingSpinner fullPage text="Loading Secretariat Contact Details..." />;

  return (
    <div className="space-y-12 pb-20">
      {/* Header Banner */}
      <section className="bg-gdfa-navy text-white py-14 sm:py-20 px-4 sm:px-6 lg:px-8 border-b-4 border-gdfa-red relative overflow-hidden">
        <div className="max-w-7xl mx-auto space-y-3 relative z-10">
          <div className="flex items-center space-x-2 text-xs font-extrabold uppercase tracking-widest text-gdfa-gold">
            <Link to="/" className="hover:text-white transition">Home</Link>
            <span>/</span>
            <span className="text-white">Contact Secretariat</span>
          </div>
          <h1 className="font-heading font-black text-3xl sm:text-5xl text-white tracking-tight">
            Contact Secretariat
          </h1>
          <p className="text-slate-300 text-sm sm:text-base max-w-3xl leading-relaxed font-normal">
            Official communications, media queries, competition correspondence, referee clinics, and general public inquiries.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Contact Information Cards */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white text-slate-800 rounded-3xl p-8 border border-slate-200 shadow-sm space-y-6">
              <div className="flex items-center space-x-3.5 pb-4 border-b border-slate-100">
                <div className="w-13 h-13 rounded-full bg-white p-1 shadow-xs border border-slate-200 flex items-center justify-center shrink-0">
                  <img src="/logo.png" alt="GDFA" className="w-full h-full object-contain" />
                </div>
                <div>
                  <h3 className="font-heading font-black text-base uppercase text-gdfa-navy">
                    Secretariat Headquarters
                  </h3>
                  <span className="text-xs text-gdfa-red font-bold">Gwalior District Football Association</span>
                </div>
              </div>

              <div className="space-y-4 text-xs text-slate-600">
                <div className="flex items-start gap-3">
                  <MapPin size={18} className="text-gdfa-red shrink-0 mt-0.5" />
                  <div>
                    <span className="block font-bold text-slate-900 mb-0.5">Physical Office Address:</span>
                    <span>{settings?.office_address || 'Captain Roop Singh Stadium Complex, Station Road, Gwalior, MP - 474002'}</span>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Phone size={18} className="text-gdfa-red shrink-0" />
                  <div>
                    <span className="block font-bold text-slate-900 mb-0.5">Association Helpline:</span>
                    <a href={`tel:${settings?.phone}`} className="hover:text-gdfa-red transition font-medium">
                      {settings?.phone || '+91 751 244 8890'}
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Mail size={18} className="text-gdfa-red shrink-0" />
                  <div>
                    <span className="block font-bold text-slate-900 mb-0.5">Official Inquiries:</span>
                    <a href={`mailto:${settings?.email}`} className="hover:text-gdfa-red transition font-medium">
                      {settings?.email || 'contact@gwaliorfootball.org'}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3 pt-3 border-t border-slate-100">
                  <Clock size={18} className="text-gdfa-navy shrink-0 mt-0.5" />
                  <div>
                    <span className="block font-bold text-slate-900 mb-0.5">Operating Hours:</span>
                    <span>{settings?.office_hours || 'Mon–Sat: 10:00 AM – 06:00 PM IST'}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Stadium Location Card */}
            <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-xs space-y-3">
              <h4 className="font-heading font-bold text-sm text-gdfa-navy uppercase tracking-wide">
                Primary Match Venue & Grounds
              </h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                Captain Roop Singh Stadium Complex features floodlit training facilities, referee dressing chambers, and the central administrative secretariat of GDFA.
              </p>
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 text-xs text-slate-500 flex items-center justify-between">
                <span>GPS: 26.2183° N, 78.1828° E</span>
                <span className="font-bold text-gdfa-blue">Gwalior, MP</span>
              </div>
            </div>
          </div>

          {/* Interactive Message Form */}
          <div className="lg:col-span-7 bg-white rounded-3xl p-8 sm:p-10 border border-slate-200 shadow-sm">
            <div className="pb-6 border-b border-slate-100 mb-6">
              <span className="text-xs font-bold text-gdfa-red uppercase tracking-wider">
                Direct Communication
              </span>
              <h2 className="font-heading font-black text-2xl text-gdfa-navy mt-1">
                Send a Message to the Secretariat
              </h2>
              <p className="text-xs text-slate-500 mt-1">
                All communications are recorded in the official administrative enquiry registry.
              </p>
            </div>

            {submitted ? (
              <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-8 text-center space-y-4">
                <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 mx-auto flex items-center justify-center">
                  <CheckCircle2 size={36} />
                </div>
                <h3 className="font-heading font-black text-2xl text-emerald-900">
                  Message Dispatched
                </h3>
                <p className="text-xs sm:text-sm text-emerald-700 max-w-md mx-auto leading-relaxed">
                  Thank you for reaching out to the Gwalior District Football Association. An administrative representative will attend to your query shortly.
                </p>
                <div className="pt-4">
                  <button
                    onClick={() => setSubmitted(false)}
                    className="text-xs font-bold text-gdfa-navy hover:text-gdfa-red underline"
                  >
                    Send another message
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                {error && (
                  <div className="bg-rose-50 border border-rose-200 text-gdfa-red p-4 rounded-xl text-xs flex items-center gap-2">
                    <AlertCircle size={16} className="shrink-0" />
                    <span>{error}</span>
                  </div>
                )}

                {/* Honeypot */}
                <input
                  type="text"
                  name="honeypot"
                  value={formData.honeypot}
                  onChange={handleChange}
                  className="hidden"
                  tabIndex={-1}
                  autoComplete="off"
                />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                  <div>
                    <label className="block text-xs font-bold uppercase text-slate-700 mb-1.5">
                      Your Full Name *
                    </label>
                    <input
                      type="text"
                      name="full_name"
                      required
                      autoComplete="name"
                      value={formData.full_name}
                      onChange={handleChange}
                      placeholder="e.g. Anand Kumar"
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
                      placeholder="e.g. anand@example.com"
                      className="w-full bg-slate-50 border border-slate-200 text-base sm:text-sm rounded-xl px-4 py-3.5 outline-hidden focus:ring-2 focus:ring-gdfa-accent transition"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                  <div>
                    <label className="block text-xs font-bold uppercase text-slate-700 mb-1.5">
                      Contact Phone *
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      required
                      inputMode="tel"
                      autoComplete="tel"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="e.g. +91 94250 12345"
                      className="w-full bg-slate-50 border border-slate-200 text-base sm:text-sm rounded-xl px-4 py-3.5 outline-hidden focus:ring-2 focus:ring-gdfa-accent transition"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase text-slate-700 mb-1.5">
                      Subject *
                    </label>
                    <input
                      type="text"
                      name="subject"
                      required
                      value={formData.subject}
                      onChange={handleChange}
                      placeholder="e.g. District League Query"
                      className="w-full bg-slate-50 border border-slate-200 text-base sm:text-sm rounded-xl px-4 py-3.5 outline-hidden focus:ring-2 focus:ring-gdfa-accent transition"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase text-slate-700 mb-1.5">
                    Your Message / Query *
                  </label>
                  <textarea
                    name="message"
                    rows={4}
                    required
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Write your detailed inquiry..."
                    className="w-full bg-slate-50 border border-slate-200 text-base sm:text-sm rounded-xl px-4 py-3.5 outline-hidden focus:ring-2 focus:ring-gdfa-accent transition"
                  />
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center gap-2 bg-gdfa-navy hover:bg-gdfa-blue active:scale-98 text-white text-xs font-bold uppercase tracking-wider px-8 py-3.5 rounded-xl shadow-md transition disabled:opacity-50"
                  >
                    <Send size={15} />
                    <span>{submitting ? 'Sending Message...' : 'Send Message'}</span>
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

