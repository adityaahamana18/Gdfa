import React from 'react';
import { motion } from 'framer-motion';

export const InfiniteMarquee = ({ 
  items, 
  speed = 25, 
  direction = 'left',
  pauseOnHover = true,
  className = '',
  variant = 'default' // 'default' | 'gold' | 'dark'
}) => {
  const defaultItems = [
    'GWALIOR DISTRICT FOOTBALL ASSOCIATION',
    'ESTD 1952',
    'CAPTAIN ROOP SINGH STADIUM',
    'AIFF & MPFA SANCTIONED',
    'U-15 DISTRICT LEAGUE 2026',
    'GRASSROOTS TALENT PIPELINE',
    'DEVELOPING DISTRICT CHAMPIONS',
    'THE BEAUTIFUL GAME IN GWALIOR'
  ];

  const marqueeText = items || defaultItems;

  const bgStyles = {
    default: 'bg-gdfa-navy border-y border-white/10 text-white',
    gold: 'bg-gradient-to-r from-amber-500 via-gdfa-gold to-amber-600 text-gdfa-dark border-y border-amber-300 font-black',
    dark: 'bg-[#060B1A] border-y border-red-500/20 text-slate-200'
  };

  return (
    <div className={`overflow-hidden select-none py-3 relative ${bgStyles[variant] || bgStyles.default} ${className}`}>
      {/* Edge Blur Vignette for smooth text fade */}
      <div className="absolute left-0 top-0 bottom-0 w-12 sm:w-24 bg-gradient-to-r from-gdfa-dark to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-12 sm:w-24 bg-gradient-to-l from-gdfa-dark to-transparent z-10 pointer-events-none" />

      <motion.div
        className="flex whitespace-nowrap will-change-transform"
        animate={{
          x: direction === 'left' ? ['0%', '-50%'] : ['-50%', '0%'],
        }}
        transition={{
          duration: speed,
          repeat: Infinity,
          ease: 'linear',
        }}
        whileHover={pauseOnHover ? { animationPlayState: 'paused' } : {}}
      >
        {/* Render duplicate arrays to achieve seamless infinite loop */}
        {[...marqueeText, ...marqueeText, ...marqueeText, ...marqueeText].map((text, idx) => (
          <div key={idx} className="flex items-center gap-4 mx-4 sm:mx-6 shrink-0">
            <span className="font-heading font-black text-xs sm:text-sm tracking-[0.2em] uppercase">
              {text}
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-gdfa-red animate-pulse" />
          </div>
        ))}
      </motion.div>
    </div>
  );
};

