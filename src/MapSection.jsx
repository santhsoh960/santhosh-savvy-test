import React from 'react';
import { motion } from 'framer-motion';

const MapSection = () => {
  return (
    <div className="w-full min-h-screen bg-zinc-900 flex flex-col items-center justify-center p-10 overflow-hidden relative">
      
      {/* Section Title */}
      <motion.h2 
        className="text-4xl md:text-5xl font-bold text-white mb-20 z-10"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        Global Connectivity
      </motion.h2>

      {/* The Floating Map Container */}
      <div className="relative w-full max-w-5xl aspect-video">
        
        {/* THE MAP IMAGE - Floating Animation applied here */}
        <motion.img
          // Using a high-quality transparent world map
          src="https://upload.wikimedia.org/wikipedia/commons/2/2c/World_map_blank_black_lines_4500px_monochrome.png" 
          alt="World Map"
          className="w-full h-full object-contain filter invert opacity-60" 
          
          // ANIMATION LOGIC:
          // y: [0, -20, 0] -> Moves up 20px, then back down to 0
          animate={{ y: [0, -20, 0] }}
          transition={{ 
            duration: 5,        // Takes 5 seconds for one full loop
            repeat: Infinity,   // Never stops
            ease: "easeInOut"   // Smooth start and end (no jerky movement)
          }}
        />

        {/* Floating Marker 1 (New York area) */}
        <motion.div 
          className="absolute top-[30%] left-[28%] w-4 h-4 bg-blue-500 rounded-full shadow-[0_0_15px_#3b82f6]"
          animate={{ scale: [1, 1.2, 1], opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 2, repeat: Infinity }}
        />
        
        {/* Floating Marker 2 (India area) */}
        <motion.div 
          className="absolute top-[45%] left-[68%] w-4 h-4 bg-purple-500 rounded-full shadow-[0_0_15px_#a855f7]"
          animate={{ scale: [1, 1.2, 1], opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 2, repeat: Infinity, delay: 1 }}
        />

      </div>
      
      {/* Background Glow Effect */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-900/20 rounded-full blur-[100px] pointer-events-none" />
    </div>
  );
};

export default MapSection;