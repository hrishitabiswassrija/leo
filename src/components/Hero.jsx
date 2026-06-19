import React from 'react';
import { motion } from 'framer-motion';
import heroBg from '../assets/hero.jpg';

export default function Hero() {
  return (
    <section className="relative h-[120vh] flex flex-col justify-center overflow-hidden">
      {/* Editorial Image, very moody */}
      <motion.div 
        initial={{ scale: 1.1, opacity: 0 }}
        animate={{ scale: 1, opacity: 0.4 }}
        transition={{ duration: 2, ease: "easeOut" }}
        className="absolute inset-0 z-0 bg-cover bg-center"
        style={{ 
          backgroundImage: `url(${heroBg})`
        }}
      />
      <div className="absolute inset-0 z-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent" />
      
      <div className="relative z-10 px-8 md:px-24">
        <div className="overflow-hidden">
          <motion.h1 
            initial={{ y: 200 }}
            animate={{ y: 0 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="text-[13vw] leading-[1] font-black tracking-tighter"
          >
            LIONEL
          </motion.h1>
        </div>
        <div className="overflow-hidden">
          <motion.h1 
            initial={{ y: 200 }}
            animate={{ y: 0 }}
            transition={{ duration: 1.2, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="text-[13vw] leading-[0.8] font-black tracking-tighter text-stroke"
            style={{marginBottom:10}}
          >
            MESSI
          </motion.h1>
        </div>
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 2, delay: 1 }}
          className="mt-16 flex flex-col md:flex-row justify-between items-start md:items-end border-t border-white/20 pt-8 max-w-5xl"
        >
          <p className="text-xl md:text-2xl font-light max-w-lg text-gray-400 mb-8 md:mb-0">
            A visual retrospective of the absolute greatest to ever touch a football. Eight Ballon d'Ors. Six Golden Boots. One FIFA. Two Treble. Infinite magic.
          </p>
          <span className="text-sm uppercase tracking-widest text-gray-600">Scroll to discover</span>
        </motion.div>
      </div>
    </section>
  );
}
