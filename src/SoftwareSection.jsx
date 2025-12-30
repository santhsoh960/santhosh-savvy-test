import React from 'react';
import { motion } from 'framer-motion';

const SoftwareSection = () => {
  return (
    <div className="min-h-screen bg-black flex flex-col items-center justify-center py-20 px-4">
      
      <motion.div 
        className="text-center mb-16"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <h2 className="text-4xl md:text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500 mb-4">
          Savvy Software
        </h2>
        <p className="text-gray-400 text-xl">Interact with the future of code.</p>
      </motion.div>

      {/* INTERACTIVE CONTAINER */}
      <motion.div 
        className="relative w-full max-w-4xl bg-gradient-to-br from-neutral-900 to-black border border-neutral-800 rounded-2xl p-8 md:p-12 overflow-hidden group"
        
        // HOVER ANIMATION: The whole card scales up slightly and glows
        whileHover={{ scale: 1.02, borderColor: "rgba(59, 130, 246, 0.5)" }}
        transition={{ duration: 0.4 }}
      >
        
        {/* Background Grid that moves on hover */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] opacity-20 group-hover:opacity-40 transition-opacity" />

        <div className="relative z-10 flex flex-col md:flex-row items-center gap-12">
          
          {/* Left Side: Text */}
          <div className="flex-1 space-y-6">
            <h3 className="text-3xl font-bold text-white group-hover:text-blue-400 transition-colors">
              Intelligent Dashboard
            </h3>
            <p className="text-gray-400">
              Hover over the interface to see deep analytics. Our software adapts to your workflow in real-time.
            </p>
            
            {/* Button that fills up on hover */}
            <motion.button
              className="px-8 py-3 border border-blue-500 text-blue-500 rounded-lg relative overflow-hidden"
              whileHover="hover"
              initial="initial"
            >
              <motion.div 
                className="absolute inset-0 bg-blue-500"
                variants={{
                  initial: { scaleX: 0, originX: 0 },
                  hover: { scaleX: 1 }
                }}
                transition={{ type: "tween", ease: "easeInOut" }}
              />
              <span className="relative z-10 font-semibold group-hover/btn:text-white">Launch Demo</span>
            </motion.button>
          </div>

          {/* Right Side: The "Software" Interface */}
          <motion.div 
            className="flex-1 bg-neutral-800 rounded-lg p-4 shadow-2xl border border-neutral-700 w-full"
            
            // 3D TILT EFFECT on Hover
            whileHover={{ rotateY: -10, rotateX: 10, scale: 1.05 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            {/* Fake UI Elements */}
            <div className="flex gap-2 mb-4">
              <div className="w-3 h-3 rounded-full bg-red-500" />
              <div className="w-3 h-3 rounded-full bg-yellow-500" />
              <div className="w-3 h-3 rounded-full bg-green-500" />
            </div>
            <div className="space-y-3">
              <div className="h-24 bg-neutral-700/50 rounded-md w-full animate-pulse" />
              <div className="h-8 bg-blue-500/20 rounded-md w-3/4" />
              <div className="h-8 bg-purple-500/20 rounded-md w-1/2" />
            </div>
          </motion.div>

        </div>
      </motion.div>

    </div>
  );
};

export default SoftwareSection;