import React from 'react';
import { Link } from 'react-router-dom';
import { Shield, Home, ArrowLeft } from 'lucide-react';
import { SEO } from '../components/common/SEO';

export const NotFound = () => {
  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4 py-16">
      <SEO
        title="404 Page Not Found | GDFA"
        description="The requested page could not be located in the GDFA database registry."
        noindex={true}
      />
      <div className="max-w-md w-full text-center bg-white p-10 rounded-3xl border border-slate-200 shadow-sm space-y-5">
        <div className="w-16 h-16 rounded-2xl bg-red-50 text-gdfa-red mx-auto flex items-center justify-center font-black text-2xl">
          404
        </div>
        <h1 className="font-heading font-black text-2xl text-gdfa-navy">
          Page Not Found
        </h1>
        <p className="text-xs text-slate-500 leading-relaxed">
          The requested official record or page could not be located in the GDFA database registry. It may have moved or been archived.
        </p>
        <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            to="/"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 bg-gdfa-navy hover:bg-gdfa-blue text-white text-xs font-bold uppercase tracking-wider px-5 py-2.5 rounded-lg transition"
          >
            <Home size={14} />
            <span>Return Home</span>
          </Link>
          <Link
            to="/competitions"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold uppercase tracking-wider px-5 py-2.5 rounded-lg transition"
          >
            <span>Competitions</span>
          </Link>
        </div>
      </div>
    </div>
  );
};

