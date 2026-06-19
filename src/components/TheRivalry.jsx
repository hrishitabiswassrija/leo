import React from 'react';
import { motion } from 'framer-motion';

export default function TheRivalry() {
  return (
    <section className="py-48 px-8 md:px-24 bg-[#050505] border-t border-white/10 relative overflow-hidden">
      {/* Stark white split background effect */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-white/5 blur-[150px] pointer-events-none" />

      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-16 relative z-10">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1 }}
          className="md:w-1/2"
        >
          <h2 className="text-6xl md:text-[7rem] font-black uppercase tracking-tighter text-white leading-none">
            Iron<br/>Sharpens<br/><span className="text-stroke text-transparent">Iron</span>
          </h2>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1, delay: 0.2 }}
          className="md:w-1/2 space-y-8"
        >
          <div className="w-16 h-1 bg-white/20" />
          <p className="text-2xl text-gray-400 font-light leading-relaxed">
            Greatness does not exist in a vacuum. For over a decade, Lionel Messi and Cristiano Ronaldo engaged in the most relentless, historically unprecedented rivalry in the history of sports.
          </p>
          <p className="text-2xl text-gray-400 font-light leading-relaxed">
            They forced each other to repeatedly shatter the known limits of human capability. Without the relentless push of the other, the peak might never have been quite so impossibly high.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
