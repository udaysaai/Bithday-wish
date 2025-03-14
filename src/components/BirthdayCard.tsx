'use client';

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Confetti from 'react-confetti';
import { useWindowSize } from 'react-use';
import BirthdayCake from './BirthdayCake';
import MemoryTree from './MemoryTree';
import AgeCounter from './AgeCounter';
import { gsap } from 'gsap';

interface BirthdayCardProps {
  recipientName: string;
}

const BirthdayCard: React.FC<BirthdayCardProps> = ({ recipientName }) => {
  const [isCardOpen, setIsCardOpen] = useState(false);
  const [isCandleBlown, setIsCandleBlown] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);
  const [showMemories, setShowMemories] = useState(false);
  const [micPermission, setMicPermission] = useState<boolean | null>(null);
  const [blowStrength, setBlowStrength] = useState(0);
  const { width, height } = useWindowSize();
  
  const cardRef = useRef<HTMLDivElement>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const micRef = useRef<MediaRecorder | null>(null);
  
  // Initialize audio context and analyzer
  useEffect(() => {
    if (typeof window !== 'undefined') {
      audioRef.current = new Audio('/sounds/birthday-song.mp3');
    }
    
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
      
      if (micRef.current) {
        micRef.current.stop();
        micRef.current = null;
      }
    };
  }, []);
  
  // Handle card opening animation
  useEffect(() => {
    if (isCardOpen && cardRef.current) {
      gsap.to(cardRef.current.querySelector('.card-front'), {
        rotateY: -180,
        duration: 1,
        ease: 'power2.inOut'
      });
      
      // Play birthday song when card is opened
      if (audioRef.current) {
        audioRef.current.play().catch(err => console.error('Error playing audio:', err));
      }
    }
  }, [isCardOpen]);
  
  // Handle microphone setup for blowing candles
  const setupMicrophone = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      setMicPermission(true);
      
      const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
      const analyser = audioContext.createAnalyser();
      const microphone = audioContext.createMediaStreamSource(stream);
      microphone.connect(analyser);
      
      analyser.fftSize = 256;
      const bufferLength = analyser.frequencyBinCount;
      const dataArray = new Uint8Array(bufferLength);
      
      const checkAudioLevel = () => {
        analyser.getByteFrequencyData(dataArray);
        const average = dataArray.reduce((acc, val) => acc + val, 0) / bufferLength;
        setBlowStrength(average);
        
        // If blow is strong enough, blow out the candle
        if (average > 50 && !isCandleBlown) {
          setIsCandleBlown(true);
          setShowConfetti(true);
          
          // Stop checking audio level once candle is blown
          return;
        }
        
        if (!isCandleBlown) {
          requestAnimationFrame(checkAudioLevel);
        }
      };
      
      checkAudioLevel();
      
    } catch (err) {
      console.error('Error accessing microphone:', err);
      setMicPermission(false);
    }
  };
  
  // Handle candle blown event
  useEffect(() => {
    if (isCandleBlown) {
      // Show memories after a delay
      const timer = setTimeout(() => {
        setShowMemories(true);
      }, 3000);
      
      return () => clearTimeout(timer);
    }
  }, [isCandleBlown]);
  
  const handleCardClick = () => {
    if (!isCardOpen) {
      setIsCardOpen(true);
    }
  };
  
  const handleBlowButtonClick = () => {
    setupMicrophone();
  };

  return (
    <div className="w-full max-w-4xl mx-auto">
      {showConfetti && (
        <Confetti
          width={width}
          height={height}
          recycle={false}
          numberOfPieces={500}
          gravity={0.15}
          colors={['#FF69B4', '#FFD700', '#1E90FF', '#FF6347', '#32CD32']}
          onConfettiComplete={() => setShowConfetti(false)}
        />
      )}
      
      <div 
        ref={cardRef}
        className={`birthday-card ${isCardOpen ? 'card-open' : ''}`}
        onClick={handleCardClick}
      >
        {/* Card Front */}
        <motion.div 
          className="card-front bg-birthday-pink p-8 rounded-lg shadow-xl text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <motion.div
            className="text-white text-4xl font-bold mb-4"
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            Happy Birthday!
          </motion.div>
          <motion.div 
            className="text-white text-2xl"
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            Click to open
          </motion.div>
          <motion.div
            className="absolute bottom-4 right-4 text-white text-lg"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
          >
            To: {recipientName}
          </motion.div>
        </motion.div>
        
        {/* Card Inside */}
        <AnimatePresence>
          {isCardOpen && (
            <motion.div 
              className="card-inside absolute inset-0 bg-white p-8 rounded-lg flex flex-col items-center justify-center"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              <motion.h1 
                className="text-4xl font-bold text-birthday-pink mb-6 text-center"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.7, type: 'spring' }}
              >
                Happy Birthday, {recipientName}!
              </motion.h1>
              
              {!isCandleBlown ? (
                <>
                  <BirthdayCake blowStrength={blowStrength} />
                  
                  {micPermission === null && (
                    <motion.button
                      className="mt-8 btn-primary"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={handleBlowButtonClick}
                    >
                      Blow out the candles!
                    </motion.button>
                  )}
                  
                  {micPermission === false && (
                    <p className="mt-4 text-red-500">
                      Please allow microphone access to blow out the candles
                    </p>
                  )}
                  
                  {micPermission === true && (
                    <p className="mt-4 text-gray-600 animate-pulse">
                      Blow into your microphone to blow out the candles!
                    </p>
                  )}
                </>
              ) : (
                <motion.div 
                  className="w-full"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.5 }}
                >
                  <motion.div
                    className="text-3xl font-bold text-center mb-8 text-birthday-blue"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.7, type: 'spring' }}
                  >
                    Hooray! 🎉
                  </motion.div>
                  
                  <AgeCounter />
                  
                  {showMemories && <MemoryTree />}
                </motion.div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default BirthdayCard; 