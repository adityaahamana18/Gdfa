import React from 'react';
import { Link } from 'react-router-dom';
import { SEO } from '../components/common/SEO';
import { 
  Crown, Shield, Award, Mail, Phone, MapPin, 
  CheckCircle2, ArrowRight, Briefcase, Trophy, Users, Compass 
} from 'lucide-react';
import { InfiniteMarquee } from '../components/common/InfiniteMarquee';

export const PresidentProfile = ({ settings }) => {
  const pageTitle = "Jyoditya Bhadoriya – President, GDFA | Gwalior District Football Association";
  const pageDescription = "Official leadership profile of Jyoditya Bhadoriya, President of the Gwalior District Football Association (GDFA). Leading district football administration, sporting infrastructure development, and policy.";
  const canonicalUrl = "https://www.gdfa.in/president";

  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": "https://www.gdfa.in/president#person",
    "name": "Jyoditya Bhadoriya",
    "honorificPrefix": "Mr.",
    "jobTitle": "President",
    "worksFor": {
      "@type": "SportsOrganization",
      "@id": "https://www.gdfa.in/#organization",
      "name": "Gwalior District Football Association",
      "alternateName": ["GDFA", "GDFA Gwalior", "Gwalior Football Association"],
      "url": "https://www.gdfa.in/",
      "logo": "https://www.gdfa.in/logo.png"
    },
    "url": canonicalUrl,
    "image": "https://www.gdfa.in/images/president-jyoditya-bhadoriya.jpg",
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
    { name: "Jyoditya Bhadoriya (President)", url: "/president" }
  ];

  return (
    <>
      <SEO
        title={pageTitle}
        description={pageDescription}
        canonical={canonicalUrl}
        ogType="profile"
        ogImage="/images/president-jyoditya-bhadoriya.jpg"
        schema={personSchema}
        breadcrumbs={breadcrumbs}
        keywords="GDFA President, Jyoditya Bhadoriya, GDFA President Jyoditya Bhadoriya, Gwalior District Football Association President, GDFA Leadership, GDFA Gwalior President"
      />

      <div className="bg-slate-50 min-h-screen text-slate-800">
        {/* Breadcrumb Navigation Bar */}
        <div className="bg-gdfa-dark text-slate-300 py-3 px-4 sm:px-8 border-b border-white/10 text-xs">
          <div className="max-w-7xl mx-auto flex items-center space-x-2">
            <Link to="/" className="hover:text-white transition">Home</Link>
            <span>/</span>
            <Link to="/office-bearers" className="hover:text-white transition">GDFA Office Bearers</Link>
            <span>/</span>
            <span className="text-gdfa-gold font-bold">Jyoditya Bhadoriya (President)</span>
          </div>
        </div>

        {/* Hero Leadership Profile Header */}
        <section className="bg-gradient-to-b from-gdfa-dark via-gdfa-navy to-gdfa-dark text-white py-12 sm:py-16 px-4 sm:px-8 relative overflow-hidden">
          <div className="absolute inset-0 bg-grid-pattern opacity-10 pointer-events-none" />
          <div className="max-w-7xl mx-auto relative z-10">
            <div className="flex flex-col md:flex-row items-center md:items-start gap-8 lg:gap-12">
              
              {/* Profile Photograph Container */}
              <div className="w-48 sm:w-56 md:w-64 aspect-[3/4] rounded-3xl overflow-hidden bg-slate-900 border-4 border-amber-400/40 shadow-2xl relative shrink-0 flex items-center justify-center group">
                <img
                  src="/images/president-jyoditya-bhadoriya.jpg"
                  alt="Jyoditya Bhadoriya, President of Gwalior District Football Association (GDFA)"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="eager"
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src = '/placeholder-person.jpg';
                  }}
                />
                <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-3 text-center">
                  <span className="text-[10px] font-mono uppercase tracking-widest text-amber-300 font-bold">
                    Executive Board Chair
                  </span>
                </div>
              </div>

              {/* Leadership Identity & Title */}
              <div className="flex-1 text-center md:text-left space-y-4">
                <div className="inline-flex items-center gap-2 bg-amber-500/20 text-amber-300 border border-amber-400/40 px-3.5 py-1 rounded-full text-xs font-black uppercase tracking-wider">
                  <Crown size={13} />
                  <span>Executive Board President</span>
                </div>

                <h1 className="font-heading font-black text-2xl sm:text-3xl lg:text-4xl text-white tracking-tight leading-tight">
                  Jyoditya Bhadoriya
                </h1>

                <p className="text-base sm:text-lg text-gdfa-gold font-bold tracking-wide">
                  President – Gwalior District Football Association (GDFA)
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
                    <span>Elected Office Bearer</span>
                  </span>
                </div>

                <p className="text-sm text-slate-300 leading-relaxed max-w-3xl pt-2">
                  As President of the Gwalior District Football Association (GDFA), Mr. Jyoditya Bhadoriya provides strategic leadership to district football governance, expanding grassroots infrastructure, fostering club development, and upholding the integrity of district competitions across Gwalior.
                </p>

                {/* Quick CTA Links */}
                <div className="pt-3 flex flex-wrap items-center justify-center md:justify-start gap-3">
                  <Link
                    to="/secretary-vinay-kadam"
                    className="inline-flex items-center gap-1.5 bg-white/10 hover:bg-white/20 text-white px-4 py-2 rounded-xl text-xs font-bold border border-white/20 transition"
                  >
                    <span>Secretary Vinay Kadam Profile</span>
                    <ArrowRight size={13} />
                  </Link>
                  <Link
                    to="/office-bearers"
                    className="inline-flex items-center gap-1.5 bg-gdfa-red hover:bg-gdfa-crimson text-white px-4 py-2 rounded-xl text-xs font-bold shadow-md transition"
                  >
                    <Users size={13} />
                    <span>All GDFA Office Bearers</span>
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
          
          {/* Key Presidential Vision Grid */}
          <section className="space-y-4">
            <div className="border-b border-slate-200 pb-3">
              <h2 className="font-heading font-black text-xl text-gdfa-navy uppercase tracking-wide flex items-center gap-2">
                <Compass size={20} className="text-gdfa-gold" />
                <span>Governance Vision & Leadership Mandate</span>
              </h2>
              <p className="text-xs text-slate-500 mt-1">
                Fostering an inclusive, competitive, and institutional environment for football in Gwalior.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-2 hover:border-amber-400 transition">
                <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-700 flex items-center justify-center font-bold">
                  <Trophy size={18} />
                </div>
                <h3 className="font-heading font-black text-sm text-slate-900">Premier District Competitions</h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Elevating the prestige and competitive standard of the Gwalior District Football League and knockout championships.
                </p>
              </div>

              <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-2 hover:border-amber-400 transition">
                <div className="w-10 h-10 rounded-xl bg-red-50 text-gdfa-red flex items-center justify-center font-bold">
                  <Shield size={18} />
                </div>
                <h3 className="font-heading font-black text-sm text-slate-900">Institutional Governance</h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Ensuring strict adherence to AIFF and MPFA regulatory frameworks, financial accountability, and democratic representation.
                </p>
              </div>

              <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-2 hover:border-amber-400 transition">
                <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-700 flex items-center justify-center font-bold">
                  <Users size={18} />
                </div>
                <h3 className="font-heading font-black text-sm text-slate-900">Grassroots & Youth Pathways</h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Enabling access to quality pitches, certified coaching, and youth talent development programs across all sectors of Gwalior.
                </p>
              </div>
            </div>
          </section>

          {/* Official Presidential Address */}
          <section className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-4">
            <h2 className="font-heading font-black text-lg text-gdfa-navy uppercase tracking-wide">
              Presidential Address
            </h2>
            <blockquote className="border-l-4 border-amber-500 pl-4 sm:pl-6 text-slate-700 text-sm sm:text-base italic leading-relaxed">
              "{settings?.president_message || 'Welcome to the official digital portal of the Gwalior District Football Association. GDFA remains committed to nurturing youth grassroots talent, developing accredited coaches and referees, and conducting premier football leagues across Gwalior district.'}"
            </blockquote>
            <div className="pt-2">
              <span className="font-heading font-black text-slate-900 text-sm block">Jyoditya Bhadoriya</span>
              <span className="text-xs text-gdfa-gold font-bold">President, Gwalior District Football Association (GDFA)</span>
            </div>
          </section>

          {/* Internal Navigation */}
          <section className="bg-slate-100 rounded-2xl p-6 flex flex-col sm:flex-row items-center justify-between gap-4 border border-slate-200">
            <div>
              <h3 className="font-heading font-black text-sm text-slate-900 uppercase">Meet the Secretariat</h3>
              <p className="text-xs text-slate-500">Discover more about GDFA Secretary Vinay Kadam and the executive working council.</p>
            </div>
            <div className="flex items-center gap-3">
              <Link
                to="/secretary-vinay-kadam"
                className="text-xs font-bold text-gdfa-navy hover:text-gdfa-red bg-white px-3.5 py-2 rounded-xl border border-slate-200 shadow-2xs transition"
              >
                Secretary Vinay Kadam
              </Link>
              <Link
                to="/office-bearers"
                className="text-xs font-bold text-white bg-gdfa-navy hover:bg-gdfa-blue px-3.5 py-2 rounded-xl shadow-2xs transition"
              >
                GDFA Office Bearers
              </Link>
            </div>
          </section>

        </main>
      </div>
    </>
  );
};

