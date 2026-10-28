import React, { useState, useEffect } from 'react';
import { contentService } from '../api/client';
import { FileText, Download, Calendar, Search, Shield, ArrowDownToLine } from 'lucide-react';
import { Badge } from '../components/common/Badge';
import { LoadingSpinner } from '../components/common/LoadingSpinner';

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
    <div className="space-y-12 pb-16">
      {/* Header Banner */}
      <section className="bg-gdfa-navy text-white py-16 px-4 sm:px-6 lg:px-8 border-b-4 border-gdfa-gold">
        <div className="max-w-7xl mx-auto">
          <span className="text-xs font-bold text-gdfa-gold uppercase tracking-widest block mb-2">
            Regulatory & Administrative Library
          </span>
          <h1 className="font-heading font-black text-3xl sm:text-5xl tracking-tight">
            Official Documents & Circulars
          </h1>
          <p className="text-slate-300 text-sm sm:text-base max-w-3xl mt-3">
            Download verified tournament regulations, player registration protocols, annual reports, and association circulars.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Search & Filter Bar */}
        <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
            <button
              onClick={() => setCategoryFilter('ALL')}
              className={`px-3.5 py-2 rounded-lg text-xs font-bold transition ${
                categoryFilter === 'ALL'
                  ? 'bg-gdfa-navy text-white shadow-xs'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              All Documents ({documents.length})
            </button>
            <button
              onClick={() => setCategoryFilter('REGULATION')}
              className={`px-3.5 py-2 rounded-lg text-xs font-bold transition ${
                categoryFilter === 'REGULATION'
                  ? 'bg-gdfa-navy text-white shadow-xs'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              Regulations & Rules
            </button>
            <button
              onClick={() => setCategoryFilter('CIRCULAR')}
              className={`px-3.5 py-2 rounded-lg text-xs font-bold transition ${
                categoryFilter === 'CIRCULAR'
                  ? 'bg-gdfa-navy text-white shadow-xs'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              Circulars & Notices
            </button>
            <button
              onClick={() => setCategoryFilter('AFFILIATION_FORM')}
              className={`px-3.5 py-2 rounded-lg text-xs font-bold transition ${
                categoryFilter === 'AFFILIATION_FORM'
                  ? 'bg-gdfa-navy text-white shadow-xs'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              Forms
            </button>
          </div>

          <div className="relative w-full sm:w-72">
            <Search size={15} className="absolute left-3 top-3 text-slate-400" />
            <input
              type="text"
              placeholder="Search circulars by keyword..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 text-xs rounded-lg pl-9 pr-3.5 py-2.5 outline-hidden focus:ring-2 focus:ring-gdfa-accent"
            />
          </div>
        </div>

        {/* Documents Table / Card List */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 divide-y divide-slate-100 overflow-hidden">
          {filteredDocs.map((doc) => (
            <div
              key={doc.id}
              className="p-6 hover:bg-slate-50 transition flex flex-col md:flex-row items-start md:items-center justify-between gap-4"
            >
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 rounded-xl bg-red-50 text-gdfa-red border border-red-100 flex items-center justify-center shrink-0 mt-0.5">
                  <FileText size={24} />
                </div>
                <div className="space-y-1">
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
                  className="inline-flex items-center gap-2 bg-gdfa-navy hover:bg-gdfa-blue text-white text-xs font-bold uppercase tracking-wider px-4 py-2.5 rounded-lg shadow-xs transition"
                >
                  <ArrowDownToLine size={14} />
                  <span>Download</span>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

