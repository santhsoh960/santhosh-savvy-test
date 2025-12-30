import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

const LinkedGlobal = () => {
  return (
    <div className="min-h-screen bg-white text-black flex flex-col items-center justify-center p-8">
      
      {/* Back Button */}
      <Link to="/" className="absolute top-8 left-8 flex items-center gap-2 font-bold hover:text-blue-600 transition-colors">
        <ArrowLeft size={20} /> Back to Home
      </Link>

      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
        className="max-w-4xl text-center"
      >
        <h1 className="text-6xl md:text-8xl font-bold tracking-tighter mb-6 text-blue-900">
          LINKED<span className="text-blue-500">GLOBAL</span>
        </h1>
        
        <p className="text-xl md:text-2xl text-gray-600 mb-12 max-w-2xl mx-auto">
          Connecting talent, technology, and tomorrow. The global network for the digital age.
        </p>

        {/* Animated Globe/Circle */}
        <div className="relative w-64 h-64 mx-auto mb-12">
            <motion.div 
                className="absolute inset-0 border-[1px] border-gray-300 rounded-full"
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            />
            <motion.div 
                className="absolute inset-4 border-[1px] border-blue-200 rounded-full"
                animate={{ rotate: -360 }}
                transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
            />
            <div className="absolute inset-0 flex items-center justify-center font-bold text-blue-900">
                LG
            </div>
        </div>

      </motion.div>
    </div>
  );
};

export default LinkedGlobal;