import React from 'react';
import { motion } from 'framer-motion';

const BridgeCard = () => {
  return (
    <div className="min-h-screen bg-black flex flex-col items-center justify-center p-4">
      
      <h2 className="text-3xl md:text-5xl font-bold text-white mb-16 text-center">
        The Signature Bridge
      </h2>

      {/* THE CARD CONTAINER */}
      <div className="relative w-full max-w-md bg-zinc-900 rounded-xl overflow-hidden group">
        
        {/* 1. THE MOVING BORDER ANIMATION */}
        {/* We spin a giant gradient behind the card to create the 'moving line' effect */}
        <div className="absolute inset-[-50%] bg-[conic-gradient(from_0deg,transparent_0_340deg,cyan_360deg)] animate-[spin_4s_linear_infinite]" />
        
        {/* 2. THE INNER CONTENT (Masks the middle so only border shows) */}
        <div className="absolute inset-[2px] bg-zinc-950 rounded-xl z-10" />

        {/* 3. THE ACTUAL CONTENT */}
        <div className="relative z-20 p-8 flex flex-col items-center text-center">
            
            {/* Icon or Image */}
            <div className="w-16 h-16 bg-cyan-500/20 rounded-full flex items-center justify-center mb-6 text-cyan-400">
                <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M4 19a2 2 0 1 0 4 0a2 2 0 0 0 -4 0" />
                    <path d="M16 19a2 2 0 1 0 4 0a2 2 0 0 0 -4 0" />
                    <path d="M12 3v16" />
                    <path d="M6 12h12" />
                </svg>
            </div>

            <h3 className="text-2xl font-bold text-white mb-2">Bridge Technology</h3>
            <p className="text-gray-400 mb-6">
                Connecting physical and digital worlds with our signature architecture.
            </p>

            <button className="px-6 py-2 border border-cyan-500/30 text-cyan-400 rounded-lg hover:bg-cyan-500/10 transition-colors">
                Learn More
            </button>
        </div>
      </div>

    </div>
  );
};

export default BridgeCard;