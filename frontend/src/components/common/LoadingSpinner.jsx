import React from 'react';

export const LoadingSpinner = ({ text = 'Loading GDFA records...', fullPage = false }) => {
  const content = (
    <div className="flex flex-col items-center justify-center p-6 sm:p-8 space-y-4">
      {/* Ultra-Smooth 1-Way Waving Football Pitch Stage */}
      <div className="relative w-64 sm:w-72 h-24 flex items-center overflow-hidden">
        {/* Glowing SVG Wave Trail (Left -> Right) */}
        <svg
          viewBox="0 0 200 80"
          preserveAspectRatio="none"
          className="absolute inset-0 w-full h-full overflow-visible"
        >
          <defs>
            <linearGradient id="spinnerWaveGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#10B981" stopOpacity="0.15" />
              <stop offset="50%" stopColor="#F4A261" stopOpacity="0.85" />
              <stop offset="100%" stopColor="#E63946" stopOpacity="1" />
            </linearGradient>
          </defs>
          <path
            d="M 0 40 Q 50 2, 100 40 T 200 40"
            pathLength="100"
            fill="none"
            stroke="#E63946"
            strokeWidth="8"
            strokeLinecap="round"
            strokeDasharray="42 140"
            opacity="0.2"
            className="animate-gdfa-spinner-wave-ribbon"
          />
          <path
            d="M 0 40 Q 50 2, 100 40 T 200 40"
            pathLength="100"
            fill="none"
            stroke="url(#spinnerWaveGrad)"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeDasharray="42 140"
            className="animate-gdfa-spinner-wave-ribbon"
          />
        </svg>

        {/* 1-Way Waving Spinning Football */}
        <div className="w-full h-full animate-gdfa-spinner-wave-x pointer-events-none">
          <div className="w-full h-full animate-gdfa-spinner-wave-y relative">
            <div className="absolute top-1/2 left-0 -mt-4 -ml-4 w-8 h-8 animate-gdfa-spinner-spin select-none">
              <svg viewBox="0 0 100 100" className="w-full h-full">
                <defs>
                  <radialGradient id="miniBallSphere" cx="35%" cy="30%" r="68%">
                    <stop offset="0%" stopColor="#FFFFFF" />
                    <stop offset="45%" stopColor="#F1F5F9" />
                    <stop offset="78%" stopColor="#CBD5E1" />
                    <stop offset="100%" stopColor="#1E293B" />
                  </radialGradient>
                </defs>
                <circle cx="50" cy="50" r="47" fill="url(#miniBallSphere)" stroke="#0F172A" strokeWidth="3" />
                <polygon points="50,30 68,43 61,64 39,64 32,43" fill="#0F172A" />
                <line x1="50" y1="30" x2="50" y2="4" stroke="#0F172A" strokeWidth="2.8" strokeLinecap="round" />
                <line x1="68" y1="43" x2="94" y2="35" stroke="#0F172A" strokeWidth="2.8" strokeLinecap="round" />
                <line x1="61" y1="64" x2="78" y2="92" stroke="#0F172A" strokeWidth="2.8" strokeLinecap="round" />
                <line x1="39" y1="64" x2="22" y2="92" stroke="#0F172A" strokeWidth="2.8" strokeLinecap="round" />
                <line x1="32" y1="43" x2="6" y2="35" stroke="#0F172A" strokeWidth="2.8" strokeLinecap="round" />
                <circle cx="34" cy="24" r="5" fill="#FFFFFF" opacity="0.85" />
              </svg>
            </div>
          </div>
        </div>
      </div>

      {/* Crystal-Clear, High-Contrast Typography */}
      <div className="text-center space-y-1 max-w-xs">
        {text && (
          <p className="text-sm sm:text-base font-heading font-black text-slate-900 tracking-tight leading-snug">
            {text}
          </p>
        )}
        <span className="text-[10px] sm:text-[11px] font-bold text-gdfa-red uppercase tracking-wider block">
          GDFA Official Secretariat Registry
        </span>
      </div>
    </div>
  );

  if (fullPage) {
    return (
      <div className="min-h-[55vh] flex items-center justify-center p-4">
        <div className="bg-white border border-slate-200 rounded-2xl shadow-lg max-w-sm w-full mx-auto">
          {content}
        </div>
      </div>
    );
  }

  return content;
};
