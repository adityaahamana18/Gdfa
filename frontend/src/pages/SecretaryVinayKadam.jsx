import React from 'react';
import { Link } from 'react-router-dom';
import { SEO } from '../components/common/SEO';
import { 
  Briefcase, Shield, Award, Mail, Phone, MapPin, 
  CheckCircle2, ArrowRight, ArrowLeft, Users, Calendar, Trophy, FileText 
} from 'lucide-react';
import { InfiniteMarquee } from '../components/common/InfiniteMarquee';

export const SecretaryVinayKadam = ({ settings }) => {
  const pageTitle = "Vinay Kadam – Secretary, GDFA | Gwalior District Football Association";
  const pageDescription = "Official leadership profile of Vinay Kadam, Secretary of the Gwalior District Football Association (GDFA). Overseeing district competitions, club affiliations, referee development, and grassroots football across Gwalior.";
  const canonicalUrl = "https://www.gdfa.in/secretary-vinay-kadam";

  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": "https://www.gdfa.in/secretary-vinay-kadam#person",
    "name": "Vinay Kadam",
    "honorificPrefix": "Mr.",
    "jobTitle": "Secretary",
    "worksFor": {
      "@type": "SportsOrganization",
      "@id": "https://www.gdfa.in/#organization",
      "name": "Gwalior District Football Association",
      "alternateName": ["GDFA", "GDFA Gwalior", "Gwalior Football Association"],
      "url": "https://www.gdfa.in/",
      "logo": "https://www.gdfa.in/logo.png"
    },
    "url": canonicalUrl,
    "image": "https://www.gdfa.in/images/secretary-vinay-kadam.jpg",
    "description": pageDescription,
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Gwalior",
      "addressRegion": "Madhya Pradesh",
      "addressCountry": "IN"
    }
  };

  const breadcrumbs = [
    { name: "Home", url: "/" },
    { name: "GDFA Office Bearers", url: "/office-bearers" },
    { name: "Vinay Kadam (Secretary)", url: "/secretary-vinay-kadam" }
  ];

  return (
    <>
      <SEO
        title={pageTitle}
        description={pageDescription}
        canonical={canonicalUrl}
        ogType="profile"
        ogImage="/images/secretary-vinay-kadam.jpg"
        schema={personSchema}
        breadcrumbs={breadcrumbs}
        keywords="Vinay Kadam, GDFA Secretary, GDFA Secretary Vinay Kadam, Vinay Kadam Gwalior, GDFA Gwalior Secretary, Gwalior District Football Association Secretary, GDFA Office Bearers"
      />

      <div className="bg-slate-50 min-h-screen text-slate-800">
        {/* Breadcrumb Navigation Bar */}
        <div className="bg-gdfa-dark text-slate-300 py-3 px-4 sm:px-8 border-b border-white/10 text-xs">
          <div className="max-w-7xl mx-auto flex items-center space-x-2">
            <Link to="/" className="hover:text-white transition">Home</Link>
            <span>/</span>
            <Link to="/office-bearers" className="hover:text-white transition">GDFA Office Bearers</Link>
            <span>/</span>
            <span className="text-gdfa-gold font-bold">Vinay Kadam (Secretary)</span>
          </div>
        </div>

        {/* Hero Leadership Profile Header */}
        <section className="bg-gradient-to-b from-gdfa-dark via-gdfa-navy to-gdfa-dark text-white py-12 sm:py-16 px-4 sm:px-8 relative overflow-hidden">
          <div className="absolute inset-0 bg-grid-pattern opacity-10 pointer-events-none" />
          <div className="max-w-7xl mx-auto relative z-10">
            <div className="flex flex-col md:flex-row items-center md:items-start gap-8 lg:gap-12">
              
              {/* Profile Photograph Container */}
              <div className="w-48 sm:w-56 md:w-64 aspect-[3/4] rounded-3xl overflow-hidden bg-slate-900 border-4 border-white/20 shadow-2xl relative shrink-0 flex items-center justify-center group">
                <img
                  src="/images/secretary-vinay-kadam.jpg"
                  alt="Vinay Kadam, Secretary of Gwalior District Football Association (GDFA)"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="eager"
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src = '/placeholder-person.jpg';
                  }}
                />
                <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-3 text-center">
                  <span className="text-[10px] font-mono uppercase tracking-widest text-gdfa-gold font-bold">
                    Official GDFA Secretariat
                  </span>
                </div>
              </div>

              {/* Leadership Identity & Title */}
              <div className="flex-1 text-center md:text-left space-y-4">
                <div className="inline-flex items-center gap-2 bg-gdfa-red/20 text-gdfa-red border border-gdfa-red/40 px-3.5 py-1 rounded-full text-xs font-black uppercase tracking-wider">
                  <Briefcase size={13} />
                  <span>Executive Office Bearer</span>
                </div>

                <h1 className="font-heading font-black text-2xl sm:text-3xl lg:text-4xl text-white tracking-tight leading-tight">
                  Vinay Kadam
                </h1>

                <p className="text-base sm:text-lg text-gdfa-gold font-bold tracking-wide">
                  Secretary – Gwalior District Football Association (GDFA)
                </p>

                <div className="flex flex-wrap items-center justify-center md:justify-start gap-3 pt-1 text-xs text-slate-300">
                  <span className="inline-flex items-center gap-1.5 bg-white/10 px-3 py-1.5 rounded-lg border border-white/10">
                    <Shield size={13} className="text-gdfa-gold" />
                    <span>Affiliated to MPFA & AIFF</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5 bg-white/10 px-3 py-1.5 rounded-lg border border-white/10">
                    <MapPin size={13} className="text-gdfa-red" />
                    <span>Gwalior, Madhya Pradesh</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5 bg-emerald-500/20 text-emerald-300 px-3 py-1.5 rounded-lg border border-emerald-500/30">
                    <CheckCircle2 size={13} className="text-emerald-400" />
                    <span>Verified GDFA Office Bearer</span>
                  </span>
                </div>

                <p className="text-sm text-slate-300 leading-relaxed max-w-3xl pt-2">
                  As the General Secretary of the Gwalior District Football Association (GDFA), Mr. Vinay Kadam oversees the executive administration of official district competitions, club affiliations, referee accreditation, and grassroots football development under the governance charter of the Madhya Pradesh Football Association (MPFA) and the All India Football Federation (AIFF).
                </p>

                {/* Quick CTA Links */}
                <div className="pt-3 flex flex-wrap items-center justify-center md:justify-start gap-3">
                  <Link
                    to="/office-bearers"
                    className="inline-flex items-center gap-1.5 bg-white/10 hover:bg-white/20 text-white px-4 py-2 rounded-xl text-xs font-bold border border-white/20 transition"
                  >
                    <span>View All Office Bearers</span>
                    <ArrowRight size={13} />
                  </Link>
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-1.5 bg-gdfa-red hover:bg-gdfa-crimson text-white px-4 py-2 rounded-xl text-xs font-bold shadow-md transition"
                  >
                    <Mail size={13} />
                    <span>Contact GDFA Secretariat</span>
                  </Link>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* Marquee Banner */}
        <InfiniteMarquee />

        {/* Main Content Body */}
        <main className="max-w-7xl mx-auto py-12 px-4 sm:px-8 space-y-10">
          
          {/* Key Executive Responsibilities Grid */}
          <section className="space-y-4">
            <div className="border-b border-slate-200 pb-3">
              <h2 className="font-heading font-black text-xl text-gdfa-navy uppercase tracking-wide flex items-center gap-2">
                <Briefcase size={20} className="text-gdfa-red" />
                <span>Executive Roles & Secretariat Responsibilities</span>
              </h2>
              <p className="text-xs text-slate-500 mt-1">
                Official duties discharged under the constitution and bye-laws of the Gwalior District Football Association.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-2 hover:border-gdfa-red/40 transition">
                <div className="w-10 h-10 rounded-xl bg-red-50 text-gdfa-red flex items-center justify-center font-bold">
                  <Trophy size={18} />
                </div>
                <h3 className="font-heading font-black text-sm text-slate-900">District Competitions & Leagues</h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Supervising the scheduling, technical sanctioning, and execution of official district tournaments including the GDFA Senior Division District League and Youth Championship.
                </p>
              </div>

              <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-2 hover:border-gdfa-red/40 transition">
                <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-700 flex items-center justify-center font-bold">
                  <Shield size={18} />
                </div>
                <h3 className="font-heading font-black text-sm text-slate-900">Club Affiliations & Accreditation</h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Managing institutional affiliation, player registration compliance, and statutory alignment of registered district clubs and football academies across Gwalior.
                </p>
              </div>

              <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-2 hover:border-gdfa-red/40 transition">
                <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-700 flex items-center justify-center font-bold">
                  <Award size={18} />
                </div>
                <h3 className="font-heading font-black text-sm text-slate-900">Match Officials & Referees</h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Coordinating with the MPFA Referees Board to conduct technical clinics, certification upgrades, and appointment of certified match referees for district fixtures.
                </p>
              </div>

              <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-2 hover:border-gdfa-red/40 transition">
                <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center font-bold">
                  <Users size={18} />
                </div>
                <h3 className="font-heading font-black text-sm text-slate-900">Youth Grassroots Development</h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Facilitating grassroots talent scouting programs, school football initiatives, and sub-junior talent development camps at premier sporting grounds in Gwalior.
                </p>
              </div>

              <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-2 hover:border-gdfa-red/40 transition">
                <div className="w-10 h-10 rounded-xl bg-purple-50 text-purple-700 flex items-center justify-center font-bold">
                  <FileText size={18} />
                </div>
                <h3 className="font-heading font-black text-sm text-slate-900">Secretariat Administration</h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Handling official correspondence with the Madhya Pradesh Football Association (MPFA), All India Football Federation (AIFF), and local government authorities.
                </p>
              </div>

              <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-2 hover:border-gdfa-red/40 transition">
                <div className="w-10 h-10 rounded-xl bg-slate-100 text-slate-700 flex items-center justify-center font-bold">
                  <Calendar size={18} />
                </div>
                <h3 className="font-heading font-black text-sm text-slate-900">Executive Committee Meetings</h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Convening Executive Working Council sessions, recording official meeting minutes, and implementing resolutions adopted by the GDFA governing body.
                </p>
              </div>
            </div>
          </section>

          {/* Official Secretariat Statement */}
          <section className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-4">
            <h2 className="font-heading font-black text-lg text-gdfa-navy uppercase tracking-wide">
              Secretary's Message to Gwalior Football Community
            </h2>
            <blockquote className="border-l-4 border-gdfa-red pl-4 sm:pl-6 text-slate-700 text-sm sm:text-base italic leading-relaxed">
              "{settings?.secretary_message || 'Through structured district leagues, grassroots coaching development, and transparent administration, the Gwalior District Football Association is committed to empowering young footballers across our district to represent Madhya Pradesh and India on national platforms.'}"
            </blockquote>
            <div className="pt-2">
              <span className="font-heading font-black text-slate-900 text-sm block">Vinay Kadam</span>
              <span className="text-xs text-gdfa-gold font-bold">Secretary, Gwalior District Football Association</span>
            </div>
          </section>

          {/* Navigation to Leadership & Homepage */}
          <section className="bg-slate-100 rounded-2xl p-6 flex flex-col sm:flex-row items-center justify-between gap-4 border border-slate-200">
            <div>
              <h3 className="font-heading font-black text-sm text-slate-900 uppercase">Explore GDFA Leadership</h3>
              <p className="text-xs text-slate-500">Learn more about the Executive Committee and governance charter of GDFA.</p>
            </div>
            <div className="flex items-center gap-3">
              <Link
                to="/president"
                className="text-xs font-bold text-gdfa-navy hover:text-gdfa-red bg-white px-3.5 py-2 rounded-xl border border-slate-200 shadow-2xs transition"
              >
                President Profile
              </Link>
              <Link
                to="/office-bearers"
                className="text-xs font-bold text-white bg-gdfa-navy hover:bg-gdfa-blue px-3.5 py-2 rounded-xl shadow-2xs transition"
              >
                All Office Bearers
              </Link>
            </div>
          </section>

        </main>
      </div>
    </>
  );
};

