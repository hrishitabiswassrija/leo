import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import sleepingImg from '../assets/messi_sleeping.webp';

const facts = [
  {
    emoji: "🏆💤",
    text: "The morning after winning the 2022 World Cup, he posted a photo literally sleeping in bed cuddled up with the trophy like a teddy bear."
  },
  {
    emoji: "🥩",
    text: "He is absolutely obsessed with 'Milanesa Napolitana'. No matter how many private chefs he has, he insists his mother's recipe is the only one he truly loves."
  },
  {
    emoji: "🐕",
    text: "His dog, a Dogue de Bordeaux named 'Hulk', is so unbelievably massive that it makes Messi look like a small child when they play in the backyard."
  },
  {
    emoji: "📱",
    text: "He is notoriously shy about talking on the phone. Friends say if you want to reach him, you have to text him or call Antonela instead."
  },
  {
    emoji: "🍪",
    text: "When he was a kid at Newell's Old Boys, his coach promised him one alfajor (a chocolate cookie) for every goal. He scored so much the coach almost went broke."
  }
];

export default function FunFacts() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextFact = () => setCurrentIndex((prev) => (prev + 1) % facts.length);
  const prevFact = () => setCurrentIndex((prev) => (prev - 1 + facts.length) % facts.length);

  return (
    <section className="py-32 px-8 md:px-24 bg-[#050505] border-t border-white/5 relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tighter text-white">The Human Side</h2>
          <p className="text-xl text-gray-500 mt-2">Because even aliens like cookies and naps.</p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-16 items-stretch">
          
          {/* Left Column: The Image */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="w-full rounded-3xl overflow-hidden shadow-2xl relative border border-white/10 min-h-[400px] md:min-h-[600px]"
          >
            <img 
              src={sleepingImg} 
              alt="Messi sleeping with the World Cup" 
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
          </motion.div>

          {/* Right Column: The Static Card with Animated Content */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-[#0a0a0a] border border-white/10 p-10 md:p-16 rounded-3xl shadow-xl flex flex-col justify-between relative min-h-[400px] md:min-h-[600px]"
          >
            {/* Animated Content */}
            <div className="flex-1 flex flex-col justify-center relative">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentIndex}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.4, ease: "easeOut" }}
                  className="absolute inset-0 flex flex-col justify-center"
                >
                  <div className="text-6xl mb-8">{facts[currentIndex].emoji}</div>
                  <p className="text-2xl md:text-3xl text-white font-light leading-relaxed">
                    "{facts[currentIndex].text}"
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Static Controls anchored at bottom */}
            <div className="flex justify-between items-end mt-8 z-10 pt-16">
              <div className="text-gray-500 font-bold tracking-widest text-sm mb-2">
                {currentIndex + 1} / {facts.length}
              </div>
              <div className="flex gap-4">
                <button 
                  onClick={prevFact}
                  className="w-14 h-14 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-white hover:text-black transition-colors text-xl"
                >
                  ←
                </button>
                <button 
                  onClick={nextFact}
                  className="w-14 h-14 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-white hover:text-black transition-colors text-xl"
                >
                  →
                </button>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
