import React, { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { StadiumFootballIntro } from './StadiumFootballIntro';

// Award-winning cinematic easing curves
export const MOTION_EASE = [0.22, 1, 0.36, 1]; // Smooth editorial cinematic ease
export const BOUNCE_EASE = [0.34, 1.56, 0.64, 1];

/**
 * 1. CINEMATIC 3D STADIUM FOOTBALL PRELOADER (Three.js + React Three Fiber)
 */
export const CinematicIntro = (props) => <StadiumFootballIntro {...props} />;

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
