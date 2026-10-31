import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useReducedMotion, useScroll, useTransform } from 'framer-motion';

// Award-winning cinematic easing curves
export const MOTION_EASE = [0.22, 1, 0.36, 1]; // Smooth editorial cinematic ease
export const BOUNCE_EASE = [0.34, 1.56, 0.64, 1];

/**
 * 1. CINEMATIC FIRST-LOAD ANIMATED PRELOADER & GDFA LOGO REVEAL
 * Features: Orbiting rings, specular crest reveal, live progress counter, and stadium beam.
 */
/**
 * CINEMATIC FOOTBALL KICK-TO-SCREEN PRELOADER
 * Replaces static logo with an explosive 3D vector football that curls in from 
 * deep stadium pitch, blasts towards the camera at supersonic speed, hits the screen 
 * with a high-energy shockwave ring, camera shake and golden flare, then bursts through 
 * to reveal the Home Page.
 */
export const CinematicIntro = ({ onComplete }) => {
  const prefersReduced = useReducedMotion();
  const [visible, setVisible] = useState(true);
  const [impacted, setImpacted] = useState(false);

  useEffect(() => {
    if (prefersReduced) {
      setVisible(false);
      onComplete?.();
      return;
    }

    // Trigger screen impact effect at 1800ms
    const impactTimer = setTimeout(() => {
      setImpacted(true);
    }, 1800);

    // Complete transition and reveal home page at 3600ms (ample time to read clearly)
    const dismissTimer = setTimeout(() => {
      handleDismiss();
    }, 3600);

    const handleKey = (e) => {
      if (e.key === 'Escape') handleDismiss();
    };
    window.addEventListener('keydown', handleKey);

    return () => {
      clearTimeout(impactTimer);
      clearTimeout(dismissTimer);
      window.removeEventListener('keydown', handleKey);
    };
  }, [prefersReduced]);

  const handleDismiss = () => {
    setVisible(false);
    onComplete?.();
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ 
            opacity: 0, 
            scale: 1.08,
            filter: 'blur(8px)',
            transition: { duration: 0.5, ease: MOTION_EASE } 
          }}
          className="fixed inset-0 z-[100] bg-[#050A18] flex items-center justify-center select-none overflow-hidden"
          onClick={handleDismiss}
        >
          {/* 1. Stadium Floodlights & Ambient Night Radial Beam */}
          <motion.div
            initial={{ opacity: 0.4 }}
            animate={{ opacity: [0.4, 0.8, 0.5] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(230,57,70,0.3)_0%,rgba(10,17,40,0.92)_55%,#040712_100%)] pointer-events-none"
          />

          {/* Sweeping Stadium Searchlights */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
            className="absolute -inset-full opacity-20 pointer-events-none"
            style={{
              background: 'conic-gradient(from 0deg at 50% 50%, transparent 0deg, rgba(255,215,0,0.15) 30deg, transparent 60deg, rgba(230,57,70,0.2) 210deg, transparent 240deg)'
            }}
          />

          {/* Tactical Pitch Lines in Background */}
          <div className="absolute inset-0 bg-grid-pattern opacity-15 pointer-events-none" />

          {/* 2. CAMERA SHAKE ON IMPACT */}
          <motion.div
            animate={impacted ? {
              x: [-12, 14, -10, 10, -5, 5, -2, 2, 0],
              y: [-10, 12, -8, 8, -4, 4, 0],
            } : { x: 0, y: 0 }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
            className="relative z-10 w-full h-full flex items-center justify-center pointer-events-none"
          >
            {/* 3. SMOOTH GLOW TRAIL BEHIND FLYING FOOTBALL */}
            <motion.div
              initial={{ scale: 0.15, opacity: 0 }}
              animate={{ 
                scale: [0.15, 0.7, 1.8, 3.8], 
                opacity: [0, 0.75, 0.5, 0] 
              }}
              transition={{ duration: 2.1, ease: 'easeInOut' }}
              className="absolute w-64 h-64 rounded-full bg-gradient-to-r from-gdfa-red/70 via-gdfa-gold/40 to-transparent blur-2xl pointer-events-none"
            />

            {/* 4. THE 3D ROTATING VECTOR FOOTBALL FLYING IN A SMOOTH WAVE CURVE */}
            <motion.div
              initial={{ 
                scale: 0.12, 
                rotate: 0, 
                opacity: 0.5,
                x: 0,
                y: 90 
              }}
              animate={{ 
                scale: [0.12, 0.28, 0.55, 0.95, 1.45, 2.4, 9],
                x: [0, -45, 40, -30, 20, -10, 0],
                y: [90, -35, 30, -25, 18, -8, 0],
                rotate: [0, 200, 480, 800, 1160, 1540, 1920],
                opacity: [0.5, 1, 1, 1, 1, 1, 0.15],
              }}
              transition={{ 
                duration: 2.1, 
                ease: 'easeInOut',
                times: [0, 0.2, 0.4, 0.6, 0.75, 0.9, 1]
              }}
              className="relative w-44 h-44 sm:w-56 sm:h-56 flex items-center justify-center select-none"
            >
              {/* Authentic 3D Shaded Football SVG */}
              <svg 
                viewBox="0 0 100 100" 
                className="w-full h-full drop-shadow-[0_25px_50px_rgba(0,0,0,0.95)]"
              >
                <defs>
                  <radialGradient id="sphereLight" cx="35%" cy="30%" r="65%">
                    <stop offset="0%" stopColor="#FFFFFF" />
                    <stop offset="55%" stopColor="#E2E8F0" />
                    <stop offset="85%" stopColor="#94A3B8" />
                    <stop offset="100%" stopColor="#1E293B" />
                  </radialGradient>
                  <radialGradient id="hexDark" cx="40%" cy="35%" r="60%">
                    <stop offset="0%" stopColor="#1E293B" />
                    <stop offset="100%" stopColor="#0A1128" />
                  </radialGradient>
                </defs>

                {/* Outer Sphere with Specular Gradient */}
                <circle cx="50" cy="50" r="48" fill="url(#sphereLight)" stroke="#0A1128" strokeWidth="2.5" />

                {/* Classic Center Black Pentagon */}
                <polygon points="50,30 68,43 61,64 39,64 32,43" fill="url(#hexDark)" stroke="#0A1128" strokeWidth="1.5" />

                {/* Connecting Stitching Lines & Surrounding Hexagons */}
                <line x1="50" y1="30" x2="50" y2="4" stroke="#0A1128" strokeWidth="2.5" />
                <line x1="68" y1="43" x2="94" y2="35" stroke="#0A1128" strokeWidth="2.5" />
                <line x1="61" y1="64" x2="78" y2="92" stroke="#0A1128" strokeWidth="2.5" />
                <line x1="39" y1="64" x2="22" y2="92" stroke="#0A1128" strokeWidth="2.5" />
                <line x1="32" y1="43" x2="6" y2="35" stroke="#0A1128" strokeWidth="2.5" />

                {/* Surrounding Edge Hexagon Fills */}
                <polygon points="50,4 68,4 78,18 68,43 50,30" fill="#0F172A" opacity="0.85" />
                <polygon points="50,4 32,4 22,18 32,43 50,30" fill="#0F172A" opacity="0.85" />
                <polygon points="61,64 78,92 50,96 39,64" fill="#0F172A" opacity="0.85" />

                {/* Specular Light Reflection Highlight */}
                <ellipse cx="36" cy="24" rx="14" ry="7" fill="#FFFFFF" opacity="0.65" transform="rotate(-25 36 24)" />
              </svg>
            </motion.div>

            {/* 5. SCREEN IMPACT SHOCKWAVE RINGS & SPIDERWEB GLASS CRACK */}
            {impacted && (
              <>
                {/* Spiderweb Glass Fracture Lines (Appears right at impact center) */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.7 }}
                  animate={{ opacity: 1, scale: 1.05 }}
                  transition={{ duration: 0.12 }}
                  className="absolute inset-0 flex items-center justify-center pointer-events-none z-30"
                >
                  <div className="w-80 h-80 sm:w-96 sm:h-96">
                    <svg viewBox="0 0 400 400" className="w-full h-full drop-shadow-[0_0_15px_rgba(255,255,255,0.9)]">
                      <circle cx="200" cy="200" r="14" fill="#FFFFFF" opacity="0.95" />
                      {/* Radial Cracks */}
                      <path d="M200,200 L50,30 M200,200 L110,15 M200,200 L280,10 M200,200 L370,55 M200,200 L395,175 M200,200 L375,295 M200,200 L330,385 M200,200 L210,398 M200,200 L85,365 M200,200 L15,275 M200,200 L5,175 M200,200 L25,100" stroke="#FFFFFF" strokeWidth="2.8" strokeLinecap="round" opacity="0.9" />
                      {/* Jagged Branches */}
                      <path d="M135,125 L100,90 M245,115 L285,85 M315,205 L355,220 M275,265 L310,305 M165,280 L135,330 M85,235 L50,250" stroke="#E2E8F0" strokeWidth="2" strokeLinecap="round" opacity="0.8" />
                      {/* Concentric Spiderweb Rings */}
                      <path d="M160,170 Q200,150 240,170 Q250,200 240,230 Q200,250 160,230 Q150,200 160,170 Z" fill="none" stroke="#FFFFFF" strokeWidth="2" opacity="0.85" />
                      <path d="M125,145 Q200,105 275,145 Q295,200 275,255 Q200,295 125,255 Q105,200 125,145 Z" fill="none" stroke="#E2E8F0" strokeWidth="1.5" opacity="0.7" />
                      <path d="M85,110 Q200,50 315,110 Q345,200 315,290 Q200,345 85,290 Q55,200 85,110 Z" fill="none" stroke="#CBD5E1" strokeWidth="1.2" opacity="0.5" />
                    </svg>
                  </div>
                </motion.div>

                {/* Shockwave Ring 1: Crimson Burst */}
                <motion.div
                  initial={{ scale: 0.1, opacity: 1, borderWidth: '14px' }}
                  animate={{ scale: 4.8, opacity: 0, borderWidth: '1px' }}
                  transition={{ duration: 0.65, ease: 'easeOut' }}
                  className="absolute w-64 h-64 rounded-full border-gdfa-red"
                />

                {/* Shockwave Ring 2: Golden High-Energy Ring */}
                <motion.div
                  initial={{ scale: 0.2, opacity: 0.95, borderWidth: '10px' }}
                  animate={{ scale: 6, opacity: 0, borderWidth: '1px' }}
                  transition={{ duration: 0.75, delay: 0.04, ease: 'easeOut' }}
                  className="absolute w-52 h-52 rounded-full border-gdfa-gold"
                />

                {/* Optical Screen Hit Subtle Warm Glow (Non-blinding for crisp text contrast) */}
                <motion.div
                  initial={{ opacity: 0.6, scale: 0.8 }}
                  animate={{ opacity: 0, scale: 2.5 }}
                  transition={{ duration: 0.6, ease: 'easeOut' }}
                  className="absolute inset-0 bg-radial from-amber-400/15 via-transparent to-transparent pointer-events-none"
                />

                {/* High-Contrast, Crystal-Clear Association Banner */}
                <motion.div
                  initial={{ scale: 0.88, opacity: 0, y: 20 }}
                  animate={{ scale: 1, opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, ease: 'easeOut' }}
                  className="absolute text-center z-40 pointer-events-none px-4 max-w-3xl mx-auto"
                >
                  <div className="bg-slate-950/85 backdrop-blur-md rounded-2xl border border-white/20 p-5 sm:p-7 shadow-[0_20px_50px_rgba(0,0,0,0.9)]">
                    <span className="block text-xl xs:text-2xl sm:text-4xl lg:text-5xl font-heading font-black tracking-wider text-white uppercase drop-shadow-[0_4px_12px_rgba(0,0,0,1)]">
                      WHERE PASSION MEETS THE PITCH
                    </span>
                    <div className="inline-flex items-center gap-2 mt-3 px-3.5 py-1.5 rounded-full bg-gdfa-red/30 border border-gdfa-red/50 text-gdfa-gold font-mono font-black text-[11px] sm:text-xs tracking-[0.2em] uppercase shadow-sm">
                      <span className="w-2 h-2 rounded-full bg-gdfa-gold shrink-0" />
                      <span>GWALIOR DISTRICT FOOTBALL ASSOCIATION • ESTD. 1952</span>
                    </div>
                  </div>
                </motion.div>
              </>
            )}
          </motion.div>

          {/* Quick Skip Pill */}
          <button
            onClick={handleDismiss}
            className="absolute bottom-6 right-6 text-[10px] font-mono uppercase tracking-widest text-slate-400 hover:text-white bg-white/10 hover:bg-white/20 px-3.5 py-1.5 rounded-full border border-white/15 transition backdrop-blur-md pointer-events-auto"
          >
            Skip [Esc]
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

/**
 * 2. CUSTOM PAGE TRANSITION WRAPPER
 * Smooth cinematic route changes with fade and settle.
 */
export const PageTransitionWrapper = ({ children, routeKey }) => {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div>{children}</div>;
  }

  return (
    <motion.div
      key={routeKey}
      initial={{ opacity: 0, y: 10, scale: 0.995 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -8, scale: 0.995 }}
      transition={{ duration: 0.32, ease: MOTION_EASE }}
      className="w-full"
    >
      {children}
    </motion.div>
  );
};

/**
 * 3. PARALLAX LAYER COMPONENT
 * Moves elements at custom speeds relative to page scroll.
 */
export const ParallaxLayer = ({ 
  children, 
  offset = 50, 
  direction = 'up',
  className = '' 
}) => {
  const prefersReduced = useReducedMotion();
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start']
  });

  const yOffset = direction === 'up' ? [-offset, offset] : [offset, -offset];
  const y = useTransform(scrollYProgress, [0, 1], yOffset);

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div ref={ref} className={className}>
      <motion.div style={{ y }}>
        {children}
      </motion.div>
    </div>
  );
};

/**
 * 4. CRAZY 2D MOTION GRAPHICS: TACTICAL PITCH OVERLAY
 * Dynamic football tactical lines, passing vectors, and coordinates.
 */
export const TacticalPitchGraphics = ({ className = 'opacity-20' }) => {
  return (
    <div className={`absolute inset-0 pointer-events-none overflow-hidden select-none ${className}`}>
      <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500" fill="none">
        {/* Outer Field Line */}
        <rect x="40" y="30" width="720" height="440" rx="12" stroke="currentColor" strokeWidth="1.5" strokeDasharray="6 4" opacity="0.4" />
        
        {/* Halfway Line */}
        <line x1="400" y1="30" x2="400" y2="470" stroke="currentColor" strokeWidth="1.5" opacity="0.4" />
        
        {/* Center Circle & Spot */}
        <circle cx="400" cy="250" r="70" stroke="currentColor" strokeWidth="1.5" strokeDasharray="4 4" opacity="0.5" />
        <circle cx="400" cy="250" r="4" fill="currentColor" opacity="0.8" />
        
        {/* Left Penalty Area */}
        <rect x="40" y="140" width="130" height="220" stroke="currentColor" strokeWidth="1.5" opacity="0.4" />
        <path d="M 170 200 A 50 50 0 0 1 170 300" stroke="currentColor" strokeWidth="1.5" strokeDasharray="3 3" opacity="0.4" />
        
        {/* Right Penalty Area */}
        <rect x="630" y="140" width="130" height="220" stroke="currentColor" strokeWidth="1.5" opacity="0.4" />
        <path d="M 630 200 A 50 50 0 0 0 630 300" stroke="currentColor" strokeWidth="1.5" strokeDasharray="3 3" opacity="0.4" />
        
        {/* Animated Tactical Passing Curved Arrows */}
        <motion.path
          d="M 220 320 Q 340 180 500 220"
          stroke="#E63946"
          strokeWidth="2"
          strokeDasharray="6 6"
          fill="none"
          animate={{ strokeDashoffset: [0, -48] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
          opacity="0.75"
        />
        <circle cx="500" cy="220" r="5" fill="#E63946" opacity="0.9" />

        <motion.path
          d="M 520 230 Q 580 340 680 270"
          stroke="#F4A261"
          strokeWidth="2"
          strokeDasharray="4 4"
          fill="none"
          animate={{ strokeDashoffset: [-48, 0] }}
          transition={{ duration: 3.5, repeat: Infinity, ease: 'linear' }}
          opacity="0.75"
        />
        <circle cx="680" cy="270" r="5" fill="#F4A261" opacity="0.9" />
      </svg>
    </div>
  );
};

/**
 * 5. CRAZY 2D ROTATING ORBITAL RINGS
 * High-tech sports broadcast orbital graphic for badges and hero focus.
 */
export const CrazyOrbitalRings = ({ size = 'w-48 h-48', className = '' }) => {
  return (
    <div className={`relative flex items-center justify-center pointer-events-none select-none ${size} ${className}`}>
      {/* Clockwise Outer Segment Ring */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
        className="absolute inset-0 rounded-full border border-dashed border-red-500/35"
      />
      {/* Counter-Clockwise Middle Ring */}
      <motion.div
        animate={{ rotate: -360 }}
        transition={{ duration: 16, repeat: Infinity, ease: 'linear' }}
        className="absolute inset-4 rounded-full border border-amber-400/30"
      >
        <span className="absolute top-0 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-amber-400" />
      </motion.div>
      {/* Inner Radar Sweep */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
        className="absolute inset-8 rounded-full border border-white/20"
      />
    </div>
  );
};

/**
 * 6. SCROLL REVEAL WRAPPER
 * Ultra-snappy, pre-triggered reveal with zero perceptual delay.
 */
export const Reveal = ({ 
  children, 
  direction = 'up', 
  delay = 0, 
  duration = 0.28, 
  className = '',
}) => {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  const directions = {
    up: { y: 10, x: 0 },
    down: { y: -10, x: 0 },
    left: { x: 12, y: 0 },
    right: { x: -12, y: 0 },
    none: { x: 0, y: 0 },
  };

  const offset = directions[direction] || directions.up;

  return (
    <motion.div
      initial={{ opacity: 0.4, x: offset.x, y: offset.y }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: '60px' }}
      transition={{ duration, delay, ease: MOTION_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

/**
 * 7. STAGGER CONTAINER & ITEM
 * Ultra-fast micro-stagger for cards with zero delay.
 */
export const StaggerContainer = ({ 
  children, 
  stagger = 0.03, 
  delayChildren = 0, 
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
      viewport={{ once: true, margin: '60px' }}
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
        hidden: { opacity: 0.5, y: 8 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.22, ease: MOTION_EASE } },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

/**
 * 8. IMAGE REVEAL MASK
 */
export const ImageReveal = ({ 
  children,
  className = '', 
}) => {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ clipPath: 'inset(10% 0 10% 0 round 16px)', opacity: 0.3 }}
      whileInView={{ clipPath: 'inset(0% 0 0% 0 round 16px)', opacity: 1 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.8, ease: MOTION_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

/**
 * 9. ANIMATED HEADING WITH ACCENT UNDERLINE
 */
export const AnimatedHeading = ({ 
  title, 
  subtitle, 
  action,
  align = 'left',
  className = ''
}) => {
  const prefersReduced = useReducedMotion();

  const alignmentClass = align === 'center' ? 'text-center items-center' : 'text-left items-start';

  if (prefersReduced) {
    return (
      <div className={`flex flex-col sm:flex-row justify-between items-start sm:items-end gap-3 mb-6 ${className}`}>
        <div>
          {subtitle && (
            <span className="text-xs font-black text-gdfa-red uppercase tracking-widest block mb-1">
              {subtitle}
            </span>
          )}
          <h2 className="font-heading font-black text-gdfa-navy text-2xl sm:text-3xl tracking-tight">
            {title}
          </h2>
        </div>
        {action && <div>{action}</div>}
      </div>
    );
  }

  return (
    <div className={`flex flex-col sm:flex-row justify-between items-start sm:items-end gap-3 mb-6 ${className}`}>
      <div className={`flex flex-col ${alignmentClass}`}>
        {subtitle && (
          <motion.div
            initial={{ opacity: 0, x: -10 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, ease: MOTION_EASE }}
            className="flex items-center gap-2 mb-1"
          >
            <span className="w-2 h-2 rounded-full bg-gdfa-red animate-pulse" />
            <span className="text-xs font-black text-gdfa-red uppercase tracking-widest">
              {subtitle}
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
      </div>

      {action && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.2 }}
        >
          {action}
        </motion.div>
      )}
    </div>
  );
};

/**
 * 10. MAGNETIC & INTERACTIVE BUTTON
 */
export const MotionButton = ({ 
  children, 
  className = '', 
  onClick, 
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
      whileHover={{ scale: disabled ? 1 : 1.03 }}
      whileTap={{ scale: disabled ? 1 : 0.97 }}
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
