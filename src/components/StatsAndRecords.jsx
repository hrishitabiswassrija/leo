import React from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';

export default function StatsAndRecords() {
  const records = [
    { title: "BALLON D'OR", value: "08", subtitle: "Absolute Record Holder" },
    { title: "TEAM TROPHIES", value: "47", subtitle: "Most in Football History" },
    { title: "GOLDEN BOOTS", value: "06", subtitle: "European Record" },
    { title: "CAREER GOALS", value: "838+", subtitle: "Club & Country" },
    { title: "CAREER ASSISTS", value: "414+", subtitle: "All-Time Record" },
    { title: "CALENDAR GOALS", value: "91", subtitle: "Guinness Record (2012)" },
  ];

  return (
    <section className="py-32 px-8 md:px-24 border-t border-white/10">
      <div className="mb-32">
        <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tighter mb-6 text-stroke">The Zenith</h2>
        <p className="text-2xl md:text-4xl text-gray-400 max-w-3xl font-light leading-tight">
          Records that transcend sport. Achievements that redefine the limits of human capability.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-24 gap-y-32">
        {records.map((rec, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, y: 100 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="group relative"
            onClick={() => {
              confetti({
                particleCount: 150,
                spread: 100,
                origin: { y: 0.6 },
                colors: ['#FFD700', '#C5A059', '#FFFFFF', '#43A1D5']
              });
            }}
          >
            <div className="text-[15vw] md:text-[10vw] leading-none font-black text-white/5 absolute -top-[50%] -left-10 z-0 select-none">
              {rec.value}
            </div>
            <div className="relative z-10 border-b border-white/20 pb-8">
              <div className="text-7xl md:text-9xl font-light mb-6 tracking-tighter">{rec.value}</div>
              <h3 className="text-3xl font-bold uppercase tracking-widest text-accent-gold">{rec.title}</h3>
              <p className="text-gray-500 uppercase tracking-widest text-sm mt-4">{rec.subtitle}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
