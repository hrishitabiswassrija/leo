import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const cards = [
  {
    title: "The False 9 Revolution",
    description: "Under Pep Guardiola, Messi completely redefined the center-forward role. By dropping deep into the midfield, he created numerical overloads, dragging center-backs out of position and shattering traditional defensive structures forever.",
    color: "bg-[#080808]",
    number: "01"
  },
  {
    title: "The Ultimate Playmaker",
    description: "While universally feared for his relentless goal-scoring, his vision remains his most terrifying weapon. He holds the all-time world record for assists, threading impossible passes with microscopic precision.",
    color: "bg-[#111111]",
    number: "02"
  },
  {
    title: "The Eternal Captain",
    description: "From the heartbreaking agony of early international finals to the glorious, crowning triumph in Qatar 2022, his leadership evolved from quiet brilliance into an unstoppable, emotional force of nature.",
    color: "bg-[#1a1a1a]",
    number: "03"
  }
];

const Card = ({ i, title, description, color, number, progress, range, targetScale }) => {
  const scale = useTransform(progress, range, [1, targetScale]);
  
  return (
    <div className="h-screen flex items-center justify-center sticky top-0 px-8">
      <motion.div 
        style={{ scale, top: `calc(-10vh + ${i * 30}px)` }} 
        className={`relative ${color} w-full max-w-5xl rounded-[2rem] p-12 md:p-24 border border-white/5 shadow-[0_-20px_50px_rgba(0,0,0,0.8)] origin-top flex flex-col justify-center overflow-hidden`}
      >
        <div className="text-[25vw] md:text-[20rem] font-black text-white/[0.03] leading-none absolute -top-10 -right-10 select-none pointer-events-none">{number}</div>
        <div className="relative z-10 w-full md:w-3/4">
          <h3 className="text-4xl md:text-6xl font-bold mb-8 text-white uppercase tracking-tighter">{title}</h3>
          <p className="text-xl md:text-3xl font-light text-gray-400 leading-relaxed">{description}</p>
        </div>
      </motion.div>
    </div>
  )
}

export default function LegacyCards() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  return (
    <section ref={containerRef} className="relative bg-[#050505] border-t border-white/10">
      <div className="pt-24 px-8 md:px-24 pb-12 mb-12 relative z-20">
         <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tighter text-stroke">The Legacy</h2> <br /><br />
      </div>
      
      <div className="relative -mt-24">
        {cards.map((card, i) => {
          const targetScale = 1 - ( (cards.length - i) * 0.05 );
          return (
            <Card key={i} i={i} {...card} progress={scrollYProgress} range={[i * 0.33, 1]} targetScale={targetScale} />
          )
        })}
      </div>
    </section>
  );
}
