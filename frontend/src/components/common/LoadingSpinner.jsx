import React from 'react';
import { motion } from 'framer-motion';

export const LoadingSpinner = ({ text = 'Loading GDFA records...', fullPage = false }) => {
  const content = (
    <div className="flex flex-col items-center justify-center p-6 sm:p-8 space-y-4">
      {/* Realistic Mini 3D Football & Turf Ring */}
      <div className="relative w-16 h-16 sm:w-18 sm:h-18 flex items-center justify-center">
        {/* Spinning Emerald Turf Outer Ring */}
        <div className="absolute inset-0 rounded-full border-3 border-emerald-100 border-t-emerald-600 border-r-gdfa-red animate-spin" />
        
        {/* Soft Radial Ambient Green Glow */}
        <div className="absolute inset-1.5 rounded-full bg-emerald-500/15 blur-sm" />

        {/* Floating Rotating Realistic 3D Mini Football */}
        <motion.div
          animate={{
            y: [-3, 3, -3],
            rotate: [0, 180, 360],
          }}
          transition={{
            duration: 2.2,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="w-8 h-8 sm:w-9 sm:h-9 select-none"
        >
          <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-[0_4px_8px_rgba(0,0,0,0.35)]">
            <defs>
              <radialGradient id="miniBallSphere" cx="35%" cy="30%" r="65%">
                <stop offset="0%" stopColor="#FFFFFF" />
                <stop offset="45%" stopColor="#F1F5F9" />
                <stop offset="75%" stopColor="#CBD5E1" />
                <stop offset="100%" stopColor="#334155" />
              </radialGradient>
              <radialGradient id="miniPentagon" cx="40%" cy="35%" r="60%">
                <stop offset="0%" stopColor="#334155" />
                <stop offset="100%" stopColor="#0B0F19" />
              </radialGradient>
            </defs>
            {/* Shaded 3D Sphere */}
            <circle cx="50" cy="50" r="47" fill="url(#miniBallSphere)" stroke="#0F172A" strokeWidth="2.5" />
            {/* Central Pentagon */}
            <polygon points="50,30 68,43 61,64 39,64 32,43" fill="url(#miniPentagon)" stroke="#0F172A" strokeWidth="2" />
            {/* Panel Seams */}
            <line x1="50" y1="30" x2="50" y2="4" stroke="#0F172A" strokeWidth="2.5" strokeLinecap="round" />
            <line x1="68" y1="43" x2="94" y2="35" stroke="#0F172A" strokeWidth="2.5" strokeLinecap="round" />
            <line x1="61" y1="64" x2="78" y2="92" stroke="#0F172A" strokeWidth="2.5" strokeLinecap="round" />
            <line x1="39" y1="64" x2="22" y2="92" stroke="#0F172A" strokeWidth="2.5" strokeLinecap="round" />
            <line x1="32" y1="43" x2="6" y2="35" stroke="#0F172A" strokeWidth="2.5" strokeLinecap="round" />
            {/* Specular Highlight */}
            <circle cx="34" cy="24" r="5" fill="#FFFFFF" opacity="0.75" />
          </svg>
        </motion.div>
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
        <div className="bg-white/95 backdrop-blur-md border border-slate-200/90 rounded-2xl shadow-xl max-w-sm w-full mx-auto">
          {content}
        </div>
      </div>
    );
  }

  return content;
};
