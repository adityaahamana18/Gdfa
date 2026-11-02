import React, { useEffect } from 'react';
import { X, Mail, Phone, ExternalLink, Sparkles, Code2, Heart, CheckCircle2 } from 'lucide-react';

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
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm transition-opacity animate-in fade-in duration-200"
        onClick={onClose}
      />

      <div className="flex min-h-full items-center justify-center p-4 relative z-10">
        <div
          className="relative w-full max-w-lg transform rounded-3xl bg-white shadow-2xl transition-all border border-slate-100 overflow-hidden my-6 animate-in zoom-in-95 duration-200"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header Banner */}
          <div className="relative h-28 sm:h-32 bg-gradient-to-r from-gdfa-navy via-slate-900 to-gdfa-red overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_20%,rgba(230,57,70,0.35),transparent_70%)] pointer-events-none" />

            {/* Top Close Button */}
            <button
              onClick={onClose}
              className="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/40 hover:bg-black/70 text-white flex items-center justify-center transition-all z-20 cursor-pointer shadow-sm hover:scale-105"
              aria-label="Close modal"
            >
              <X size={16} />
            </button>

            {/* Top Badge */}
            <div className="absolute top-3.5 left-4 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/10 backdrop-blur-md text-[10px] font-bold uppercase tracking-wider text-white border border-white/15">
              <Code2 size={12} className="text-amber-400" />
              <span>Official Portal Developer</span>
            </div>
          </div>

          {/* Profile Body */}
          <div className="px-6 pb-6 pt-0 relative">
            {/* Avatar & Availability */}
            <div className="flex justify-between items-end -mt-14 sm:-mt-16 mb-4">
              <div className="relative">
                <img
                  src="/images/aditya-ahamana.jpg"
                  alt="Aditya Ahamana - Full Stack Developer"
                  className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl object-cover object-center border-4 border-white shadow-xl ring-2 ring-amber-400/60 bg-slate-900"
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src = '/placeholder-person.jpg';
                  }}
                />
                <span
                  className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-emerald-500 border-2 border-white flex items-center justify-center text-white shadow-xs"
                  title="Available for projects"
                >
                  <CheckCircle2 size={13} />
                </span>
              </div>

              <div className="text-right">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-mono text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-1 rounded-full font-bold">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  <span>Available for Work</span>
                </span>
              </div>
            </div>

            {/* Name & Title */}
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <h3 className="text-2xl font-heading font-black text-slate-900 tracking-tight">
                  Aditya Ahamana
                </h3>
                <span className="bg-amber-100 text-amber-800 text-[10px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded-md border border-amber-200">
                  Dev
                </span>
              </div>
              <p className="text-xs sm:text-sm font-bold text-gdfa-navy">
                Full Stack Web Developer & Software Engineer
              </p>
              <p className="text-[11px] text-slate-500 font-medium">
                Lead Architect • Gwalior District Football Association Portal
              </p>
            </div>

            {/* Concise Bio */}
            <p className="mt-3 text-xs text-slate-600 leading-relaxed bg-slate-50 border border-slate-200/80 p-3 rounded-xl">
              Architected and engineered the official GDFA web ecosystem — including the public portal, real-time match fixtures & automated standings engine, governance rosters, and administrative CMS.
            </p>

            {/* Social & Contact Actions */}
            <div className="mt-4 space-y-2">
              <div className="grid grid-cols-2 gap-2.5">
                {/* LinkedIn */}
                <a
                  href="https://www.linkedin.com/in/aditya-ahamana"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 px-3.5 py-2.5 rounded-xl bg-[#0A66C2] hover:bg-[#084e96] text-white text-xs font-bold transition shadow-xs group cursor-pointer"
                >
                  <svg className="w-4 h-4 fill-current shrink-0" viewBox="0 0 24 24">
                    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9v8.37H9.2V10.9H6.46M7.83 6.25a1.64 1.64 0 1 0 0 3.28 1.64 1.64 0 0 0 0-3.28" />
                  </svg>
                  <span>LinkedIn Profile</span>
                  <ExternalLink size={12} className="opacity-70 group-hover:opacity-100" />
                </a>

                {/* GitHub */}
                <a
                  href="https://github.com/adityaahamana18"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 px-3.5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold transition shadow-xs group cursor-pointer"
                >
                  <svg className="w-4 h-4 fill-current shrink-0" viewBox="0 0 24 24">
                    <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
                  </svg>
                  <span>GitHub Profile</span>
                  <ExternalLink size={12} className="opacity-70 group-hover:opacity-100" />
                </a>
              </div>

              {/* Email & Phone Bar */}
              <div className="flex flex-col sm:flex-row gap-2 pt-0.5">
                <a
                  href="mailto:adityaahamana18@gmail.com"
                  className="flex-1 flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold transition"
                >
                  <Mail size={13} className="text-gdfa-red" />
                  <span className="truncate">adityaahamana18@gmail.com</span>
                </a>

                <a
                  href="https://wa.me/919302196964"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 text-xs font-semibold transition"
                >
                  <Phone size={13} className="text-emerald-600" />
                  <span>+91 93021 96964</span>
                </a>
              </div>
            </div>

            {/* Core Tech Stack */}
            <div className="mt-3.5 pt-3 border-t border-slate-100">
              <div className="flex flex-wrap gap-1.5">
                {[
                  'React 19',
                  'Django REST Framework',
                  'PostgreSQL (Neon)',
                  'Tailwind CSS',
                  'Python',
                  'REST APIs',
                ].map((tech) => (
                  <span
                    key={tech}
                    className="text-[10px] font-medium bg-slate-100 text-slate-700 px-2.5 py-0.5 rounded-md"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Footer Signature */}
            <div className="mt-3.5 pt-2.5 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-400">
              <span className="flex items-center gap-1">
                <span>Built with</span>
                <Heart size={11} className="text-red-500 fill-red-500" />
                <span>for Gwalior Football</span>
              </span>
              <span className="font-mono text-[10px]">GDFA • 2026</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
