import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';

// Award-winning motion easing curves
export const MOTION_EASE = [0.22, 1, 0.36, 1]; // Smooth editorial cinematic ease
export const BOUNCE_EASE = [0.34, 1.56, 0.64, 1];

/**
 * 1. CINEMATIC FIRST-LOAD INTRODUCTION
 * Runs once per session. 1.2s total duration.
 * Can be dismissed with tap or Escape. Respects reduced motion.
 */
export const CinematicIntro = ({ onComplete }) => {
  const prefersReduced = useReducedMotion();
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    // Check if already seen in this browser session
    const seen = sessionStorage.getItem('gdfa_intro_seen');
    if (seen || prefersReduced) {
      setVisible(false);
      onComplete?.();
      return;
    }

    const timer = setTimeout(() => {
      handleDismiss();
    }, 1400);

    const handleKey = (e) => {
      if (e.key === 'Escape') handleDismiss();
    };
    window.addEventListener('keydown', handleKey);

    return () => {
      clearTimeout(timer);
      window.removeEventListener('keydown', handleKey);
    };
  }, [prefersReduced]);

  const handleDismiss = () => {
    sessionStorage.setItem('gdfa_intro_seen', 'true');
    setVisible(false);
    onComplete?.();
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.5, ease: MOTION_EASE } }}
          className="fixed inset-0 z-[100] bg-gdfa-navy flex flex-col items-center justify-center select-none overflow-hidden"
          onClick={handleDismiss}
        >
          {/* Subtle Stadium Floodlight Radial Beam */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 0.65, scale: 1.15 }}
            transition={{ duration: 1.2, ease: 'easeOut' }}
            className="absolute inset-0 bg-[radial-gradient(circle_at_50%_35%,rgba(214,40,57,0.22)_0%,rgba(16,29,53,0.85)_55%,rgba(16,29,53,1)_100%)] pointer-events-none"
          />

          {/* Floating Subtle Dust / Arena Grain Simulation */}
          <div className="absolute inset-0 bg-grid-pattern opacity-10 pointer-events-none" />

          {/* Center GDFA Emblem & Identity Reveal */}
          <div className="relative z-10 flex flex-col items-center text-center px-4">
            <motion.div
              initial={{ scale: 0.85, opacity: 0, y: 15 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: MOTION_EASE }}
              className="w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-white p-2 shadow-2xl border-2 border-white/20 mb-4 flex items-center justify-center"
            >
              <img src="/logo.png" alt="GDFA Crest" className="w-full h-full object-contain" />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.25, ease: MOTION_EASE }}
              className="space-y-1"
            >
              <span className="text-[10px] sm:text-xs font-mono font-extrabold text-gdfa-gold tracking-[0.25em] uppercase block">
                Estd. 1952 • District Governing Body
              </span>
              <h2 className="font-heading font-black text-white text-base sm:text-xl uppercase tracking-wider">
                Gwalior District Football Association
              </h2>
            </motion.div>

            {/* Stadium Red Accent Laser Line */}
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.7, delay: 0.45, ease: MOTION_EASE }}
              className="w-36 sm:w-48 h-0.5 bg-gdfa-red my-3 rounded-full origin-center"
            />

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.8 }}
              transition={{ duration: 0.5, delay: 0.6 }}
              className="text-[11px] sm:text-xs text-slate-300 font-extrabold uppercase tracking-[0.2em]"
            >
              The Game • The Community • The Future
            </motion.p>
          </div>

          {/* Skip Pill */}
          <button
            onClick={handleDismiss}
            className="absolute bottom-6 right-6 text-[10px] font-mono uppercase tracking-widest text-slate-400 hover:text-white bg-white/5 hover:bg-white/10 px-3 py-1.5 rounded-full border border-white/10 transition"
          >
            Skip Intro [Esc]
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

/**
 * 2. SCROLL REVEAL WRAPPER
 * Triggers once when entering viewport.
 */
export const Reveal = ({ 
  children, 
  direction = 'up', 
  delay = 0, 
  duration = 0.55, 
  className = '',
  cascade = false
}) => {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  const directions = {
    up: { y: 24, x: 0 },
    down: { y: -24, x: 0 },
    left: { x: 28, y: 0 },
    right: { x: -28, y: 0 },
    none: { x: 0, y: 0 },
  };

  const offset = directions[direction] || directions.up;

  return (
    <motion.div
      initial={{ opacity: 0, x: offset.x, y: offset.y }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration, delay, ease: MOTION_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

/**
 * 3. STAGGER CONTAINER & ITEM
 * Coordinated sequential entrances for cards, grids, lists.
 */
export const StaggerContainer = ({ 
  children, 
  stagger = 0.08, 
  delayChildren = 0.1, 
  className = '' 
}) => {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-40px' }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: stagger,
            delayChildren,
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

export const StaggerItem = ({ children, className = '' }) => {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: MOTION_EASE } },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

/**
 * 4. IMAGE REVEAL MASK
 * Editorial clip-path mask expansion + subtle zoom settle.
 */
export const ImageReveal = ({ 
  src, 
  alt = '', 
  className = '', 
  containerClassName = '',
  maxHeight = 'max-h-[500px]'
}) => {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return (
      <div className={`overflow-hidden bg-slate-950 ${containerClassName}`}>
        <img src={src} alt={alt} className={`w-full h-auto ${maxHeight} object-contain ${className}`} />
      </div>
    );
  }

  return (
    <motion.div
      initial={{ clipPath: 'inset(12% 0 12% 0 round 16px)', opacity: 0.2 }}
      whileInView={{ clipPath: 'inset(0% 0 0% 0 round 16px)', opacity: 1 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.85, ease: MOTION_EASE }}
      className={`overflow-hidden bg-slate-950 relative ${containerClassName}`}
    >
      <motion.img
        src={src}
        alt={alt}
        initial={{ scale: 1.05 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.0, ease: MOTION_EASE }}
        className={`w-full h-auto ${maxHeight} object-contain transition-all duration-700 ${className}`}
      />
    </motion.div>
  );
};

/**
 * 5. ANIMATED HEADING WITH RED ACCENT UNDERLINE
 */
export const AnimatedHeading = ({ 
  title, 
  subtitle, 
  badge, 
  align = 'left',
  className = ''
}) => {
  const prefersReduced = useReducedMotion();

  const alignmentClass = align === 'center' ? 'text-center items-center' : 'text-left items-start';

  if (prefersReduced) {
    return (
      <div className={`flex flex-col ${alignmentClass} ${className}`}>
        {badge && (
          <span className="text-xs font-extrabold text-gdfa-red uppercase tracking-wider block mb-1">
            {badge}
          </span>
        )}
        <h2 className="font-heading font-black text-gdfa-navy text-2xl sm:text-3xl tracking-tight">
          {title}
        </h2>
        {subtitle && (
          <p className="text-xs sm:text-sm text-slate-500 mt-1 max-w-2xl">
            {subtitle}
          </p>
        )}
      </div>
    );
  }

  return (
    <div className={`flex flex-col ${alignmentClass} ${className}`}>
      {badge && (
        <motion.div
          initial={{ opacity: 0, x: -10 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, ease: MOTION_EASE }}
          className="flex items-center gap-2 mb-1"
        >
          <span className="w-2 h-2 rounded-full bg-gdfa-red animate-pulse" />
          <span className="text-xs font-extrabold text-gdfa-red uppercase tracking-wider">
            {badge}
          </span>
        </motion.div>
      )}

      <motion.h2
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.55, delay: 0.08, ease: MOTION_EASE }}
        className="font-heading font-black text-gdfa-navy text-2xl sm:text-3xl tracking-tight"
      >
        {title}
      </motion.h2>

      {/* Drawing Red Underline */}
      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.2, ease: MOTION_EASE }}
        className={`h-0.5 bg-gdfa-red w-14 mt-2 rounded-full ${align === 'center' ? 'origin-center' : 'origin-left'}`}
      />

      {subtitle && (
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.25, ease: MOTION_EASE }}
          className="text-xs sm:text-sm text-slate-500 mt-2 max-w-2xl leading-relaxed"
        >
          {subtitle}
        </motion.p>
      )}
    </div>
  );
};

/**
 * 6. MAGNETIC & INTERACTIVE BUTTON
 */
export const MotionButton = ({ 
  children, 
  className = '', 
  onClick, 
  variant = 'primary',
  disabled = false,
  ...props 
}) => {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return (
      <button onClick={onClick} disabled={disabled} className={className} {...props}>
        {children}
      </button>
    );
  }

  return (
    <motion.button
      whileHover={{ scale: disabled ? 1 : 1.02 }}
      whileTap={{ scale: disabled ? 1 : 0.98 }}
      transition={{ duration: 0.18, ease: 'easeOut' }}
      onClick={onClick}
      disabled={disabled}
      className={className}
      {...props}
    >
      {children}
    </motion.button>
  );
};

