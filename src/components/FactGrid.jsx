import React from 'react';
import { motion } from 'framer-motion';
import { facts } from '../data/facts';

export default function FactGrid() {
  return (
    <section className="py-32 px-8 md:px-24 border-t border-white/10 bg-[#050505]">
      <div className="mb-24">
        <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tighter mb-6 text-stroke">The Details</h2>
      </div>

      <div className="columns-1 md:columns-2 lg:columns-3 gap-12 space-y-12">
        {facts.map((fact, index) => (
          <motion.div 
            key={fact.id}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={{ scale: 1.05, backgroundColor: "rgba(255,255,255,0.05)" }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="break-inside-avoid p-6 rounded-2xl cursor-pointer"
          >
            <div className="text-4xl mb-6 opacity-50">{fact.icon}</div>
            <h3 className="text-2xl font-bold text-white mb-4 uppercase tracking-widest">{fact.title}</h3>
            <p className="text-lg text-gray-400 font-light leading-relaxed">{fact.content}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
