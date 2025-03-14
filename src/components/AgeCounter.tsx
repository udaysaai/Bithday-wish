'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const AgeCounter: React.FC = () => {
  const [age, setAge] = useState({ years: 0, days: 0, hours: 0, minutes: 0, seconds: 0 });
  
  useEffect(() => {
    // For demo purposes, we'll use a fixed birthday
    // In a real app, you would get this from props or a form
    const birthday = new Date();
    birthday.setFullYear(birthday.getFullYear() - 25); // Example: 25 years old
    
    const updateAge = () => {
      const now = new Date();
      const diff = now.getTime() - birthday.getTime();
      
      // Calculate time units
      const years = Math.floor(diff / (1000 * 60 * 60 * 24 * 365.25));
      const days = Math.floor((diff % (1000 * 60 * 60 * 24 * 365.25)) / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((diff % (1000 * 60)) / 1000);
      
      setAge({ years, days, hours, minutes, seconds });
    };
    
    // Update immediately and then every second
    updateAge();
    const interval = setInterval(updateAge, 1000);
    
    return () => clearInterval(interval);
  }, []);
  
  const counterVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.1,
        duration: 0.5
      }
    })
  };
  
  return (
    <motion.div 
      className="w-full max-w-lg mx-auto bg-gray-100 p-6 rounded-lg shadow-md"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <h2 className="text-2xl font-bold text-center text-gray-800 mb-4">
        You are now:
      </h2>
      
      <div className="grid grid-cols-5 gap-2 text-center">
        <motion.div 
          className="bg-birthday-pink p-3 rounded-lg text-white"
          custom={0}
          variants={counterVariants}
          initial="hidden"
          animate="visible"
        >
          <div className="text-3xl font-bold">{age.years}</div>
          <div className="text-xs">Years</div>
        </motion.div>
        
        <motion.div 
          className="bg-birthday-blue p-3 rounded-lg text-white"
          custom={1}
          variants={counterVariants}
          initial="hidden"
          animate="visible"
        >
          <div className="text-3xl font-bold">{age.days}</div>
          <div className="text-xs">Days</div>
        </motion.div>
        
        <motion.div 
          className="bg-birthday-yellow p-3 rounded-lg text-gray-800"
          custom={2}
          variants={counterVariants}
          initial="hidden"
          animate="visible"
        >
          <div className="text-3xl font-bold">{age.hours}</div>
          <div className="text-xs">Hours</div>
        </motion.div>
        
        <motion.div 
          className="bg-green-500 p-3 rounded-lg text-white"
          custom={3}
          variants={counterVariants}
          initial="hidden"
          animate="visible"
        >
          <div className="text-3xl font-bold">{age.minutes}</div>
          <div className="text-xs">Minutes</div>
        </motion.div>
        
        <motion.div 
          className="bg-purple-500 p-3 rounded-lg text-white"
          custom={4}
          variants={counterVariants}
          initial="hidden"
          animate="visible"
        >
          <div className="text-3xl font-bold">{age.seconds}</div>
          <div className="text-xs">Seconds</div>
        </motion.div>
      </div>
      
      <motion.p 
        className="text-center mt-4 text-gray-600"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
      >
        That's {age.years * 365 + age.days} days, {age.years * 8760 + age.days * 24 + age.hours} hours, 
        and {age.years * 525600 + age.days * 1440 + age.hours * 60 + age.minutes} minutes of amazing life!
      </motion.p>
    </motion.div>
  );
};

export default AgeCounter; 