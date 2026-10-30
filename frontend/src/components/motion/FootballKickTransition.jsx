import React, { useRef, useState } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';

/**
 * FOOTBALL KICK SIGNATURE TRANSITION
 * Occasional signature animation:
 * A stylized football curls at high speed across the screen with an energetic 
 * crimson speed-trail, revealing the next landmark section.
 */
export const FootballKickTransition = ({ 
  children, 
  title = "GDFA Signature Showcase",
  badge = "Matchday Spotlight",
  className = "" 
}) => {
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div ref={containerRef} className={`relative overflow-hidden ${className}`}>
      {/* 1. KICK TRAJECTORY & FLYING FOOTBALL OVERLAY */}
      <div className="absolute inset-0 pointer-events-none z-30 overflow-hidden">
        {isInView && (
          <>
            {/* Speed Smoke & Laser Trail behind the ball */}
            <motion.div
              initial={{ scaleX: 0, opacity: 0, x: '-20%' }}
              animate={{ 
                scaleX: [0, 1.2, 0.4, 0], 
                opacity: [0, 0.85, 0.6, 0],
                x: ['-20%', '30%', '80%', '130%'] 
              }}
              transition={{ duration: 1.15, ease: [0.16, 1, 0.3, 1] }}
              className="absolute top-1/2 -translate-y-1/2 left-0 right-0 h-10 sm:h-14 bg-gradient-to-r from-transparent via-gdfa-red to-gdfa-gold blur-md rounded-full origin-left"
            />

            {/* Impact Shockwave Ring where the ball is kicked */}
            <motion.div
              initial={{ scale: 0.2, opacity: 0.9 }}
              animate={{ scale: 2.8, opacity: 0 }}
              transition={{ duration: 0.75, ease: 'easeOut' }}
              className="absolute top-1/2 -translate-y-1/2 left-4 sm:left-12 w-16 h-16 sm:w-24 sm:h-24 rounded-full border-2 border-gdfa-red"
            />

            {/* The High-Velocity Flying Football */}
            <motion.div
              initial={{ 
                x: '-120px', 
                y: 80, 
                rotate: 0, 
                scale: 0.6 
              }}
              animate={{ 
                x: 'calc(100vw + 140px)', 
                y: [-20, -70, 40], 
                rotate: 1440, 
                scale: [0.75, 1.25, 0.9] 
              }}
              transition={{ 
                duration: 1.2, 
                ease: [0.22, 1, 0.36, 1],
                y: { duration: 1.2, times: [0, 0.45, 1], ease: 'easeInOut' }
              }}
              className="absolute top-1/2 -translate-y-1/2 select-none"
            >
              {/* Football SVG with Specular Shadow & Stitching */}
              <div className="relative w-14 h-14 sm:w-18 sm:h-18">
                {/* Motion Glow Aura */}
                <div className="absolute inset-0 rounded-full bg-red-500/40 blur-md scale-125" />

                <svg 
                  viewBox="0 0 100 100" 
                  className="w-full h-full drop-shadow-[0_10px_20px_rgba(0,0,0,0.6)]"
                >
                  {/* Outer White Leather Ball */}
                  <circle cx="50" cy="50" r="48" fill="#FFFFFF" stroke="#101D35" strokeWidth="3" />
                  
                  {/* Center Black Pentagon */}
                  <polygon points="50,30 68,43 61,64 39,64 32,43" fill="#101D35" />
                  
                  {/* Connecting Stitching Lines */}
                  <line x1="50" y1="30" x2="50" y2="4" stroke="#101D35" strokeWidth="3" />
                  <line x1="68" y1="43" x2="94" y2="35" stroke="#101D35" strokeWidth="3" />
                  <line x1="61" y1="64" x2="78" y2="92" stroke="#101D35" strokeWidth="3" />
                  <line x1="39" y1="64" x2="22" y2="92" stroke="#101D35" strokeWidth="3" />
                  <line x1="32" y1="43" x2="6" y2="35" stroke="#101D35" strokeWidth="3" />

                  {/* Corner Patches */}
                  <polygon points="50,4 35,2 38,12 62,12 65,2" fill="#101D35" />
                  <polygon points="94,35 98,48 88,52 82,30" fill="#101D35" />
                  <polygon points="6,35 18,30 12,52 2,48" fill="#101D35" />
                  
                  {/* Specular Highlight Gloss */}
                  <circle cx="36" cy="30" r="14" fill="white" opacity="0.35" />
                </svg>
              </div>
            </motion.div>
          </>
        )}
      </div>

      {/* 2. REVEALED SECTION CONTENT */}
      <motion.div
        initial={{ opacity: 0.25, clipPath: 'inset(0% 100% 0% 0%)' }}
        animate={isInView ? { 
          opacity: 1, 
          clipPath: 'inset(0% 0% 0% 0%)' 
        } : {}}
        transition={{ 
          duration: 0.95, 
          delay: 0.25, 
          ease: [0.16, 1, 0.3, 1] 
        }}
        className="relative z-10"
      >
        {children}
      </motion.div>
    </div>
  );
};

