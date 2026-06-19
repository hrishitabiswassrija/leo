import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

import imgDiagnosis from '../assets/messichild.jpeg';
import imgStare from '../assets/2014fifa.jpg';
import imgBreakingPoint from '../assets/messi_3_loss.webp';
import imgTears from '../assets/messi_cry.jpg';
import imgCurseBroken from '../assets/2022messi.webp';
import imgSave from '../assets/martinez.jpg';
import imgZenith from '../assets/messikiss.jpg';

const journeyData = [
  {
    id: 1,
    year: "1998",
    title: "The Diagnosis",
    description: "\"Every night I had to stick a needle into my legs, night after night after night, every day of the week, and this over a period of three years,\" said Leo Messi when asked about his treatment for Growth Hormone Deficiency (GHD).",
    img: imgDiagnosis
  },
  {
    id: 2,
    year: "2014",
    title: "The Empty Stare",
    description: "The Maracanã. So close, yet agonizingly far. Staring blankly at the World Cup trophy after a devastating extra-time loss to Germany. The weight of a nation squarely on his shoulders.",
    img: imgStare
  },
  {
    id: 3,
    year: "2016",
    title: "The Breaking Point",
    description: "Three consecutive finals lost. The unbearable pressure and harsh criticism from his own countrymen broke him. In tears, he announced his retirement from international football. The world stopped.",
    img: imgBreakingPoint
  },
  {
    id: 4,
    year: "2021",
    title: "Tears in Catalonia",
    description: "A financial crisis forced him out of his boyhood club. Standing at the podium of the FC Barcelona press room, he broke down in tears before even uttering a single word. An era abruptly ended.",
    img: imgTears
  },
  {
    id: 5,
    year: "2021",
    title: "The Curse is Broken",
    description: "At the Maracanã, where his heart was broken 7 years prior. The final whistle blows against Brazil. He falls to his knees, burying his face in his hands. The Copa América is finally his.",
    img: imgCurseBroken
  },
  {
    id: 6,
    year: "2022",
    title: "The Save of the Century",
    description: "123rd minute. 3-3. Kolo Muani is through on goal. Time freezes. Emiliano Martínez extends his left leg and makes the most miraculous save in football history. The dream stays alive.",
    img: imgSave
  },
  {
    id: 7,
    year: "2022",
    title: "The Zenith",
    description: "Walking past the golden trophy before the official lift, he pauses, leans in, and gently kisses it. The ultimate validation of a lifetime of unparalleled genius, resilience, and suffering.",
    img: imgZenith
  }
];

export default function EmotionalJourney() {
  const scrollRef = useRef(null);

  const scrollLeft = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: -window.innerWidth * 0.8, behavior: 'smooth' });
    }
  };

  const scrollRight = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: window.innerWidth * 0.8, behavior: 'smooth' });
    }
  };

  return (
    <section className="py-32 bg-[#020202] border-t border-white/5 relative overflow-hidden">
      
      <div className="px-8 md:px-24 mb-16 max-w-7xl mx-auto flex flex-col md:flex-row md:items-end justify-between gap-8">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tighter text-white">The Blood, Sweat,<br/>& Tears</h2>
          <p className="text-xl text-gray-500 mt-4 max-w-2xl font-light leading-relaxed">
            Behind the alien statistics lies a profoundly human story of heartbreak, immense pressure, and ultimate redemption.
          </p>
        </motion.div>

        {/* Custom Navigation Arrows */}
        <div className="flex gap-4">
          <button 
            onClick={scrollLeft}
            className="w-14 h-14 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-white hover:text-black transition-colors text-xl"
          >
            ←
          </button>
          <button 
            onClick={scrollRight}
            className="w-14 h-14 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-white hover:text-black transition-colors text-xl"
          >
            →
          </button>
        </div>
      </div>

      {/* Horizontal Carousel Container */}
      <div 
        ref={scrollRef}
        className="flex overflow-x-auto gap-6 px-8 md:px-24 snap-x snap-mandatory pb-12 hide-scrollbar"
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
      >
        {journeyData.map((card) => (
          <motion.div 
            key={card.id}
            className="relative flex-none w-[85vw] md:w-[60vw] lg:w-[45vw] h-[60vh] md:h-[70vh] rounded-3xl overflow-hidden snap-center group border border-white/10"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
          >
            {/* Background Image */}
            <img 
              src={card.img} 
              alt={card.title} 
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 opacity-60"
            />
            
            {/* Dark Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />

            {/* Content */}
            <div className="absolute inset-0 p-8 md:p-12 flex flex-col justify-end">
              <span className="text-accent-gold font-bold tracking-widest text-lg mb-2 block drop-shadow-md">
                {card.year}
              </span>
              <h3 className="text-3xl md:text-5xl font-black text-white uppercase tracking-tighter mb-4 drop-shadow-lg">
                {card.title}
              </h3>
              <p className="text-lg md:text-xl text-gray-300 font-light leading-relaxed max-w-xl">
                {card.description}
              </p>
            </div>
          </motion.div>
        ))}
      </div>

      <style jsx>{`
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
      `}</style>

    </section>
  );
}
