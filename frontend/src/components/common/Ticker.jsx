import React from 'react';
import { Megaphone } from 'lucide-react';

export const Ticker = ({ message }) => {
  if (!message) return null;

  return (
    <div className="bg-gdfa-navy text-white text-xs sm:text-sm py-2 px-4 border-b border-gdfa-blue/50 overflow-hidden">
      <div className="max-w-7xl mx-auto flex items-center">
        <div className="flex items-center gap-1.5 shrink-0 bg-gdfa-red px-2.5 py-0.5 rounded font-bold uppercase tracking-wider text-[11px] mr-3 shadow-xs">
          <Megaphone size={13} className="text-white" />
          <span>Updates</span>
        </div>
        <div className="truncate text-slate-200">
          <span className="font-medium">{message}</span>
        </div>
      </div>
    </div>
  );
};

