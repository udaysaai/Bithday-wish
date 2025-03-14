'use client';

import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { gsap } from 'gsap';

interface BirthdayCakeProps {
  blowStrength: number;
}

const BirthdayCake: React.FC<BirthdayCakeProps> = ({ blowStrength }) => {
  const flameRef = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    if (flameRef.current) {
      // Animate flame based on blow strength
      gsap.to(flameRef.current, {
        scaleY: Math.max(0.5, 1 - blowStrength / 100),
        scaleX: Math.max(0.5, 1 - blowStrength / 150),
        opacity: Math.max(0.3, 1 - blowStrength / 80),
        duration: 0.1
      });
      
      // Add some random movement to the flame
      gsap.to(flameRef.current, {
        x: `random(-3, 3)`,
        y: `random(-2, 0)`,
        duration: 0.3,
        repeat: -1,
        yoyo: true
      });
    }
  }, [blowStrength]);
  
  return (
    <motion.div
      className="relative w-64 h-64"
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      transition={{ type: 'spring', delay: 0.8 }}
    >
      {/* Cake Base */}
      <div className="absolute bottom-0 w-full h-24 bg-birthday-yellow rounded-lg"></div>
      <div className="absolute bottom-24 w-full h-16 bg-birthday-pink rounded-t-lg"></div>
      
      {/* Candle */}
      <div className="absolute left-1/2 bottom-40 w-4 h-20 bg-white transform -translate-x-1/2 rounded-sm">
        {/* Flame */}
        <div 
          ref={flameRef}
          className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-full"
        >
          <div className="w-6 h-10 bg-yellow-500 rounded-full filter blur-sm opacity-80"></div>
          <div className="absolute top-1 left-1/2 transform -translate-x-1/2 w-3 h-6 bg-orange-500 rounded-full filter blur-sm"></div>
          <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-2 h-4 bg-white rounded-full filter blur-sm"></div>
        </div>
      </div>
      
      {/* Decorations */}
      <motion.div 
        className="absolute bottom-16 left-1/4 w-3 h-3 bg-white rounded-full"
        animate={{ y: [0, -5, 0] }}
        transition={{ duration: 2, repeat: Infinity, delay: 0.2 }}
      ></motion.div>
      <motion.div 
        className="absolute bottom-20 left-1/2 w-3 h-3 bg-white rounded-full"
        animate={{ y: [0, -5, 0] }}
        transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
      ></motion.div>
      <motion.div 
        className="absolute bottom-16 right-1/4 w-3 h-3 bg-white rounded-full"
        animate={{ y: [0, -5, 0] }}
        transition={{ duration: 2, repeat: Infinity, delay: 0.8 }}
      ></motion.div>
      
      {/* Blow strength indicator (for debugging) */}
      {/* <div className="absolute bottom-0 left-0 text-xs text-white">
        Blow strength: {Math.round(blowStrength)}
      </div> */}
    </motion.div>
  );
};

export default BirthdayCake; 