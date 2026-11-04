import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { contentService } from '../api/client';
import { BookOpen, Shield, Download, FileText, CheckCircle2 } from 'lucide-react';
import { LoadingSpinner } from '../components/common/LoadingSpinner';
import { SEO } from '../components/common/SEO';

export const Constitution = () => {
  const [page, setPage] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    contentService.getPage('constitution')
      .then((data) => setPage(data))
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <LoadingSpinner fullPage text="Loading Association Constitution & Bylaws..." />;

  return (
    <div className="space-y-8 sm:space-y-12 pb-20">
      <SEO
        title="Constitution & Statutes | Gwalior District Football Association"
        description="Official legal constitution, statutory frameworks, regulatory codes, and disciplinary bylaws governing the Gwalior District Football Association (GDFA)."
        canonical="https://www.gdfa.in/constitution"
        breadcrumbs={[
          { name: "Home", url: "/" },
          { name: "Constitution", url: "/constitution" }
        ]}
        keywords="GDFA Constitution, Football Association Statutes, GDFA Bylaws, MP Societies Registration Act, District Football Rules"
      />
      <section className="bg-gdfa-navy text-white py-10 sm:py-16 px-3.5 sm:px-6 lg:px-8 border-b-4 border-gdfa-red relative overflow-hidden">
        <div className="max-w-7xl mx-auto space-y-3 relative z-10">
          <div className="flex items-center space-x-2 text-[11px] sm:text-xs font-extrabold uppercase tracking-widest text-gdfa-gold">
            <Link to="/" className="hover:text-white transition">Home</Link>
            <span>/</span>
            <Link to="/about" className="hover:text-white transition">About</Link>
            <span>/</span>
            <span className="text-white">Constitution</span>
          </div>
          <h1 className="font-heading font-black text-2xl xs:text-3xl sm:text-4xl lg:text-5xl text-white tracking-tight">
            GDFA Constitution & Statutes
          </h1>
          <p className="text-slate-300 text-xs sm:text-base max-w-3xl leading-relaxed font-normal">
            Official legal statutes, regulatory authority, disciplinary codes, and governance bylaws of Gwalior District Football Association.
          </p>
        </div>
      </section>

      <div className="max-w-4xl mx-auto px-3.5 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl p-4 sm:p-10 border border-slate-200 shadow-xs space-y-4 sm:space-y-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between pb-4 sm:pb-6 border-b border-slate-100 gap-3 sm:gap-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-red-50 text-gdfa-red border border-red-100 flex items-center justify-center shrink-0">
                <BookOpen size={20} className="sm:hidden" />
                <BookOpen size={24} className="hidden sm:block" />
              </div>
              <div>
                <h3 className="font-heading font-black text-base sm:text-xl text-gdfa-navy">
                  Registered Constitution of GDFA
                </h3>
                <span className="text-[11px] sm:text-xs text-slate-500 font-semibold block">Under MP Societies Registration Act 1973</span>
              </div>
            </div>
            <a
              href="https://www.the-aiff.com/media/uploads/2023/07/AIFF-Constitution-2023.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-gdfa-navy hover:bg-gdfa-red text-white text-[11px] sm:text-xs font-extrabold uppercase tracking-wider px-4 py-2.5 sm:px-5 sm:py-3 rounded-lg transition shadow-xs"
            >
              <Download size={14} />
              <span>Download Official PDF</span>
            </a>
          </div>

          <div
            className="prose prose-slate max-w-none text-slate-800 leading-relaxed space-y-3 sm:space-y-4 text-xs sm:text-sm font-sans"
            dangerouslySetInnerHTML={{ __html: page?.content || '<p>Official Constitution loaded from GDFA records.</p>' }}
          />

          <div className="pt-4 sm:pt-6 border-t border-slate-100 flex flex-col xs:flex-row xs:items-center justify-between text-xs text-slate-500 gap-1.5">
            <span className="flex items-center gap-1.5 font-bold text-emerald-700">
              <CheckCircle2 size={14} />
              <span>Certified Official Document</span>
            </span>
            <span className="font-mono text-[10px] sm:text-[11px]">Amended Edition 2024</span>
          </div>
        </div>
      </div>
    </div>
  );
};
