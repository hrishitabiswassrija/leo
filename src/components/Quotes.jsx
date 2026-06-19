import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const quotes = [
  { text: "Don't write about him, don't try to describe him. Just watch him.", author: "Pep Guardiola" },
  { text: "He is like a PlayStation. He can take advantage of every mistake we make.", author: "Arsène Wenger" },
  { text: "I have seen the player who will inherit my place in Argentine football and his name is Messi.", author: "Diego Maradona" },
  { text: "He sees plays that no one else can see. He has eyes in the back of his head.", author: "Xavi Hernández" },
];

export default function Quotes() {
  const targetRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: targetRef,
  });

  // Translate from 0 to -75% since there are 4 items. Each takes 100vw, so total width is 400vw.
  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-75%"]);

  return (
    <section ref={targetRef} className="relative h-[300vh] bg-[#050505] border-t border-white/10">
      <div className="sticky top-0 h-screen flex flex-col justify-center overflow-hidden">
        
        <div className="absolute top-24 left-8 md:left-24">
           <h2 className="text-xl md:text-2xl font-bold uppercase tracking-widest text-gray-600">The Testimonials</h2>
        </div>

        <motion.div style={{ x }} className="flex w-[400vw]">
          {quotes.map((q, i) => (
            <div key={i} className="w-screen flex flex-col justify-center items-center px-8 md:px-32 text-center shrink-0">
              <h2 className="text-4xl md:text-7xl font-bold leading-tight mb-12 max-w-5xl">"{q.text}"</h2>
              <p className="text-xl md:text-3xl text-argentina-blue tracking-widest uppercase font-black">— {q.author}</p>
            </div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
