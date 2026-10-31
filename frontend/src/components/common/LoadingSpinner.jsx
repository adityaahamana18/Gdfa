import React from 'react';
import { motion } from 'framer-motion';

export const LoadingSpinner = ({ text = 'Loading GDFA records...', fullPage = false }) => {
  const content = (
    <div className="flex flex-col items-center justify-center p-6 sm:p-8 space-y-4">
      {/* Animated Mini Football & Orbit Ring with Smooth Wave */}
      <div className="relative w-14 h-14 sm:w-16 sm:h-16 flex items-center justify-center">
        {/* Spinning Outer Ring */}
        <div className="absolute inset-0 rounded-full border-3 border-slate-200 border-t-gdfa-red animate-spin" />
        
        {/* Soft Radial Ambient Glow */}
        <div className="absolute inset-1 rounded-full bg-gdfa-red/10 blur-xs" />

        {/* Waving Mini Vector Football */}
        <motion.div
          animate={{
            y: [-3, 3, -3],
            rotate: [0, 180, 360],
          }}
          transition={{
            duration: 1.8,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="w-7 h-7 sm:w-8 sm:h-8 select-none"
        >
          <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-md">
            <circle cx="50" cy="50" r="48" fill="#FFFFFF" stroke="#0A1128" strokeWidth="4" />
            <polygon points="50,30 68,43 61,64 39,64 32,43" fill="#0A1128" />
            <line x1="50" y1="30" x2="50" y2="4" stroke="#0A1128" strokeWidth="4" />
            <line x1="68" y1="43" x2="94" y2="35" stroke="#0A1128" strokeWidth="4" />
            <line x1="61" y1="64" x2="78" y2="92" stroke="#0A1128" strokeWidth="4" />
            <line x1="39" y1="64" x2="22" y2="92" stroke="#0A1128" strokeWidth="4" />
            <line x1="32" y1="43" x2="6" y2="35" stroke="#0A1128" strokeWidth="4" />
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
