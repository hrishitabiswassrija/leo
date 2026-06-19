import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const commentary = [
  "Lionel Messi", "has conquered", "his final peak.", 
  "Lionel Messi", "has shaken hands", "with paradise.", 
  "The little boy", "from Rosario,", "Santa Fe,", "has just pitched up", "in heaven.", 
  "He climbs", "into a galaxy", "of his own.", 
  "He has his", "crowning moment."
];

const Word = ({ children, progress, range }) => {
  const opacity = useTransform(progress, range, [0.1, 1]);
  return (
    <motion.span style={{ opacity }} className="mr-[1.5vw] mb-[1vw]">
      {children}
    </motion.span>
  );
};

export default function GoatSection() {
  const container = useRef(null);
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ['start start', 'end end']
  });

  // Calculate the scale for the background image
  const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.2]);
  
  // Calculate the opacity and scale for the massive GOAT text at the very end
  const goatOpacity = useTransform(scrollYProgress, [0.85, 1], [0, 1]);
  const goatScale = useTransform(scrollYProgress, [0.85, 1], [0.8, 1]);

  return (
    <section ref={container} className="relative h-[400vh] bg-[#050505]">
      <div className="sticky top-0 h-screen flex flex-col items-center justify-center overflow-hidden">
        
        {/* Background Image */}
        <motion.div 
          className="absolute inset-0 z-0 bg-cover bg-top opacity-30 grayscale"
          style={{ 
            backgroundImage: "url('https://upload.wikimedia.org/wikipedia/commons/c/c8/Lionel_Messi_WC2022.jpg')",
            scale: bgScale
          }}
        />
        <div className="absolute inset-0 z-0 bg-gradient-to-t from-[#050505] via-[#050505]/60 to-[#050505]" />

        {/* Commentary Text Reveal */}
        <div className="relative z-10 w-full max-w-[95vw] lg:max-w-[80vw] mx-auto px-2 flex flex-wrap justify-center items-center text-center text-[8vw] md:text-[7vw] lg:text-[6vw] xl:text-[5vw] font-black uppercase tracking-tighter text-white leading-none max-h-[95vh]">
          {commentary.map((word, i) => {
            // Distribute the opacity reveals over the first 80% of the scroll
            const start = (i / commentary.length) * 0.8;
            const end = start + (0.8 / commentary.length);
            return (
              <Word key={i} progress={scrollYProgress} range={[start, end]}>
                {word}
              </Word>
            );
          })}
        </div>

        {/* The Final GOAT Reveal */}
        <motion.div 
          className="absolute inset-0 flex items-center justify-center pointer-events-none z-20"
          style={{ 
            opacity: goatOpacity,
            scale: goatScale
          }}
        >
          <h2 className="text-[25vw] font-black text-transparent bg-clip-text bg-gradient-to-b from-[#FFFFFF] via-[#E5C07B] to-[#997328] drop-shadow-2xl tracking-tighter">
            G.O.A.T
          </h2>
        </motion.div>

        {/* Small Attribution */}
        <motion.div 
          className="absolute bottom-12 z-20 text-argentina-blue font-bold tracking-widest uppercase text-sm"
          style={{ opacity: useTransform(scrollYProgress, [0.85, 0.95], [0, 1]) }}
        >
          — Peter Drury, World Cup Final 2022
        </motion.div>
      </div>
    </section>
  );
}
