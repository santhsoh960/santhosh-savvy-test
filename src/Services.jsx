import React from 'react';
import { motion } from 'framer-motion';
import { Code, Database, Globe, Smartphone, Cpu, Shield } from 'lucide-react';

const services = [
  { icon: <Globe size={32} />, title: "Web Development", desc: "Building scalable, high-performance web applications." },
  { icon: <Smartphone size={32} />, title: "Mobile Apps", desc: "Native and cross-platform mobile solutions." },
  { icon: <Cpu size={32} />, title: "AI Integration", desc: "Smart algorithms integrated into your workflow." },
  { icon: <Database size={32} />, title: "Cloud Infra", desc: "Robust and secure cloud architecture." },
  { icon: <Code size={32} />, title: "Custom Software", desc: "Tailored solutions for unique business needs." },
  { icon: <Shield size={32} />, title: "Cyber Security", desc: "Protecting your digital assets 24/7." },
];

const Services = () => {
  return (
    <div className="min-h-screen bg-neutral-950 py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.h2 
          className="text-4xl md:text-5xl font-bold text-center text-white mb-16"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          Our Services
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              className="bg-neutral-900/50 border border-neutral-800 p-8 rounded-2xl hover:bg-neutral-800/50 transition-colors relative overflow-hidden group"
              
              // BLOOM ANIMATION: Scales up and fades in when scrolled into view
              initial={{ opacity: 0, scale: 0.8, y: 50 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }} // Staggered delay
            >
              
              {/* Floating UI Element (Background Blur) */}
              <div className="absolute -right-4 -top-4 w-24 h-24 bg-blue-500/10 rounded-full blur-xl group-hover:bg-blue-500/20 transition-all" />

              <div className="text-blue-500 mb-4 group-hover:scale-110 transition-transform duration-300">
                {service.icon}
              </div>
              <h3 className="text-xl font-bold text-white mb-2">{service.title}</h3>
              <p className="text-gray-400">{service.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Services;