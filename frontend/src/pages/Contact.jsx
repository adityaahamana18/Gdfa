import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { siteService, enquiryService } from '../api/client';
import { Clock, Send, CheckCircle2, AlertCircle, Shield, Award, Users, Check, Phone, Mail, MapPin, ArrowRight, PhoneCall } from 'lucide-react';
import { LoadingSpinner } from '../components/common/LoadingSpinner';
import { SEO } from '../components/common/SEO';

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
      const { honeypot, ...cleanData } = formData;
      const payload = {
        ...cleanData,
        subject: formData.subject.trim() || 'General Secretariat Inquiry',
        enquiry_type: 'GENERAL_CONTACT',
      };
      if (honeypot) {
        payload.honeypot = honeypot;
      }

      await enquiryService.submitEnquiry(payload);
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
      setError(err?.message || 'Failed to send message. Please verify required fields.');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <LoadingSpinner fullPage text="Loading Secretariat Contact Details..." />;

  const contactSchema = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    "name": "Contact GDFA Secretariat",
    "description": "Direct communication desk and official address of Gwalior District Football Association.",
    "url": "https://www.gdfa.in/contact",
    "mainEntity": {
      "@type": "SportsOrganization",
      "name": "Gwalior District Football Association",
      "telephone": settings?.phone || "+91 9806123123",
      "email": settings?.email || "gdfagwalior@gmail.com",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": settings?.address || "Captain Roop Singh Stadium",
        "addressLocality": "Gwalior",
        "addressRegion": "Madhya Pradesh",
        "postalCode": "474002",
        "addressCountry": "IN"
      }
    }
  };

  return (
    <div className="space-y-8 sm:space-y-14 pb-20">
      <SEO
        title="Contact GDFA | Gwalior District Football Association"
        description="Get in touch with the Gwalior District Football Association secretariat for club affiliations, player trials, tournament entries, and official inquiries."
        canonical="https://www.gdfa.in/contact"
        breadcrumbs={[
          { name: "Home", url: "/" },
          { name: "Contact Secretariat", url: "/contact" }
        ]}
        schema={contactSchema}
        keywords="Contact GDFA, GDFA Office Gwalior, Captain Roop Singh Stadium Gwalior, GDFA Phone Number, Football Association Secretariat Email"
      />
      {/* Header Banner with Rich Stadium Contrast */}
      <section className="bg-gdfa-navy text-white py-10 sm:py-16 px-3.5 sm:px-6 lg:px-8 border-b-4 border-gdfa-red relative overflow-hidden">
        {/* Subtle background photo with high-contrast overlay */}
        <div className="absolute inset-0 pointer-events-none opacity-20">
          <img
            src="/images/gdfa-stadium-opening-ceremony.jpg"
            alt=""
            className="w-full h-full object-cover object-center filter blur-xs"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-gdfa-navy via-slate-900/95 to-gdfa-navy/95 pointer-events-none" />

        <div className="max-w-7xl mx-auto space-y-3 relative z-10">
          <div className="flex items-center space-x-2 text-[11px] sm:text-xs font-extrabold uppercase tracking-widest text-gdfa-gold">
            <Link to="/" className="hover:text-white transition">Home</Link>
            <span>/</span>
            <span className="text-white">Contact Secretariat</span>
          </div>
          <h1 className="font-heading font-black text-2xl xs:text-3xl sm:text-4xl lg:text-5xl text-white tracking-tight">
            Contact GDFA Secretariat
          </h1>
          <p className="text-slate-200 text-xs sm:text-base max-w-3xl leading-relaxed font-normal">
            Direct communications desk for affiliated clubs, player registrations, referee clinics, tournament inquiries, and official administrative correspondence.
          </p>
        </div>
      </section>

      {/* 3-Card Direct Secretariat Contacts Showcase */}
      <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {/* Card 1: Official Telephone / Helpline */}
          <div className="bg-white rounded-2xl sm:rounded-3xl p-5 sm:p-6 border border-slate-200/90 shadow-sm hover:shadow-md hover:border-gdfa-red/30 transition-all flex flex-col justify-between group">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-2xl bg-red-50 text-gdfa-red border border-red-100 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                  <Phone size={22} />
                </div>
                <span className="text-[10px] font-extrabold uppercase tracking-wider text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-full">
                  Official Line
                </span>
              </div>
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 block">
                  Secretariat Telephone
                </span>
                <p className="font-heading font-black text-slate-900 text-lg sm:text-xl tracking-tight mt-0.5">
                  {settings?.phone || '+91 9806123123'}
                </p>
              </div>
              <p className="text-xs text-slate-500 leading-relaxed">
                Direct phone helpline for player registrations, affiliated clubs, and district tournament inquiries.
              </p>
            </div>
            {settings?.phone && (
              <div className="pt-4 mt-3 border-t border-slate-100">
                <a
                  href={`tel:${settings.phone.replace(/\s+/g, '')}`}
                  className="inline-flex items-center gap-2 text-xs font-bold text-gdfa-red hover:text-gdfa-crimson transition group-hover:translate-x-1 duration-200"
                >
                  <PhoneCall size={14} />
                  <span>Call Office Directly →</span>
                </a>
              </div>
            )}
          </div>

          {/* Card 2: Official Electronic Mail */}
          <div className="bg-white rounded-2xl sm:rounded-3xl p-5 sm:p-6 border border-slate-200/90 shadow-sm hover:shadow-md hover:border-gdfa-blue/30 transition-all flex flex-col justify-between group">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-2xl bg-blue-50 text-gdfa-blue border border-blue-100 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                  <Mail size={22} />
                </div>
                <span className="text-[10px] font-extrabold uppercase tracking-wider text-blue-700 bg-blue-50 border border-blue-200 px-2 py-0.5 rounded-full">
                  Official Mail
                </span>
              </div>
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 block">
                  Secretariat Email Desk
                </span>
                <p className="font-heading font-black text-slate-900 text-base sm:text-lg tracking-tight mt-0.5 break-all">
                  {settings?.email || 'footballer.vinay07@gmail.com'}
                </p>
              </div>
              <p className="text-xs text-slate-500 leading-relaxed">
                Official electronic correspondence for federation clearances, NOCs, and administrative circulars.
              </p>
            </div>
            {settings?.email && (
              <div className="pt-4 mt-3 border-t border-slate-100">
                <a
                  href={`mailto:${settings.email}`}
                  className="inline-flex items-center gap-2 text-xs font-bold text-gdfa-blue hover:text-gdfa-navy transition group-hover:translate-x-1 duration-200"
                >
                  <Mail size={14} />
                  <span>Send Official Email →</span>
                </a>
              </div>
            )}
          </div>

          {/* Card 3: Physical Headquarters & Operating Hours */}
          <div className="bg-white rounded-2xl sm:rounded-3xl p-5 sm:p-6 border border-slate-200/90 shadow-sm hover:shadow-md hover:border-amber-400/30 transition-all flex flex-col justify-between sm:col-span-2 lg:col-span-1 group">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-2xl bg-amber-50 text-amber-700 border border-amber-200 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                  <MapPin size={22} />
                </div>
                <span className="text-[10px] font-extrabold uppercase tracking-wider text-amber-800 bg-amber-50 border border-amber-200 px-2 py-0.5 rounded-full">
                  Secretariat HQ
                </span>
              </div>
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 block">
                  Physical Office Address
                </span>
                <p className="font-heading font-black text-slate-900 text-sm sm:text-base tracking-tight mt-0.5">
                  {settings?.office_address || '12/86 Birla Nagar, Gwalior (M.P.) 474004'}
                </p>
              </div>
              <div className="flex items-center gap-2 text-xs text-slate-600 bg-slate-50 border border-slate-100 rounded-xl p-2.5">
                <Clock size={15} className="text-amber-600 shrink-0" />
                <span>{settings?.office_hours || 'Monday – Saturday: 10:00 AM – 06:00 PM IST'}</span>
              </div>
            </div>
            <div className="pt-4 mt-3 border-t border-slate-100 text-[11px] text-slate-500 font-medium">
              MPFA / AIFF Affiliated District Secretariat
            </div>
          </div>
        </div>
      </div>

      {/* Main Grid: Visual Media Showcase & Interactive Form */}
      <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          
          {/* Left Column: Official Association Photos & Information Cards */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* 1. Official Primary Arena Photo Card */}
            <div className="bg-white rounded-3xl overflow-hidden border border-slate-200 shadow-sm">
              <div className="relative aspect-16/10 overflow-hidden bg-slate-950 group">
                <img
                  src="/images/gdfa-stadium-opening-ceremony.jpg"
                  alt="Captain Roop Singh Stadium - GDFA Tournament Opening Ceremony"
                  className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent pointer-events-none" />
                
                <div className="absolute top-3 left-3">
                  <span className="bg-gdfa-red text-white text-[10px] font-black uppercase tracking-wider px-2.5 py-1 rounded-sm shadow-md">
                    Official Match Arena
                  </span>
                </div>

                <div className="absolute bottom-3 left-3 right-3 text-white">
                  <span className="font-heading font-black text-xs sm:text-sm block tracking-wide drop-shadow-md">
                    Captain Roop Singh Stadium Arena
                  </span>
                  <span className="text-[11px] text-slate-200 block drop-shadow-sm">
                    Central match ground and official ceremonial host venue of GDFA
                  </span>
                </div>
              </div>

              {/* 2-Photo Thumbnail Strip */}
              <div className="p-4 bg-slate-50 border-t border-slate-100 grid grid-cols-2 gap-3">
                <div className="relative rounded-xl overflow-hidden border border-slate-200 aspect-16/10 group">
                  <img
                    src="/images/gdfa-flag-parade.jpg"
                    alt="Official Delegation Parade"
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <span className="absolute bottom-1 left-1 bg-slate-900/80 text-[9px] text-white font-bold px-1.5 py-0.5 rounded-xs backdrop-blur-xs">
                    Flag Parade
                  </span>
                </div>
                <div className="relative rounded-xl overflow-hidden border border-slate-200 aspect-16/10 group">
                  <img
                    src="/images/gdfa-u15-league-banner.jpg"
                    alt="Tournament Declarations"
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <span className="absolute bottom-1 left-1 bg-slate-900/80 text-[9px] text-white font-bold px-1.5 py-0.5 rounded-xs backdrop-blur-xs">
                    League Banner
                  </span>
                </div>
              </div>
            </div>

            {/* 2. Secretariat Operations Card */}
            <div className="bg-white rounded-3xl p-6 sm:p-7 border border-slate-200 shadow-sm space-y-4">
              <div className="flex items-center space-x-3 pb-3.5 border-b border-slate-100">
                <div className="w-12 h-12 rounded-2xl bg-slate-50 border border-slate-200 p-1 flex items-center justify-center shrink-0 shadow-2xs">
                  <img src="/logo.png" alt="GDFA" className="w-full h-full object-contain" />
                </div>
                <div>
                  <h3 className="font-heading font-black text-sm uppercase text-slate-900">
                    GDFA Secretariat Desk
                  </h3>
                  <span className="text-xs text-gdfa-red font-bold">Official Communications Registry</span>
                </div>
              </div>

              <div className="space-y-3.5 text-xs text-slate-700">
                {/* Physical Address */}
                {settings?.office_address && (
                  <div className="flex items-start gap-3">
                    <MapPin size={16} className="text-amber-600 shrink-0 mt-0.5" />
                    <div>
                      <span className="block font-bold text-slate-900 mb-0.5">Physical Secretariat HQ:</span>
                      <span className="text-slate-600 leading-relaxed font-medium">
                        {settings.office_address}
                      </span>
                    </div>
                  </div>
                )}

                {/* Direct Phone */}
                {settings?.phone && (
                  <div className="flex items-start gap-3 pt-2 border-t border-slate-100">
                    <Phone size={16} className="text-gdfa-red shrink-0 mt-0.5" />
                    <div>
                      <span className="block font-bold text-slate-900 mb-0.5">Telephone Helpline:</span>
                      <a
                        href={`tel:${settings.phone.replace(/\s+/g, '')}`}
                        className="text-gdfa-navy hover:text-gdfa-red font-bold transition underline-offset-2 hover:underline text-sm"
                      >
                        {settings.phone}
                      </a>
                    </div>
                  </div>
                )}

                {/* Official Email */}
                {settings?.email && (
                  <div className="flex items-start gap-3 pt-2 border-t border-slate-100">
                    <Mail size={16} className="text-gdfa-blue shrink-0 mt-0.5" />
                    <div>
                      <span className="block font-bold text-slate-900 mb-0.5">Official Secretariat Email:</span>
                      <a
                        href={`mailto:${settings.email}`}
                        className="text-gdfa-blue hover:text-gdfa-navy font-bold transition underline-offset-2 hover:underline break-all"
                      >
                        {settings.email}
                      </a>
                    </div>
                  </div>
                )}

                <div className="flex items-start gap-3 pt-2 border-t border-slate-100">
                  <Clock size={16} className="text-gdfa-navy shrink-0 mt-0.5" />
                  <div>
                    <span className="block font-bold text-slate-900 mb-0.5">Desk Active Hours:</span>
                    <span className="text-slate-600">
                      {settings?.office_hours || 'Monday – Saturday: 10:00 AM – 06:00 PM IST'}
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-3 pt-2 border-t border-slate-100">
                  <Shield size={16} className="text-gdfa-red shrink-0 mt-0.5" />
                  <div>
                    <span className="block font-bold text-slate-900 mb-0.5">Digital Inquiry Registry:</span>
                    <span className="text-slate-600 leading-relaxed">
                      All communications submitted through this form are logged in the official secretariat database and routed to administrative officials.
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-3 pt-2 border-t border-slate-100">
                  <Award size={16} className="text-gdfa-gold shrink-0 mt-0.5" />
                  <div>
                    <span className="block font-bold text-slate-900 mb-0.5">Affiliation Governance:</span>
                    <span className="text-slate-600">
                      Madhya Pradesh Football Association (MPFA) & All India Football Federation (AIFF)
                    </span>
                  </div>
                </div>
              </div>
            </div>

          </div>

          {/* Right Column: High-Contrast Interactive Message Form */}
          <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-10 border border-slate-200 shadow-sm">
            <div className="pb-5 border-b border-slate-100 mb-6">
              <span className="text-xs font-bold text-gdfa-red uppercase tracking-wider block">
                Direct Electronic Communication
              </span>
              <h2 className="font-heading font-black text-2xl text-slate-900 mt-1">
                Send Message to Secretariat
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 mt-1">
                Please provide accurate details so the administrative desk can respond to your request.
              </p>
            </div>

            {submitted ? (
              <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-8 sm:p-10 text-center space-y-4">
                <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 mx-auto flex items-center justify-center shadow-xs">
                  <CheckCircle2 size={36} />
                </div>
                <h3 className="font-heading font-black text-2xl text-emerald-950">
                  Message Dispatched Successfully
                </h3>
                <p className="text-xs sm:text-sm text-emerald-800 max-w-md mx-auto leading-relaxed">
                  Thank you for contacting the Gwalior District Football Association. Your message has been logged in the official communication registry.
                </p>
                <div className="pt-3">
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-gdfa-navy hover:text-gdfa-red underline transition"
                  >
                    <span>Send another inquiry</span>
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

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-800 mb-1.5">
                      Your Full Name *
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

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-800 mb-1.5">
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
                      placeholder="+91 98765 43210"
                      className="w-full bg-slate-50 border border-slate-300 text-slate-900 placeholder:text-slate-400 font-medium text-base sm:text-sm rounded-xl px-4 py-3.5 outline-hidden focus:bg-white focus:border-gdfa-navy focus:ring-2 focus:ring-gdfa-navy/20 transition"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-800 mb-1.5">
                      Subject / Topic *
                    </label>
                    <input
                      type="text"
                      name="subject"
                      required
                      value={formData.subject}
                      onChange={handleChange}
                      placeholder="e.g. Tournament Registration / General Query"
                      className="w-full bg-slate-50 border border-slate-300 text-slate-900 placeholder:text-slate-400 font-medium text-base sm:text-sm rounded-xl px-4 py-3.5 outline-hidden focus:bg-white focus:border-gdfa-navy focus:ring-2 focus:ring-gdfa-navy/20 transition"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-800 mb-1.5">
                    Your Message / Detailed Query *
                  </label>
                  <textarea
                    name="message"
                    rows={4}
                    required
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Write your detailed inquiry here..."
                    className="w-full bg-slate-50 border border-slate-300 text-slate-900 placeholder:text-slate-400 font-medium text-base sm:text-sm rounded-xl px-4 py-3.5 outline-hidden focus:bg-white focus:border-gdfa-navy focus:ring-2 focus:ring-gdfa-navy/20 transition"
                  />
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center gap-2 bg-gdfa-red hover:bg-gdfa-crimson active:scale-98 text-white text-xs sm:text-sm font-extrabold uppercase tracking-wider px-8 py-3.5 rounded-xl shadow-md transition disabled:opacity-50"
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
