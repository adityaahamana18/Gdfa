import React from 'react';

export const Badge = ({ children, variant = 'default', size = 'md', className = '' }) => {
  const variants = {
    default: 'bg-slate-100 text-slate-800 border-slate-200',
    primary: 'bg-blue-50 text-gdfa-blue border-blue-200 font-semibold',
    success: 'bg-emerald-50 text-emerald-700 border-emerald-200 font-semibold',
    warning: 'bg-amber-50 text-amber-700 border-amber-200 font-semibold',
    danger: 'bg-rose-50 text-gdfa-red border-rose-200 font-semibold',
    live: 'bg-red-600 text-white border-red-700 font-bold animate-pulse',
    gold: 'bg-amber-100 text-amber-900 border-amber-300 font-bold',
    dark: 'bg-gdfa-navy text-white border-gdfa-navy',
  };

  const sizes = {
    sm: 'text-xs px-2 py-0.5',
    md: 'text-xs px-2.5 py-1',
    lg: 'text-sm px-3 py-1.5',
  };

  return (
    <span
      className={`inline-flex items-center justify-center rounded-full border tracking-wide uppercase ${variants[variant] || variants.default} ${sizes[size]} ${className}`}
    >
      {variant === 'live' && (
        <span className="w-1.5 h-1.5 rounded-full bg-white mr-1.5 animate-ping" />
      )}
      {children}
    </span>
  );
};

