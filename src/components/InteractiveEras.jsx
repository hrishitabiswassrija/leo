import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const eras = [
  { 
    id: '2009', year: '2009', title: 'The Sextuple', 
    goals: '38', assists: '19', trophies: '6', 
    image: 'https://upload.wikimedia.org/wikipedia/commons/c/c1/Lionel_Messi_20180626.jpg',
    desc: 'The beginning of total dominance under Pep Guardiola. Winning every possible trophy in a single calendar year.'
  },
  { 
    id: '2012', year: '2012', title: 'The Record Breaker', 
    goals: '91', assists: '22', trophies: '1', 
    image: 'https://pbs.twimg.com/media/HFOqbYOaQAAmTzH?format=jpg&name=900x900', 
    desc: 'The greatest individual year in the history of the sport. An unbreakable record of 91 calendar goals.'
  },
  { 
    id: '2015', year: '2015', title: 'The MSN Era', 
    goals: '58', assists: '31', trophies: '5', 
    image: 'https://c4.wallpaperflare.com/wallpaper/760/835/652/5bd016632482f-wallpaper-preview.jpg',
    desc: 'Forming the deadliest attacking trio in history, orchestrating a historic second treble for Barcelona.'
  },
  { 
    id: '2022', year: '2022', title: 'Completion', 
    goals: '35', assists: '30', trophies: '4', 
    image: 'https://images.wallpapersden.com/image/download/messi-kiss-to-fifa-cup-2022_bW1qbWuUmZqaraWkpJRobWllrWdma2U.jpg',
    desc: 'Achieving the ultimate dream. Leading Argentina to World Cup glory in Qatar and completing football.'
  }
];

export default function InteractiveEras() {
  const [activeEra, setActiveEra] = useState(eras[0]);

  return (
    <section className="relative h-screen bg-[#050505] overflow-hidden flex items-center border-t border-white/10">
      <AnimatePresence mode="wait">
        <motion.div
          key={activeEra.id}
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.3 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1 }}
          className="absolute inset-0 z-0 bg-cover bg-center grayscale"
          style={{ backgroundImage: `url('${activeEra.image}')` }}
        />
      </AnimatePresence>
      <div className="absolute inset-0 z-0 bg-gradient-to-r from-[#050505] via-[#050505]/80 to-transparent" />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-8 flex flex-col md:flex-row justify-between h-full py-32 md:py-0 md:items-center">
        {/* Left Side: Navigation & Info */}
        <div className="flex flex-col justify-center h-full md:w-1/2">
          <div>
            <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tighter mb-4 text-stroke">Eras of Greatness</h2>
            <div className="flex flex-wrap gap-4 md:gap-6 mt-8">
              {eras.map((era) => (
                <button
                  key={era.id}
                  onClick={() => setActiveEra(era)}
                  className={`text-2xl md:text-4xl font-bold transition-all ${activeEra.id === era.id ? 'text-white border-b-2 border-accent-gold' : 'text-gray-600 hover:text-gray-300'}`}
                >
                  {era.year}
                </button>
              ))}
            </div>
          </div>
          
          <div className="mt-12 h-32">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeEra.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5 }}
              >
                <h3 className="text-3xl font-bold text-accent-gold mb-2 uppercase tracking-widest">{activeEra.title}</h3>
                <p className="text-xl text-gray-400 max-w-md leading-relaxed">{activeEra.desc}</p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Right Side: Massive Stats */}
        <div className="md:w-1/2 flex items-center justify-center md:justify-end mt-16 md:mt-0">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeEra.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.1 }}
              transition={{ duration: 0.5 }}
              className="grid grid-cols-2 gap-x-12 gap-y-12"
            >
              <div>
                <div className="text-6xl md:text-8xl font-black text-stroke">{activeEra.goals}</div>
                <div className="text-lg text-gray-500 uppercase tracking-widest font-bold">Goals</div>
              </div>
              <div>
                <div className="text-6xl md:text-8xl font-black text-stroke">{activeEra.assists}</div>
                <div className="text-lg text-gray-500 uppercase tracking-widest font-bold">Assists</div>
              </div>
              <div className="col-span-2">
                <div className="text-6xl md:text-8xl font-black text-white">{activeEra.trophies}</div>
                <div className="text-lg text-gray-500 uppercase tracking-widest font-bold">Trophies</div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
