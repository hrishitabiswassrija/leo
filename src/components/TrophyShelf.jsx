import React from 'react';
import { motion } from 'framer-motion';

export default function TrophyShelf() {
  const trophies = [
    { title: "FIFA World Cup", count: "1x", year: "2022" },
    { title: "Ballon d'Or", count: "8x", year: "Record" },
    { title: "Champions League", count: "4x", year: "FCB" },
    { title: "Copa América", count: "2x", year: "2021, 2024" },
    { title: "Golden Boot", count: "6x", year: "Record" },
    { title: "European Treble", count: "2x", year: "2009, 2015" }
  ];

  return (
    <section className="py-32 px-8 md:px-24 bg-[#020202] border-t border-white/5 relative overflow-hidden">
      <div className="max-w-6xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tighter text-white">The Hardware</h2>
        </motion.div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 justify-items-center">
          {trophies.map((trophy, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -20, scale: 1.05, boxShadow: "0 25px 50px -12px rgba(229,192,123,0.15)", borderColor: "rgba(229,192,123,0.4)" }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="w-full max-w-[320px] aspect-[3/4] bg-[#080808] border border-white/5 rounded-2xl flex flex-col items-center justify-center p-8 cursor-pointer relative group transition-colors"
            >
              <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#E5C07B]/5 opacity-0 group-hover:opacity-100 transition-opacity rounded-2xl" />
              <div className="text-6xl md:text-7xl mb-6 font-black text-transparent bg-clip-text bg-gradient-to-b from-[#FFFFFF] via-[#E5C07B] to-[#997328] drop-shadow-lg group-hover:scale-110 transition-transform duration-500">
                {trophy.count}
              </div>
              <h3 className="text-xl font-bold text-white uppercase tracking-widest text-center mb-2 z-10">{trophy.title}</h3>
              <p className="text-sm text-gray-500 font-bold uppercase tracking-widest z-10">{trophy.year}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
