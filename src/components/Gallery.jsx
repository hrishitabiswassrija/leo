import React from 'react';
import { motion } from 'framer-motion';
import gallery1 from '../assets/gallery1.jpg';
import gallery2 from '../assets/gallery2.jpg';
import gallery3 from '../assets/gallery3.jpg';
import gallery4 from '../assets/gallery4.jpg';
import gallery5 from '../assets/gallery5.webp';
import gallery6 from '../assets/gallery6.jpg';

const images = [gallery1, gallery2, gallery3, gallery4, gallery5, gallery6];

export default function Gallery() {
  return (
    <section className="py-32 px-8 md:px-24 border-t border-white/10 bg-[#050505]">
      <div className="mb-24 flex justify-between items-end">
        <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tighter text-stroke">Moments</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {images.map((src, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, filter: 'blur(10px) grayscale(100%)' }}
            whileInView={{ opacity: 1, filter: 'blur(0px) grayscale(0%)' }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
            className={`overflow-hidden rounded-xl ${idx === 0 || idx === 3 ? 'md:col-span-2 aspect-video' : 'aspect-square'}`}
          >
            <img 
              src={src} 
              alt={`Messi Editorial ${idx + 1}`} 
              className="w-full h-full object-cover"
            />
          </motion.div>
        ))}
      </div>
    </section>
  );
}
