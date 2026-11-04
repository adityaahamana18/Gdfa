import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { SEO } from '../components/common/SEO';
import { governanceService } from '../api/client';
import { 
  Users, Crown, Briefcase, Award, Shield, CheckCircle2, 
  ArrowRight, Mail, Phone, ExternalLink, Star 
} from 'lucide-react';
import { InfiniteMarquee } from '../components/common/InfiniteMarquee';
import { LoadingSpinner } from '../components/common/LoadingSpinner';

export const OfficeBearers = ({ settings }) => {
  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(true);

  const pageTitle = "GDFA Office Bearers & Executive Committee | Gwalior District Football Association";
  const pageDescription = "Official directory of elected office bearers, executive committee members, and council leadership of the Gwalior District Football Association (GDFA), affiliated to MPFA and AIFF.";
  const canonicalUrl = "https://www.gdfa.in/office-bearers";

  useEffect(() => {
    const fetchMembers = async () => {
      try {
        const data = await governanceService.getMembers();
        const list = Array.isArray(data) ? data : (data?.results || []);
        setMembers(list);
      } catch (err) {
        console.error("Failed to load committee members:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchMembers();
  }, []);

  const breadcrumbs = [
    { name: "Home", url: "/" },
    { name: "GDFA Office Bearers & Leadership", url: "/office-bearers" }
  ];

  // ItemList schema of office bearers
  const officeBearersSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "name": "GDFA Office Bearers & Executive Committee",
    "description": pageDescription,
    "url": canonicalUrl,
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "item": {
          "@type": "Person",
          "name": "Jyoditya Bhadoriya",
          "jobTitle": "President",
          "url": "https://www.gdfa.in/president",
          "worksFor": {
            "@type": "SportsOrganization",
            "name": "Gwalior District Football Association",
            "url": "https://www.gdfa.in/"
          }
        }
      },
      {
        "@type": "ListItem",
        "position": 2,
        "item": {
          "@type": "Person",
          "name": "Vinay Kadam",
          "jobTitle": "Secretary",
          "url": "https://www.gdfa.in/secretary-vinay-kadam",
          "worksFor": {
            "@type": "SportsOrganization",
            "name": "Gwalior District Football Association",
            "url": "https://www.gdfa.in/"
          }
        }
      }
    ]
  };

  return (
    <>
      <SEO
        title={pageTitle}
        description={pageDescription}
        canonical={canonicalUrl}
        ogType="website"
        ogImage="/logo.png"
        schema={officeBearersSchema}
        breadcrumbs={breadcrumbs}
        keywords="GDFA Office Bearers, GDFA Executive Committee, GDFA Secretary, GDFA President, Vinay Kadam, Jyoditya Bhadoriya, Gwalior District Football Association Governance"
      />

      <div className="bg-slate-50 min-h-screen text-slate-800">
        {/* Breadcrumb Navigation */}
        <div className="bg-gdfa-dark text-slate-300 py-3 px-4 sm:px-8 border-b border-white/10 text-xs">
          <div className="max-w-7xl mx-auto flex items-center space-x-2">
            <Link to="/" className="hover:text-white transition">Home</Link>
            <span>/</span>
            <span className="text-gdfa-gold font-bold">GDFA Office Bearers</span>
          </div>
        </div>

        {/* Hero Section */}
        <section className="bg-gradient-to-b from-gdfa-dark via-gdfa-navy to-gdfa-dark text-white py-12 sm:py-16 px-4 sm:px-8 relative overflow-hidden text-center">
          <div className="absolute inset-0 bg-grid-pattern opacity-10 pointer-events-none" />
          <div className="max-w-4xl mx-auto relative z-10 space-y-4">
            <div className="inline-flex items-center gap-2 bg-gdfa-red/20 text-gdfa-red border border-gdfa-red/30 px-3.5 py-1 rounded-full text-xs font-black uppercase tracking-wider">
              <Shield size={13} />
              <span>Official Governance Directory</span>
            </div>

            <h1 className="font-heading font-black text-2xl sm:text-3xl lg:text-4xl text-white tracking-tight uppercase">
              GDFA Office Bearers & Executive Committee
            </h1>

            <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl mx-auto">
              Elected office bearers and executive members governing football across Gwalior district under the charter of the Madhya Pradesh Football Association (MPFA) and the All India Football Federation (AIFF).
            </p>
          </div>
        </section>

        {/* Marquee Banner */}
        <InfiniteMarquee />

        {/* Main Content Directory */}
        <main className="max-w-7xl mx-auto py-12 px-4 sm:px-8 space-y-12">
          
          {/* Featured Key Leadership Profiles (President & Secretary) */}
          <section className="space-y-6">
            <div className="border-b border-slate-200 pb-3">
              <h2 className="font-heading font-black text-lg text-gdfa-navy uppercase tracking-wide flex items-center gap-2">
                <Crown size={18} className="text-amber-500" />
                <span>Primary Executive Leadership</span>
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Chief executive officers responsible for district policy, administration, and sanctioning.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* President Card */}
              <div className="bg-white rounded-3xl p-6 border-2 border-amber-200/80 shadow-md hover:shadow-xl transition-all duration-300 flex flex-col sm:flex-row items-center sm:items-start gap-5 group">
                <div className="w-28 sm:w-32 aspect-[3/4] rounded-2xl overflow-hidden bg-slate-900 border-2 border-amber-300 relative shrink-0 shadow-inner">
                  <img
                    src="/images/president-jyoditya-bhadoriya.jpg"
                    alt="Mr. Jyoditya Bhadoriya – President of Gwalior District Football Association (GDFA)"
                    className="w-full h-full object-cover transition-transform group-hover:scale-105"
                    loading="lazy"
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src = '/placeholder-person.jpg';
                    }}
                  />
                </div>
                <div className="flex-1 space-y-2 text-center sm:text-left">
                  <div className="inline-flex items-center gap-1.5 bg-amber-50 text-amber-900 border border-amber-200 text-[10px] font-black uppercase tracking-wider px-2.5 py-0.5 rounded-full">
                    <Crown size={11} className="text-amber-600" />
                    <span>President</span>
                  </div>
                  <h3 className="font-heading font-black text-lg text-slate-900 group-hover:text-gdfa-red transition">
                    Mr. Jyoditya Bhadoriya
                  </h3>
                  <span className="text-xs text-gdfa-gold font-bold block">
                    Executive Board Chair • GDFA
                  </span>
                  <p className="text-xs text-slate-600 line-clamp-3 leading-relaxed">
                    Guiding football governance, youth sports development, and premier tournaments across Gwalior district.
                  </p>
                  <div className="pt-2">
                    <Link
                      to="/president"
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-gdfa-navy hover:text-gdfa-red group-hover:underline transition"
                    >
                      <span>View Full President Profile</span>
                      <ArrowRight size={13} />
                    </Link>
                  </div>
                </div>
              </div>

              {/* Secretary Card */}
              <div className="bg-white rounded-3xl p-6 border-2 border-red-200/80 shadow-md hover:shadow-xl transition-all duration-300 flex flex-col sm:flex-row items-center sm:items-start gap-5 group">
                <div className="w-28 sm:w-32 aspect-[3/4] rounded-2xl overflow-hidden bg-slate-900 border-2 border-red-300 relative shrink-0 shadow-inner">
                  <img
                    src="/images/secretary-vinay-kadam.jpg"
                    alt="Mr. Vinay Kadam – Secretary of Gwalior District Football Association (GDFA)"
                    className="w-full h-full object-cover transition-transform group-hover:scale-105"
                    loading="lazy"
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src = '/placeholder-person.jpg';
                    }}
                  />
                </div>
                <div className="flex-1 space-y-2 text-center sm:text-left">
                  <div className="inline-flex items-center gap-1.5 bg-red-50 text-gdfa-red border border-red-200 text-[10px] font-black uppercase tracking-wider px-2.5 py-0.5 rounded-full">
                    <Briefcase size={11} />
                    <span>Secretary</span>
                  </div>
                  <h3 className="font-heading font-black text-lg text-slate-900 group-hover:text-gdfa-red transition">
                    Mr. Vinay Kadam
                  </h3>
                  <span className="text-xs text-gdfa-gold font-bold block">
                    District Secretariat Head • GDFA
                  </span>
                  <p className="text-xs text-slate-600 line-clamp-3 leading-relaxed">
                    Directing district competitions, club affiliations, referee accreditation, and administrative secretariat functions.
                  </p>
                  <div className="pt-2">
                    <Link
                      to="/secretary-vinay-kadam"
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-gdfa-red hover:text-gdfa-crimson group-hover:underline transition"
                    >
                      <span>View Full Secretary Profile</span>
                      <ArrowRight size={13} />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Full Committee Directory */}
          <section className="space-y-6">
            <div className="border-b border-slate-200 pb-3 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
              <div>
                <h2 className="font-heading font-black text-lg text-gdfa-navy uppercase tracking-wide flex items-center gap-2">
                  <Users size={18} className="text-gdfa-red" />
                  <span>Executive Council & Office Bearers Directory</span>
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  Complete register of certified GDFA office bearers and committee members.
                </p>
              </div>
              <Link
                to="/governance"
                className="text-xs font-bold text-gdfa-navy hover:text-gdfa-red underline"
              >
                View Detailed Governance Structure →
              </Link>
            </div>

            {loading ? (
              <div className="py-12 flex justify-center">
                <LoadingSpinner text="Loading official directory..." />
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {members.map((member) => {
                  const dLower = (member.designation || '').toLowerCase();
                  const isPresident = dLower.includes('president') && !dLower.includes('vice');
                  const isSecretary = dLower.includes('secretary') && !dLower.includes('vice');
                  const isVP = dLower.includes('vice');
                  const isTreasurer = dLower.includes('treasurer');

                  const photo = member.photo_url || (isPresident ? '/images/president-jyoditya-bhadoriya.jpg' : isSecretary ? '/images/secretary-vinay-kadam.jpg' : null);

                  let linkTarget = null;
                  if (isSecretary) linkTarget = "/secretary-vinay-kadam";
                  else if (isPresident) linkTarget = "/president";

                  return (
                    <div
                      key={member.id}
                      className="bg-white rounded-2xl p-4 border border-slate-200 shadow-2xs hover:shadow-md hover:border-gdfa-red/40 transition flex items-center gap-4 group"
                    >
                      <div className="w-16 h-20 rounded-xl overflow-hidden bg-slate-900 shrink-0 relative flex items-center justify-center border border-slate-200">
                        {photo ? (
                          <img
                            src={photo}
                            alt={`${member.name} – ${member.designation}, GDFA`}
                            className="w-full h-full object-cover"
                            loading="lazy"
                            onError={(e) => {
                              e.currentTarget.onerror = null;
                              e.currentTarget.src = '/placeholder-person.jpg';
                            }}
                          />
                        ) : (
                          <Users size={20} className="text-slate-400" />
                        )}
                      </div>

                      <div className="flex-1 min-w-0">
                        <span className="inline-block text-[9.5px] font-bold uppercase tracking-wider text-slate-500 mb-0.5 truncate max-w-full">
                          {member.designation}
                        </span>
                        <h4 className="font-heading font-black text-sm text-slate-900 group-hover:text-gdfa-red transition truncate">
                          {member.name}
                        </h4>
                        <span className="text-[10px] text-gdfa-gold font-bold block truncate">
                          Gwalior District Football Association
                        </span>

                        {linkTarget && (
                          <Link
                            to={linkTarget}
                            className="inline-flex items-center gap-1 text-[11px] font-bold text-gdfa-red hover:underline mt-1"
                          >
                            <span>Profile</span>
                            <ArrowRight size={10} />
                          </Link>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </section>

          {/* Quick Authority Links */}
          <section className="bg-slate-100 rounded-2xl p-6 border border-slate-200 text-center space-y-3">
            <h3 className="font-heading font-black text-sm text-slate-900 uppercase">
              Affiliation & Regulatory Framework
            </h3>
            <p className="text-xs text-slate-600 max-w-2xl mx-auto leading-relaxed">
              The Gwalior District Football Association functions under the constitutional mandate of the Madhya Pradesh Football Association (MPFA) and the All India Football Federation (AIFF).
            </p>
            <div className="flex flex-wrap justify-center gap-3 pt-1">
              <Link to="/constitution" className="text-xs font-bold text-gdfa-navy hover:text-gdfa-red underline">
                GDFA Constitution & Statutes
              </Link>
              <span className="text-slate-400">•</span>
              <Link to="/clubs" className="text-xs font-bold text-gdfa-navy hover:text-gdfa-red underline">
                Affiliated Clubs Register
              </Link>
              <span className="text-slate-400">•</span>
              <Link to="/contact" className="text-xs font-bold text-gdfa-navy hover:text-gdfa-red underline">
                Secretariat Official Contact
              </Link>
            </div>
          </section>

        </main>
      </div>
    </>
  );
};

