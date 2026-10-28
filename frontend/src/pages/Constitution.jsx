import React, { useState, useEffect } from 'react';
import { contentService } from '../api/client';
import { BookOpen, Shield, Download, FileText } from 'lucide-react';
import { LoadingSpinner } from '../components/common/LoadingSpinner';

export const Constitution = () => {
  const [page, setPage] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    contentService.getPage('constitution')
      .then((data) => setPage(data))
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <LoadingSpinner fullPage text="Loading Association Constitution..." />;

  return (
    <div className="space-y-12 pb-16">
      <section className="bg-gdfa-navy text-white py-16 px-4 sm:px-6 lg:px-8 border-b-4 border-gdfa-gold">
        <div className="max-w-7xl mx-auto">
          <span className="text-xs font-bold text-gdfa-gold uppercase tracking-widest block mb-2">
            Statutes & Bylaws
          </span>
          <h1 className="font-heading font-black text-3xl sm:text-5xl tracking-tight">
            GDFA Constitution & Regulations
          </h1>
          <p className="text-slate-300 text-sm sm:text-base max-w-3xl mt-3">
            Official legal statutes, regulatory authority, and disciplinary code of Gwalior District Football Association.
          </p>
        </div>
      </section>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-2xl p-8 sm:p-12 border border-slate-200 shadow-sm space-y-6">
          <div className="flex items-center justify-between pb-6 border-b border-slate-100">
            <div className="flex items-center space-x-3">
              <BookOpen size={28} className="text-gdfa-red" />
              <div>
                <h3 className="font-heading font-bold text-lg text-gdfa-navy">
                  Registered Constitution of GDFA
                </h3>
                <span className="text-xs text-slate-400">Under MP Societies Registration Act</span>
              </div>
            </div>
            <a
              href="https://www.the-aiff.com/media/uploads/2023/07/AIFF-Constitution-2023.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 bg-slate-900 hover:bg-gdfa-blue text-white text-xs font-semibold px-4 py-2 rounded-lg transition"
            >
              <Download size={14} />
              <span>Download PDF</span>
            </a>
          </div>

          <div
            className="prose prose-slate max-w-none text-slate-700 leading-relaxed space-y-4"
            dangerouslySetInnerHTML={{ __html: page?.content || '<p>Official Constitution loaded from GDFA records.</p>' }}
          />
        </div>
      </div>
    </div>
  );
};

