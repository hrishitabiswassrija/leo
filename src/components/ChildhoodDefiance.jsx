import React from 'react';
import { motion } from 'framer-motion';

export default function ChildhoodDefiance() {
  return (
    <section className="py-32 px-8 md:px-24 bg-[#020202] border-t border-white/5 relative overflow-hidden">
      {/* Ominous background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-red-900/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1 }}
          className="mb-24"
        >
          <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tighter mb-6 text-stroke opacity-50">The Defiance</h2>
          <p className="text-2xl md:text-4xl text-gray-500 font-light max-w-4xl leading-tight">
            "He is too small. He will never play professionally."
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-32">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, delay: 0.2 }}
            className="space-y-8"
          >
            <h3 className="text-4xl md:text-5xl font-black uppercase tracking-tighter text-red-800/80">The Diagnosis</h3>
            <p className="text-2xl text-gray-400 font-light leading-relaxed">
              At age 11, Lionel Messi was diagnosed with Growth Hormone Deficiency (GHD). His body simply stopped growing. To pursue his dream, he endured excruciating daily injections into his legs, a routine he had to administer to himself every single night in the dark.
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, delay: 0.4 }}
            className="space-y-8"
          >
            <h3 className="text-4xl md:text-5xl font-black uppercase tracking-tighter text-accent-gold">The Napkin</h3>
            <p className="text-2xl text-gray-400 font-light leading-relaxed">
              The treatment cost $900 a month—an impossible sum for local clubs in Argentina. Across the Atlantic, FC Barcelona saw the anomaly. Desperate to secure the 13-year-old prodigy, Barcelona's sporting director drafted Messi's first historic contract on a literal paper napkin. The rest is history.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
