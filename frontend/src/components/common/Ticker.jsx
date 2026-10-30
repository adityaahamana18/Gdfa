import React from 'react';
import { Megaphone } from 'lucide-react';

export const Ticker = ({ message }) => {
  if (!message) return null;

  return (
    <div className="bg-gradient-to-r from-gdfa-dark via-gdfa-navy to-gdfa-dark text-white text-xs sm:text-sm py-2 px-4 border-b border-white/10 overflow-hidden relative shadow-inner">
      <div className="max-w-7xl mx-auto flex items-center">
        <div className="flex items-center gap-1.5 shrink-0 bg-gradient-to-r from-gdfa-red to-gdfa-crimson text-white px-3 py-1 rounded-full font-black uppercase tracking-wider text-[10px] sm:text-[11px] mr-3 shadow-md shadow-red-950/40">
          <span className="w-1.5 h-1.5 rounded-full bg-white animate-ping" />
          <span>Live Updates</span>
        </div>
        <div className="truncate text-slate-200">
          <span className="font-medium text-xs sm:text-sm tracking-wide">{message}</span>
        </div>
      </div>
    </div>
  );
};
