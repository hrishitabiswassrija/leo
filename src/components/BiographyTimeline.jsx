import React from 'react';
import { motion } from 'framer-motion';
import { timelineData } from '../data/timeline';

export default function BiographyTimeline() {
  return (
    <section className="py-32 px-8 md:px-24 border-t border-white/10 bg-[#050505]">
      <div className="mb-24">
        <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tighter mb-6">The Journey</h2>
        <p className="text-xl md:text-2xl text-gray-400 max-w-2xl font-light">
          A chronical of destiny. From the streets of Rosario to global immortality.
        </p>
      </div>

      <div className="space-y-16 max-w-5xl">
        {timelineData.map((item, index) => (
          <motion.div 
            key={index}
            initial={{ opacity: 0.3, scale: 0.9, color: '#4b5563' }}
            whileInView={{ opacity: 1, scale: 1.1, color: '#E5C07B' }}
            viewport={{ margin: "-45% 0px -45% 0px" }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="flex flex-col md:flex-row md:items-center border-b border-white/5 pb-8 group origin-left"
          >
            <div className="md:w-1/3 mb-4 md:mb-0">
              <span className="text-6xl md:text-8xl font-black transition-all duration-500">
                {item.year}
              </span>
            </div>
            <div className="md:w-2/3 md:pl-12">
              <h3 className="text-3xl font-bold mb-4 uppercase tracking-wide">{item.title}</h3>
              <p className="text-xl font-light leading-relaxed opacity-80">{item.desc}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
