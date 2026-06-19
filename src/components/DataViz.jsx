import React from 'react';
import { motion } from 'framer-motion';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer } from 'recharts';

const data = [
  { subject: 'Goals', Messi: 100, Average: 85, fullMark: 100 },
  { subject: 'Assists', Messi: 100, Average: 60, fullMark: 100 },
  { subject: 'Dribbling', Messi: 98, Average: 75, fullMark: 100 },
  { subject: 'Vision', Messi: 99, Average: 65, fullMark: 100 },
  { subject: 'Free Kicks', Messi: 95, Average: 70, fullMark: 100 },
  { subject: 'Longevity', Messi: 100, Average: 80, fullMark: 100 },
];

export default function DataViz() {
  return (
    <section className="py-32 px-8 md:px-24 bg-[#050505] border-t border-white/5 overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-16">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="lg:w-1/2 space-y-6"
        >
          <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tighter text-white">The Dual Threat</h2>
          <p className="text-2xl text-gray-400 font-light leading-relaxed">
            Unlike traditional pure strikers or traditional pure playmakers, Messi breaks all standard analytical models. He operates at the absolute maximum capacity for both finishing and creating, shattering the concept of a single position.
          </p>
          <div className="flex gap-8 mt-12">
            <div className="flex items-center gap-3">
              <div className="w-4 h-4 bg-[#E5C07B] rounded-full shadow-[0_0_10px_#E5C07B]" />
              <span className="text-gray-300 font-bold tracking-widest uppercase text-sm">Lionel Messi</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-4 h-4 bg-white/20 rounded-full" />
              <span className="text-gray-600 font-bold tracking-widest uppercase text-sm">Elite Forward Avg</span>
            </div>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1 }}
          className="lg:w-1/2 w-full h-[400px] md:h-[600px]"
        >
          <ResponsiveContainer width="100%" height="100%">
            <RadarChart cx="50%" cy="50%" outerRadius="65%" data={data}>
              <PolarGrid stroke="rgba(255,255,255,0.1)" />
              <PolarAngleAxis dataKey="subject" tick={{ fill: 'rgba(255,255,255,0.7)', fontSize: 12, fontWeight: 'bold' }} />
              <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
              <Radar name="Elite Forward Avg" dataKey="Average" stroke="rgba(255,255,255,0.2)" fill="rgba(255,255,255,0.1)" fillOpacity={0.6} />
              <Radar name="Lionel Messi" dataKey="Messi" stroke="#E5C07B" strokeWidth={3} fill="#E5C07B" fillOpacity={0.4} />
            </RadarChart>
          </ResponsiveContainer>
        </motion.div>
      </div>
    </section>
  );
}
