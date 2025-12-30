import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin } from 'lucide-react';

const ContactFooter = () => {
  return (
    <div className="relative min-h-[500px] bg-neutral-950 flex flex-col items-center justify-center overflow-hidden">
      
      {/* 1. ROTATING WHEELS BACKGROUND */}
      <div className="absolute inset-0 flex items-center justify-center opacity-10 pointer-events-none">
        
        {/* Clockwise Wheel (Outer) */}
        <motion.div 
          className="w-[600px] h-[600px] border-[2px] border-dashed border-white rounded-full absolute"
          animate={{ rotate: 360 }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        />
        
        {/* Anti-Clockwise Wheel (Inner) */}
        <motion.div 
          className="w-[400px] h-[400px] border-[4px] border-dotted border-blue-500 rounded-full absolute"
          animate={{ rotate: -360 }}
          transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
        />

        {/* Center Glow */}
        <div className="w-[200px] h-[200px] bg-blue-500/20 blur-3xl rounded-full absolute" />
      </div>

      {/* 2. CONTACT CONTENT */}
      <div className="relative z-10 text-center space-y-8 p-4">
        <motion.h2 
          className="text-5xl font-bold text-white"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          Let's Build Together
        </motion.h2>

        <div className="flex flex-col md:flex-row gap-8 text-gray-400">
          <div className="flex items-center gap-2 hover:text-white transition-colors cursor-pointer">
            <Mail size={20} />
            <span>hello@savvy.com</span>
          </div>
          <div className="flex items-center gap-2 hover:text-white transition-colors cursor-pointer">
            <Phone size={20} />
            <span>+91 98765 43210</span>
          </div>
          <div className="flex items-center gap-2 hover:text-white transition-colors cursor-pointer">
            <MapPin size={20} />
            <span>Kharagpur, India</span>
          </div>
        </div>

        <motion.button 
          className="px-10 py-4 bg-white text-black font-bold rounded-full hover:scale-105 transition-transform"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
        >
          Start a Project
        </motion.button>
      </div>

      {/* Copyright */}
      <div className="absolute bottom-4 text-gray-600 text-sm">
        © 2025 Savvy Software. All rights reserved.
      </div>
    </div>
  );
};

export default ContactFooter;