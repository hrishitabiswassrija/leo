import React from 'react';
import { motion } from 'framer-motion';

export default function FamilyAnchor() {
  const familyFacts = [
    {
      title: "Antonela",
      desc: "His childhood sweetheart. They met when he was just five years old in Rosario. She has been his absolute anchor through the lowest, most heartbreaking defeats and the highest global triumphs."
    },
    {
      title: "Grandmother Celia",
      desc: "She was the very first to recognize his supernatural talent, demanding local coaches play him against older boys. Every time Messi points to the sky after scoring, he is thanking her."
    },
    {
      title: "Thiago (2012)",
      desc: "The oldest. Deeply observant and passionate about football, he now plays in the Inter Miami academy, quietly studying his father's every miraculous move on the pitch."
    },
    {
      title: "Mateo (2015)",
      desc: "The infamous troll of the family. Mateo is globally beloved by fans for mischievously celebrating Real Madrid goals just to annoy his father and older brother."
    },
    {
      title: "Ciro (2018)",
      desc: "The youngest of the trio, completing the family just as Messi entered the latter, most emotionally heavy stages of his international career."
    },
    {
      title: "Hulk (The Dog)",
      desc: "Gifted by Antonela in 2016, the massive Dogue de Bordeaux became a beloved internet sensation, frequently seen playfully towering over the kids in their backyard."
    }
  ];

  return (
    <section className="py-32 px-8 md:px-24 bg-[#050505] border-t border-white/10">
      <div className="max-w-7xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1 }}
          className="mb-24 text-center"
        >
          <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tighter mb-6 text-white">The Anchor</h2>
          <p className="text-xl md:text-2xl text-gray-400 font-light max-w-3xl mx-auto leading-relaxed">
            Behind the alien statistics and the crushing weight of a nation lies a deeply grounded family man.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12">
          {familyFacts.map((fact, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              className="p-8 md:p-10 border border-white/5 bg-[#0a0a0a] rounded-[2rem] hover:border-white/20 transition-colors shadow-2xl"
            >
              <h3 className="text-3xl font-black uppercase tracking-tighter text-argentina-blue mb-4">{fact.title}</h3>
              <p className="text-xl text-gray-400 font-light leading-relaxed">{fact.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
