import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { contentService } from '../api/client';
import { FileText, Download, Calendar, Search, Shield, ArrowDownToLine } from 'lucide-react';
import { Badge } from '../components/common/Badge';
import { LoadingSpinner } from '../components/common/LoadingSpinner';
import { SEO } from '../components/common/SEO';

export const Documents = () => {
  const [documents, setDocuments] = useState([]);
  const [categoryFilter, setCategoryFilter] = useState('ALL');
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    contentService.getDocuments()
      .then((data) => setDocuments(data?.results || data || []))
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <LoadingSpinner fullPage text="Loading Official Documents..." />;

  const filteredDocs = documents.filter((d) => {
    const matchesCat = categoryFilter === 'ALL' || d.category === categoryFilter;
    const matchesSearch = !search || d.title.toLowerCase().includes(search.toLowerCase()) || d.description.toLowerCase().includes(search.toLowerCase());
    return matchesCat && matchesSearch;
  });

  return (
    <div className="space-y-8 sm:space-y-12 pb-16">
      <SEO
        title="Official Documents & Circulars | GDFA Downloads"
        description="Download official tournament rulebooks, club affiliation forms, player transfer forms, and administrative circulars from GDFA Gwalior."
        canonical="https://www.gdfa.in/documents"
        breadcrumbs={[
          { name: "Home", url: "/" },
          { name: "Documents", url: "/documents" }
        ]}
        keywords="GDFA Documents, Tournament Regulations PDF, Club Affiliation Form, AIFF CRS Transfer, Football Circulars Gwalior"
      />
      {/* Header Banner */}
      <section className="bg-gdfa-navy text-white py-10 sm:py-16 px-3.5 sm:px-6 lg:px-8 border-b-4 border-gdfa-red relative overflow-hidden">
        <div className="max-w-7xl mx-auto space-y-3 relative z-10">
          <div className="flex items-center space-x-2 text-[11px] sm:text-xs font-extrabold uppercase tracking-widest text-gdfa-gold">
            <Link to="/" className="hover:text-white transition">Home</Link>
            <span>/</span>
            <span className="text-white">Documents & Circulars</span>
          </div>
          <h1 className="font-heading font-black text-2xl xs:text-3xl sm:text-4xl lg:text-5xl text-white tracking-tight">
            Official Documents & Circulars
          </h1>
          <p className="text-slate-300 text-xs sm:text-base max-w-3xl leading-relaxed font-normal">
            Download verified tournament regulations, player registration protocols, annual administrative reports, and statutory forms.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 space-y-6 sm:space-y-8">
        {/* Search & Filter Bar */}
        <div className="bg-white rounded-2xl p-3 sm:p-5 border border-slate-200 shadow-xs flex flex-col md:flex-row justify-between items-stretch md:items-center gap-3 sm:gap-4">
          <div className="flex items-center gap-1.5 sm:gap-2 overflow-x-auto pb-1 md:pb-0 scrollbar-none">
            <button
              onClick={() => setCategoryFilter('ALL')}
              className={`shrink-0 px-3 sm:px-4 py-2 sm:py-2.5 rounded-xl text-[11px] sm:text-xs font-bold transition ${
                categoryFilter === 'ALL'
                  ? 'bg-gdfa-navy text-white shadow-xs'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              All Documents ({documents.length})
            </button>
            <button
              onClick={() => setCategoryFilter('REGULATION')}
              className={`shrink-0 px-3 sm:px-4 py-2 sm:py-2.5 rounded-xl text-[11px] sm:text-xs font-bold transition ${
                categoryFilter === 'REGULATION'
                  ? 'bg-gdfa-navy text-white shadow-xs'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              Regulations & Rules
            </button>
            <button
              onClick={() => setCategoryFilter('CIRCULAR')}
              className={`shrink-0 px-4 py-2.5 rounded-xl text-xs font-bold transition ${
                categoryFilter === 'CIRCULAR'
                  ? 'bg-gdfa-navy text-white shadow-xs'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              Circulars & Notices
            </button>
            <button
              onClick={() => setCategoryFilter('AFFILIATION_FORM')}
              className={`shrink-0 px-4 py-2.5 rounded-xl text-xs font-bold transition ${
                categoryFilter === 'AFFILIATION_FORM'
                  ? 'bg-gdfa-navy text-white shadow-xs'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              Forms
            </button>
          </div>

          <div className="relative w-full md:w-72">
            <Search size={16} className="absolute left-3.5 top-3 text-slate-400" />
            <input
              type="text"
              placeholder="Search circulars by keyword..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 text-xs sm:text-sm rounded-xl pl-10 pr-4 py-2.5 outline-hidden focus:ring-2 focus:ring-gdfa-accent transition"
            />
          </div>
        </div>

        {/* Documents Table / Card List */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 divide-y divide-slate-100 overflow-hidden">
          {filteredDocs.map((doc) => (
            <div
              key={doc.id}
              className="p-5 sm:p-6 hover:bg-slate-50 transition flex flex-col md:flex-row items-start md:items-center justify-between gap-4"
            >
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 rounded-xl bg-red-50 text-gdfa-red border border-red-100 flex items-center justify-center shrink-0 mt-0.5 shadow-xs">
                  <FileText size={22} />
                </div>
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-gdfa-blue bg-blue-50 px-2 py-0.5 rounded border border-blue-100">
                      {doc.category_display}
                    </span>
                    <span className="text-[11px] font-semibold text-slate-400">
                      Version {doc.version} • {new Date(doc.issue_date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                    </span>
                  </div>
                  <h3 className="font-heading font-black text-slate-900 text-base leading-snug">
                    {doc.title}
                  </h3>
                  <p className="text-xs text-slate-500 leading-relaxed max-w-3xl">
                    {doc.description}
                  </p>
                </div>
              </div>

              <div className="flex items-center space-x-4 shrink-0 w-full md:w-auto justify-between md:justify-end border-t md:border-t-0 pt-3 md:pt-0 border-slate-100">
                <span className="text-xs font-mono text-slate-400 font-semibold">{doc.file_size}</span>
                <a
                  href={doc.file_url || doc.file || '#'}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-gdfa-navy hover:bg-gdfa-blue text-white text-xs font-bold uppercase tracking-wider px-4 py-2.5 rounded-xl shadow-xs transition"
                >
                  <ArrowDownToLine size={14} />
                  <span>Download</span>
                </a>
              </div>
            </div>
          ))}

          {filteredDocs.length === 0 && (
            <div className="text-center py-16 space-y-2">
              <FileText size={40} className="mx-auto text-slate-300" />
              <h4 className="font-heading font-bold text-slate-700">No documents found</h4>
              <p className="text-xs text-slate-400">Try adjusting your search query or filter tags.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

