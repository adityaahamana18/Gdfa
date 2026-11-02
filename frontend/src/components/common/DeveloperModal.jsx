import React, { useEffect } from 'react';
import { X, Mail, Phone, ExternalLink, Sparkles, Code2, Award, Heart, CheckCircle2, Globe, Cpu, Layers, Terminal, Shield } from 'lucide-react';

export const DeveloperModal = ({ isOpen, onClose }) => {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) onClose();
    };
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = 'auto';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      {/* Backdrop with rich blur */}
      <div
        className="fixed inset-0 bg-slate-950/85 backdrop-blur-md transition-opacity animate-in fade-in duration-200"
        onClick={onClose}
      />

      <div className="flex min-h-full items-center justify-center p-3 sm:p-6 relative z-10">
        <div
          className="relative w-full max-w-2xl sm:max-w-3xl transform rounded-3xl bg-white shadow-2xl transition-all border border-slate-100 overflow-hidden my-6 sm:my-8 animate-in zoom-in-95 duration-200"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header Banner */}
          <div className="relative h-36 sm:h-44 bg-gradient-to-r from-gdfa-navy via-slate-900 to-gdfa-red overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_20%,rgba(230,57,70,0.45),transparent_70%)] pointer-events-none" />
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_80%_80%,rgba(245,158,11,0.25),transparent_60%)] pointer-events-none" />

            {/* Top Close Button */}
            <button
              onClick={onClose}
              className="absolute top-3.5 right-3.5 w-10 h-10 rounded-full bg-black/50 hover:bg-black/80 text-white flex items-center justify-center transition-all z-20 cursor-pointer shadow-lg hover:scale-105 active:scale-95"
              aria-label="Close modal"
            >
              <X size={20} />
            </button>

            {/* Top Brand Badges */}
            <div className="absolute top-4 left-5 flex items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md text-[11px] font-extrabold uppercase tracking-wider text-white border border-white/20 shadow-xs">
                <Code2 size={13} className="text-amber-400" />
                <span>Lead Portal Architect</span>
              </span>
              <span className="hidden sm:inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-amber-400/20 backdrop-blur-md text-[10px] font-mono font-bold text-amber-300 border border-amber-400/30">
                GDFA Official Web Platform
              </span>
            </div>
          </div>

          {/* Profile Content */}
          <div className="px-5 sm:px-8 pb-7 pt-0 relative">
            {/* Avatar & Availability Row */}
            <div className="flex flex-col sm:flex-row justify-between items-center sm:items-end -mt-20 sm:-mt-24 mb-5 gap-3 sm:gap-0">
              <div className="relative group">
                <div className="w-32 h-32 sm:w-40 sm:h-40 rounded-3xl overflow-hidden border-4 border-white shadow-2xl ring-4 ring-amber-400/70 bg-slate-900 flex items-center justify-center">
                  <img
                    src="/images/aditya-ahamana.jpg"
                    alt="Aditya Ahamana - Full Stack Developer"
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-300"
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src = '/placeholder-person.jpg';
                    }}
                  />
                </div>
                <span
                  className="absolute -bottom-1 -right-1 w-8 h-8 rounded-full bg-emerald-500 border-3 border-white flex items-center justify-center text-white shadow-md"
                  title="Available for Software Engineering & Projects"
                >
                  <CheckCircle2 size={16} />
                </span>
              </div>

              <div className="text-center sm:text-right space-y-1">
                <span className="inline-flex items-center gap-2 text-xs font-mono text-emerald-800 bg-emerald-100/90 border border-emerald-300 px-3.5 py-1.5 rounded-full font-bold shadow-2xs">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  <span>Available for Full Stack Projects</span>
                </span>
                <p className="text-[11px] text-slate-500 font-mono">Gwalior, Madhya Pradesh, India</p>
              </div>
            </div>

            {/* Name, Title & Credentials */}
            <div className="space-y-1.5 text-center sm:text-left">
              <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2.5">
                <h2 className="text-2xl sm:text-4xl font-heading font-black text-slate-900 tracking-tight">
                  Aditya Ahamana
                </h2>
                <span className="bg-gradient-to-r from-amber-500 to-amber-600 text-white text-[11px] font-black uppercase tracking-wider px-2.5 py-0.5 rounded-lg shadow-2xs">
                  Full Stack Engineer
                </span>
              </div>
              <p className="text-sm sm:text-base font-bold text-gdfa-navy">
                Lead Full Stack Web Architect & Software Engineer
              </p>
              <p className="text-xs sm:text-sm text-slate-600 font-medium">
                Spearheaded complete digital transformation for the <strong className="text-slate-800">Gwalior District Football Association (GDFA)</strong>
              </p>
            </div>

            {/* Project Contributions & Highlights Card */}
            <div className="mt-5 p-4 sm:p-5 rounded-2xl bg-gradient-to-br from-slate-50 via-white to-amber-50/20 border border-slate-200/90 shadow-xs">
              <h4 className="text-xs font-black uppercase tracking-wider text-slate-800 flex items-center gap-1.5 mb-2.5">
                <Award size={15} className="text-gdfa-red shrink-0" />
                <span>GDFA Platform Architectural Highlights</span>
              </h4>
              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                Single-handedly architected, engineered, and deployed the official GDFA web platform — delivering high-performance responsive web interfaces, competition management with automated league standings, match fixture center, governance roster controls, document publishing vault, and cloud database persistence.
              </p>

              {/* 3 Key Pillars */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-3.5 pt-3 border-t border-slate-200/80">
                <div className="bg-white p-3 rounded-xl border border-slate-200 shadow-2xs">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-gdfa-navy">
                    <Terminal size={14} className="text-gdfa-red" />
                    <span>Frontend Core</span>
                  </div>
                  <p className="text-[11px] text-slate-500 mt-1">React 19, Tailwind CSS, Vite, dynamic routing & accessible animations.</p>
                </div>

                <div className="bg-white p-3 rounded-xl border border-slate-200 shadow-2xs">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-gdfa-navy">
                    <Cpu size={14} className="text-gdfa-blue" />
                    <span>Backend & API</span>
                  </div>
                  <p className="text-[11px] text-slate-500 mt-1">Django 5 REST Framework, automated fixtures, token auth & multipart uploads.</p>
                </div>

                <div className="bg-white p-3 rounded-xl border border-slate-200 shadow-2xs">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-gdfa-navy">
                    <Globe size={14} className="text-emerald-600" />
                    <span>Cloud & Database</span>
                  </div>
                  <p className="text-[11px] text-slate-500 mt-1">Neon Cloud PostgreSQL, Vercel Edge CDN & automated Git deployment.</p>
                </div>
              </div>
            </div>

            {/* Social & Contact Actions (Enlarged) */}
            <div className="mt-5 space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {/* LinkedIn Button */}
                <a
                  href="https://www.linkedin.com/in/aditya-ahamana"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2.5 px-5 py-3 rounded-2xl bg-[#0A66C2] hover:bg-[#084e96] text-white text-xs sm:text-sm font-black transition shadow-md hover:shadow-lg hover:-translate-y-0.5 group cursor-pointer"
                >
                  <svg className="w-5 h-5 fill-current shrink-0" viewBox="0 0 24 24">
                    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9v8.37H9.2V10.9H6.46M7.83 6.25a1.64 1.64 0 1 0 0 3.28 1.64 1.64 0 0 0 0-3.28" />
                  </svg>
                  <span>Connect on LinkedIn</span>
                  <ExternalLink size={14} className="opacity-80 group-hover:opacity-100" />
                </a>

                {/* GitHub Button */}
                <a
                  href="https://github.com/adityaahamana18"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2.5 px-5 py-3 rounded-2xl bg-slate-900 hover:bg-slate-800 text-white text-xs sm:text-sm font-black transition shadow-md hover:shadow-lg hover:-translate-y-0.5 group cursor-pointer"
                >
                  <svg className="w-5 h-5 fill-current shrink-0" viewBox="0 0 24 24">
                    <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
                  </svg>
                  <span>View GitHub Repositories</span>
                  <ExternalLink size={14} className="opacity-80 group-hover:opacity-100" />
                </a>
              </div>

              {/* Direct Email & Phone / WhatsApp Bar */}
              <div className="flex flex-col sm:flex-row gap-2.5">
                <a
                  href="mailto:adityaahamana18@gmail.com"
                  className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs sm:text-sm font-bold transition shadow-2xs"
                >
                  <Mail size={15} className="text-gdfa-red" />
                  <span className="truncate">adityaahamana18@gmail.com</span>
                </a>

                <a
                  href="https://wa.me/919302196964"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 text-xs sm:text-sm font-bold transition shadow-2xs"
                >
                  <Phone size={15} className="text-emerald-600" />
                  <span>WhatsApp: +91 93021 96964</span>
                </a>
              </div>
            </div>

            {/* Core Tech Stack Badges */}
            <div className="mt-5 pt-4 border-t border-slate-100">
              <span className="text-[10px] sm:text-[11px] font-extrabold uppercase tracking-wider text-slate-500 block mb-2.5">
                Core Engineering Stack & Capabilities
              </span>
              <div className="flex flex-wrap gap-2">
                {[
                  'React 19',
                  'Django REST Framework',
                  'PostgreSQL (Neon)',
                  'Tailwind CSS',
                  'Python',
                  'JavaScript ES6+',
                  'Vite',
                  'REST APIs',
                  'Cloud Architecture',
                  'Responsive UI/UX',
                ].map((tech) => (
                  <span
                    key={tech}
                    className="text-xs font-semibold bg-slate-100 hover:bg-slate-200 text-slate-800 px-3 py-1 rounded-lg border border-slate-200/80 transition shadow-2xs"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Modal Bottom Signature */}
            <div className="mt-5 pt-3.5 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500">
              <span className="flex items-center gap-1.5 font-medium">
                <span>Designed & Engineered with</span>
                <Heart size={13} className="text-red-500 fill-red-500 animate-pulse" />
                <span>for Gwalior Football Excellence</span>
              </span>
              <span className="font-mono text-[11px] text-slate-400">© 2026 Aditya Ahamana</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
