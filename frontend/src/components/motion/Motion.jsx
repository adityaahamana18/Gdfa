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

    // Trigger explosive power shot impact on screen at 1500ms
    const impactTimer = setTimeout(() => {
      setImpacted(true);
    }, 1500);

    // Complete transition and reveal home page at 3400ms
    const dismissTimer = setTimeout(() => {
      handleDismiss();
    }, 3400);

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
          className="fixed inset-0 z-[100] flex items-center justify-center select-none overflow-hidden"
          style={{
            background: 'radial-gradient(ellipse at 50% 90%, #0e4e24 0%, #093818 50%, #04180a 100%)'
          }}
          onClick={handleDismiss}
        >
          {/* 1. REALISTIC GREEN GRASS TURF WITH ALTERNATING MOWN LAWN STRIPES */}
          <div 
            className="absolute inset-0 pointer-events-none opacity-85"
            style={{
              backgroundImage: `repeating-linear-gradient(
                0deg,
                rgba(11, 68, 30, 0.95) 0px,
                rgba(11, 68, 30, 0.95) 48px,
                rgba(16, 89, 39, 0.95) 48px,
                rgba(16, 89, 39, 0.95) 96px
              )`
            }}
          />

          {/* Grass Turf Micro-Texture Noise Overlay */}
          <div 
            className="absolute inset-0 pointer-events-none opacity-20 mix-blend-overlay"
            style={{
              backgroundImage: 'radial-gradient(circle at 50% 50%, #ffffff 1px, transparent 1px)',
              backgroundSize: '8px 8px'
            }}
          />

          {/* 3D PERSPECTIVE STADIUM PITCH CHALK MARKINGS */}
          <div 
            className="absolute inset-0 flex items-center justify-center pointer-events-none"
            style={{
              perspective: '1000px',
            }}
          >
            <div 
              className="w-[120vw] h-[80vh] flex items-center justify-center relative"
              style={{
                transform: 'rotateX(58deg) translateY(10%)',
                transformStyle: 'preserve-3d'
              }}
            >
              {/* Pitch Halfway Line */}
              <div className="absolute w-full h-1 bg-white/40 shadow-[0_0_10px_rgba(255,255,255,0.4)]" />

              {/* Pitch Center Circle */}
              <div className="w-80 h-80 sm:w-96 sm:h-96 rounded-full border-4 border-white/40 shadow-[0_0_15px_rgba(255,255,255,0.3)] flex items-center justify-center">
                {/* Center Kickoff Spot */}
                <div className="w-4 h-4 rounded-full bg-white/70 shadow-[0_0_8px_white]" />
              </div>

              {/* Center Circle Inner Grid Texture */}
              <div className="absolute w-[600px] h-[350px] border-2 border-white/25 rounded-3xl" />
            </div>
          </div>

          {/* 2. POWERFUL STADIUM FLOODLIGHT BEAMS OVER THE GREEN TURF */}
          {/* Top-Left Floodlight */}
          <div 
            className="absolute -top-20 -left-20 w-[60vw] h-[60vw] pointer-events-none opacity-60"
            style={{
              background: 'radial-gradient(circle at 20% 20%, rgba(255,255,255,0.7) 0%, rgba(160,255,180,0.2) 35%, transparent 70%)'
            }}
          />
          {/* Top-Right Floodlight */}
          <div 
            className="absolute -top-20 -right-20 w-[60vw] h-[60vw] pointer-events-none opacity-60"
            style={{
              background: 'radial-gradient(circle at 80% 20%, rgba(255,255,255,0.7) 0%, rgba(160,255,180,0.2) 35%, transparent 70%)'
            }}
          />

          {/* Stadium Searchlight Sweeping Cones */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
            className="absolute -inset-full opacity-15 pointer-events-none"
            style={{
              background: 'conic-gradient(from 0deg at 50% 50%, transparent 0deg, rgba(255,255,255,0.25) 25deg, transparent 55deg, rgba(245,158,11,0.2) 200deg, transparent 230deg)'
            }}
          />

          {/* Stadium Night Vignette (Focus on center action) */}
          <div 
            className="absolute inset-0 pointer-events-none"
            style={{
              background: 'radial-gradient(ellipse at 50% 50%, transparent 35%, rgba(2,16,7,0.7) 75%, rgba(0,8,3,0.95) 100%)'
            }}
          />

          {/* 3. CAMERA SHAKE ON POWER SHOT IMPACT */}
          <motion.div
            animate={impacted ? {
              x: [-16, 18, -14, 14, -8, 8, -4, 4, -2, 0],
              y: [-14, 16, -10, 10, -6, 6, -2, 0],
            } : { x: 0, y: 0 }}
            transition={{ duration: 0.45, ease: 'easeOut' }}
            className="relative z-10 w-full h-full flex items-center justify-center pointer-events-none"
          >
            {/* TURF IMPACT KICK PARTICLES (Fires as shot is launched) */}
            <motion.div
              initial={{ scale: 0, opacity: 1 }}
              animate={{ 
                scale: [0, 1.5, 2.5], 
                opacity: [1, 0.8, 0],
                y: [160, 140, 120]
              }}
              transition={{ duration: 0.45, ease: 'easeOut' }}
              className="absolute w-28 h-28 pointer-events-none z-0"
            >
              <div className="w-full h-full rounded-full bg-radial from-emerald-400/80 via-emerald-600/40 to-transparent blur-md" />
              {/* Grass Bits Spray */}
              <div className="absolute top-1/2 left-1/4 w-2 h-2 rounded-full bg-emerald-300 blur-2xs" />
              <div className="absolute top-1/3 right-1/4 w-1.5 h-1.5 rounded-full bg-amber-200 blur-2xs" />
              <div className="absolute bottom-1/4 left-1/3 w-2.5 h-1 rounded-full bg-emerald-400 rotate-45" />
            </motion.div>

            {/* BALL FLIGHT MOTION BLUR SPEED TRAIL */}
            <motion.div
              initial={{ scale: 0.1, opacity: 0 }}
              animate={{ 
                scale: [0.1, 0.6, 1.8, 4.5], 
                opacity: [0, 0.7, 0.5, 0],
                y: [160, 90, 20, 0]
              }}
              transition={{ duration: 1.5, ease: [0.2, 0.7, 0.3, 1] }}
              className="absolute w-48 h-48 rounded-full bg-gradient-to-t from-emerald-400/50 via-white/40 to-transparent blur-2xl pointer-events-none"
            />

            {/* 4. REALISTIC 3D FOOTBALL FLYING LIKE A POWER SHOT ("Shoot Maraa Ho") */}
            <motion.div
              initial={{ 
                scale: 0.1, 
                rotate: 0, 
                opacity: 0.6,
                x: -30,
                y: 160 
              }}
              animate={{ 
                scale: [0.1, 0.18, 0.45, 1.15, 2.8, 9.5],
                x: [-30, -20, 15, -8, 0],
                y: [160, 115, 55, 10, 0],
                rotate: [0, 220, 680, 1380, 2240],
                opacity: [0.6, 1, 1, 1, 1, 0.1],
              }}
              transition={{ 
                duration: 1.5, 
                ease: [0.25, 0.1, 0.2, 1], // Explosive rocket acceleration curve
                times: [0, 0.2, 0.45, 0.72, 0.9, 1]
              }}
              className="relative w-48 h-48 sm:w-60 sm:h-60 flex items-center justify-center select-none"
            >
              {/* REALISTIC 3D SHADED SOCCER MATCH BALL */}
              <svg 
                viewBox="0 0 100 100" 
                className="w-full h-full drop-shadow-[0_20px_35px_rgba(0,0,0,0.9)]"
              >
                <defs>
                  {/* Primary 3D Sphere Spherical Shading with Stadium Floodlight Highlight */}
                  <radialGradient id="realisticBallSphere" cx="32%" cy="28%" r="68%">
                    <stop offset="0%" stopColor="#FFFFFF" />
                    <stop offset="35%" stopColor="#F8FAFC" />
                    <stop offset="65%" stopColor="#CBD5E1" />
                    <stop offset="88%" stopColor="#475569" />
                    <stop offset="100%" stopColor="#0F172A" />
                  </radialGradient>

                  {/* Grass Bounce Tint on Ball Underside */}
                  <radialGradient id="grassBounceTint" cx="50%" cy="95%" r="45%">
                    <stop offset="0%" stopColor="rgba(34,197,94,0.35)" />
                    <stop offset="60%" stopColor="rgba(34,197,94,0.1)" />
                    <stop offset="100%" stopColor="transparent" />
                  </radialGradient>

                  {/* Textured Black Carbon Leather Pentagon Panels */}
                  <radialGradient id="carbonPentagon" cx="38%" cy="32%" r="62%">
                    <stop offset="0%" stopColor="#334155" />
                    <stop offset="50%" stopColor="#1E293B" />
                    <stop offset="100%" stopColor="#050811" />
                  </radialGradient>

                  {/* Specular Glare */}
                  <linearGradient id="specularGlint" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.8" />
                    <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
                  </linearGradient>
                </defs>

                {/* 3D Ball Sphere */}
                <circle cx="50" cy="50" r="48" fill="url(#realisticBallSphere)" stroke="#090E17" strokeWidth="2.5" />

                {/* Underneath Turf Reflection Bounce */}
                <circle cx="50" cy="50" r="48" fill="url(#grassBounceTint)" />

                {/* Central Pentagon (The classic black pentagon with 3D leather depth) */}
                <polygon 
                  points="50,29 69,43 62,65 38,65 31,43" 
                  fill="url(#carbonPentagon)" 
                  stroke="#070B14" 
                  strokeWidth="2.2" 
                />

                {/* Stitched Panel Seams Connecting Pentagons to Outer Hexagons */}
                <line x1="50" y1="29" x2="50" y2="3" stroke="#0B0F19" strokeWidth="2.6" strokeLinecap="round" />
                <line x1="69" y1="43" x2="95" y2="34" stroke="#0B0F19" strokeWidth="2.6" strokeLinecap="round" />
                <line x1="62" y1="65" x2="80" y2="92" stroke="#0B0F19" strokeWidth="2.6" strokeLinecap="round" />
                <line x1="38" y1="65" x2="20" y2="92" stroke="#0B0F19" strokeWidth="2.6" strokeLinecap="round" />
                <line x1="31" y1="43" x2="5" y2="34" stroke="#0B0F19" strokeWidth="2.6" strokeLinecap="round" />

                {/* Outer Black Panels on Sphere Curvature */}
                <polygon points="50,3 69,4 79,19 69,43 50,29" fill="url(#carbonPentagon)" stroke="#0B0F19" strokeWidth="1.8" opacity="0.95" />
                <polygon points="50,3 31,4 21,19 31,43 50,29" fill="url(#carbonPentagon)" stroke="#0B0F19" strokeWidth="1.8" opacity="0.95" />
                <polygon points="62,65 80,92 50,97 38,65" fill="url(#carbonPentagon)" stroke="#0B0F19" strokeWidth="1.8" opacity="0.95" />
                <polygon points="69,43 95,34 98,58 85,76 62,65" fill="#E2E8F0" stroke="#0B0F19" strokeWidth="2" opacity="0.9" />
                <polygon points="31,43 5,34 2,58 15,76 38,65" fill="#E2E8F0" stroke="#0B0F19" strokeWidth="2" opacity="0.9" />

                {/* Embossed Seam Highlight Grooves */}
                <line x1="50.8" y1="29" x2="50.8" y2="3" stroke="#FFFFFF" strokeWidth="0.7" opacity="0.5" />
                <line x1="69.5" y1="43.5" x2="95.5" y2="34.5" stroke="#FFFFFF" strokeWidth="0.7" opacity="0.5" />

                {/* Realistic Curved Specular Reflection (Stadium Floodlight Shine) */}
                <ellipse 
                  cx="34" 
                  cy="22" 
                  rx="15" 
                  ry="7.5" 
                  fill="url(#specularGlint)" 
                  transform="rotate(-28 34 22)" 
                />
                <circle cx="28" cy="18" r="3.5" fill="#FFFFFF" opacity="0.9" />
              </svg>
            </motion.div>

            {/* 5. SCREEN IMPACT EXPLOSION (Shockwaves, Glass Crack & GDFA Banner) */}
            {impacted && (
              <>
                {/* Spiderweb Glass Fracture Lines */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.65 }}
                  animate={{ opacity: 1, scale: 1.05 }}
                  transition={{ duration: 0.12 }}
                  className="absolute inset-0 flex items-center justify-center pointer-events-none z-30"
                >
                  <div className="w-80 h-80 sm:w-96 sm:h-96">
                    <svg viewBox="0 0 400 400" className="w-full h-full drop-shadow-[0_0_18px_rgba(255,255,255,0.95)]">
                      <circle cx="200" cy="200" r="15" fill="#FFFFFF" opacity="0.95" />
                      {/* Radial Cracks */}
                      <path d="M200,200 L50,30 M200,200 L110,15 M200,200 L280,10 M200,200 L370,55 M200,200 L395,175 M200,200 L375,295 M200,200 L330,385 M200,200 L210,398 M200,200 L85,365 M200,200 L15,275 M200,200 L5,175 M200,200 L25,100" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" opacity="0.9" />
                      {/* Jagged Branches */}
                      <path d="M135,125 L100,90 M245,115 L285,85 M315,205 L355,220 M275,265 L310,305 M165,280 L135,330 M85,235 L50,250" stroke="#E2E8F0" strokeWidth="2.2" strokeLinecap="round" opacity="0.8" />
                      {/* Concentric Spiderweb Rings */}
                      <path d="M160,170 Q200,150 240,170 Q250,200 240,230 Q200,250 160,230 Q150,200 160,170 Z" fill="none" stroke="#FFFFFF" strokeWidth="2.2" opacity="0.85" />
                      <path d="M125,145 Q200,105 275,145 Q295,200 275,255 Q200,295 125,255 Q105,200 125,145 Z" fill="none" stroke="#E2E8F0" strokeWidth="1.6" opacity="0.75" />
                      <path d="M85,110 Q200,50 315,110 Q345,200 315,290 Q200,345 85,290 Q55,200 85,110 Z" fill="none" stroke="#CBD5E1" strokeWidth="1.3" opacity="0.55" />
                    </svg>
                  </div>
                </motion.div>

                {/* Shockwave Ring 1: Vivid Emerald Pitch Burst */}
                <motion.div
                  initial={{ scale: 0.1, opacity: 1, borderWidth: '14px' }}
                  animate={{ scale: 5, opacity: 0, borderWidth: '1px' }}
                  transition={{ duration: 0.65, ease: 'easeOut' }}
                  className="absolute w-64 h-64 rounded-full border-emerald-400"
                />

                {/* Shockwave Ring 2: Golden High-Energy Ring */}
                <motion.div
                  initial={{ scale: 0.2, opacity: 0.95, borderWidth: '10px' }}
                  animate={{ scale: 6.2, opacity: 0, borderWidth: '1px' }}
                  transition={{ duration: 0.75, delay: 0.04, ease: 'easeOut' }}
                  className="absolute w-52 h-52 rounded-full border-gdfa-gold"
                />

                {/* Impact Flash */}
                <motion.div
                  initial={{ opacity: 0.7, scale: 0.8 }}
                  animate={{ opacity: 0, scale: 2.5 }}
                  transition={{ duration: 0.55, ease: 'easeOut' }}
                  className="absolute inset-0 bg-radial from-white/40 via-emerald-400/20 to-transparent pointer-events-none"
                />

                {/* Crystal-Clear, High-Contrast GDFA Stadium Banner */}
                <motion.div
                  initial={{ scale: 0.88, opacity: 0, y: 22 }}
                  animate={{ scale: 1, opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, ease: 'easeOut' }}
                  className="absolute text-center z-40 pointer-events-none px-4 max-w-3xl mx-auto"
                >
                  <div className="bg-slate-950/90 backdrop-blur-md rounded-3xl border-2 border-emerald-400/40 p-6 sm:p-8 shadow-[0_25px_60px_rgba(0,0,0,0.95)]">
                    <span className="block text-2xl xs:text-3xl sm:text-5xl font-heading font-black tracking-wider text-white uppercase drop-shadow-[0_4px_16px_rgba(0,0,0,1)]">
                      WHERE PASSION MEETS THE PITCH
                    </span>
                    <div className="inline-flex items-center gap-2 mt-3.5 px-4 py-1.5 rounded-full bg-emerald-950/80 border border-emerald-400/50 text-amber-300 font-mono font-black text-xs sm:text-sm tracking-[0.2em] uppercase shadow-md">
                      <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse shrink-0" />
                      <span>GWALIOR DISTRICT FOOTBALL ASSOCIATION • ESTD. 1952</span>
                    </div>
                  </div>
                </motion.div>
              </>
            )}
          </motion.div>

          {/* Quick Skip Button */}
          <button
            onClick={handleDismiss}
            className="absolute bottom-6 right-6 text-[10px] font-mono uppercase tracking-widest text-white/80 hover:text-white bg-black/40 hover:bg-black/70 px-4 py-2 rounded-full border border-white/20 transition backdrop-blur-md pointer-events-auto shadow-md"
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
