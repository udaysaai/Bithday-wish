'use client';

import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { gsap } from 'gsap';

// Sample memories - in a real app, these would come from props or an API
const memories = [
  {
    id: 1,
    text: "Remember when we went to the beach last summer?",
    image: "/images/beach.jpg" // These images would need to be added to the public folder
  },
  {
    id: 2,
    text: "That time we had a picnic in the park!",
    image: "/images/picnic.jpg"
  },
  {
    id: 3,
    text: "Your graduation day was amazing!",
    image: "/images/graduation.jpg"
  },
  {
    id: 4,
    text: "Remember our road trip to the mountains?",
    image: "/images/mountains.jpg"
  },
  {
    id: 5,
    text: "That surprise party we threw for you!",
    image: "/images/party.jpg"
  }
];

const MemoryTree: React.FC = () => {
  const treeRef = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    if (treeRef.current) {
      // Create the tree trunk
      gsap.to(treeRef.current.querySelector('.tree-trunk'), {
        height: '100%',
        duration: 2,
        ease: 'power2.inOut'
      });
      
      // Animate the branches
      gsap.to(treeRef.current.querySelectorAll('.tree-branch'), {
        width: '100%',
        duration: 1.5,
        stagger: 0.3,
        ease: 'power2.inOut',
        delay: 1
      });
    }
  }, []);
  
  return (
    <motion.div
      className="w-full mt-12 mb-8"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <h2 className="text-2xl font-bold text-center text-gray-800 mb-6">
        Your Memories
      </h2>
      
      <div ref={treeRef} className="memory-tree h-[600px] relative">
        {/* Tree trunk */}
        <div className="tree-trunk absolute left-1/2 transform -translate-x-1/2 w-4 bg-amber-800 h-0 bottom-0 z-0"></div>
        
        {/* Memories with branches */}
        {memories.map((memory, index) => {
          const isLeft = index % 2 === 0;
          const topPosition = 20 + (index * 100);
          
          return (
            <div key={memory.id} className="relative" style={{ top: `${topPosition}px` }}>
              {/* Branch */}
              <div 
                className={`tree-branch absolute top-1/2 ${isLeft ? 'left-1/2' : 'right-1/2'} h-2 bg-amber-700 w-0 z-10`}
                style={{ 
                  transform: `translateY(-50%)`,
                  transformOrigin: isLeft ? 'left' : 'right',
                  left: isLeft ? '50%' : 'auto',
                  right: isLeft ? 'auto' : '50%',
                  width: 0
                }}
              ></div>
              
              {/* Memory card */}
              <motion.div 
                className={`memory-item ${isLeft ? 'left-0' : 'right-0'} w-64 z-20`}
                initial={{ opacity: 0, x: isLeft ? -50 : 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1.5 + (index * 0.3), duration: 0.5 }}
                whileHover={{ scale: 1.05, boxShadow: '0 10px 25px rgba(0,0,0,0.1)' }}
              >
                <div className="relative h-32 overflow-hidden rounded-t-lg bg-gray-200">
                  {/* In a real app, you would use next/image here */}
                  <div className="absolute inset-0 bg-gradient-to-r from-pink-200 to-purple-200 flex items-center justify-center text-lg font-bold text-white">
                    {/* Placeholder for image */}
                    Memory {memory.id}
                  </div>
                </div>
                <div className="p-4">
                  <p className="text-gray-800">{memory.text}</p>
                </div>
              </motion.div>
            </div>
          );
        })}
        
        {/* Tree top decoration */}
        <motion.div
          className="absolute top-0 left-1/2 transform -translate-x-1/2 w-16 h-16 bg-green-500 rounded-full z-30"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 3, type: 'spring' }}
        >
          <div className="absolute inset-0 flex items-center justify-center text-white font-bold">
            ❤️
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default MemoryTree; 