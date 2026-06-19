import React, { useEffect, useState, useRef } from 'react';
import { motion } from 'framer-motion';
import Globe from 'react-globe.gl';

export default function GlobalImpact() {
  const globeRef = useRef();
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });
  const containerRef = useRef();

  useEffect(() => {
    const handleResize = () => {
      if (containerRef.current) {
        setDimensions({
          width: containerRef.current.offsetWidth,
          height: containerRef.current.offsetHeight
        });
      }
    };

    handleResize();
    window.addEventListener('resize', handleResize);

    if (globeRef.current) {
      globeRef.current.controls().autoRotate = true;
      globeRef.current.controls().autoRotateSpeed = 0.8;
      globeRef.current.controls().enableZoom = false;
      globeRef.current.pointOfView({ lat: 25, lng: -40, altitude: 2.2 });
    }

    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const cities = [
    { name: "Rosario", lat: -32.9468, lng: -60.6393, size: 0.5, color: "#43A1D5" }, // Argentina Blue
    { name: "Barcelona", lat: 41.3851, lng: 2.1734, size: 1.0, color: "#990000" }, // Barca Red
    { name: "Paris", lat: 48.8566, lng: 2.3522, size: 0.6, color: "#001F4F" }, // PSG Blue
    { name: "Miami", lat: 25.7617, lng: -80.1918, size: 0.8, color: "#F7B5CD" }, // Inter Miami Pink
    { name: "Lusail", lat: 25.4243, lng: 51.4924, size: 1.5, color: "#E5C07B" } // World Cup Gold
  ];

  const arcs = [
    { startLat: -32.9468, startLng: -60.6393, endLat: 41.3851, endLng: 2.1734, color: ['#43A1D5', '#990000'] },
    { startLat: 41.3851, startLng: 2.1734, endLat: 48.8566, endLng: 2.3522, color: ['#990000', '#001F4F'] },
    { startLat: 48.8566, startLng: 2.3522, endLat: 25.7617, endLng: -80.1918, color: ['#001F4F', '#F7B5CD'] },
    { startLat: -32.9468, startLng: -60.6393, endLat: 25.4243, endLng: 51.4924, color: ['#43A1D5', '#E5C07B'] } 
  ];

  return (
    <section className="py-32 bg-[#020202] border-t border-white/5 relative h-[100vh] flex flex-col md:flex-row overflow-hidden">
      <div className="absolute top-24 left-8 md:left-24 z-20 pointer-events-none">
        <motion.h2 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-5xl md:text-7xl font-black uppercase tracking-tighter text-white drop-shadow-[0_0_30px_rgba(0,0,0,1)]"
        >
          Global<br/>Conquest
        </motion.h2>
      </div>

      <div ref={containerRef} className="w-full h-full absolute inset-0 z-10 cursor-grab active:cursor-grabbing">
        {dimensions.width > 0 && (
          <Globe
            ref={globeRef}
            width={dimensions.width}
            height={dimensions.height}
            backgroundColor="#020202"
            globeImageUrl="//unpkg.com/three-globe/example/img/earth-night.jpg"
            pointsData={cities}
            pointLat="lat"
            pointLng="lng"
            pointColor="color"
            pointAltitude={0.05}
            pointRadius={0.5}
            ringsData={cities}
            ringLat="lat"
            ringLng="lng"
            ringColor="color"
            ringMaxRadius={4}
            ringPropagationSpeed={2}
            ringRepeatPeriod={1500}
            labelsData={cities}
            labelLat="lat"
            labelLng="lng"
            labelText="name"
            labelSize={1.5}
            labelDotRadius={0.2}
            labelColor={() => 'rgba(255, 255, 255, 0.9)'}
            labelResolution={2}
            labelAltitude={0.1}
            arcsData={arcs}
            arcStartLat="startLat"
            arcStartLng="startLng"
            arcEndLat="endLat"
            arcEndLng="endLng"
            arcColor="color"
            arcDashLength={0.4}
            arcDashGap={0.2}
            arcDashAnimateTime={1500}
            arcStroke={0.8}
            arcAltitude={0.3}
          />
        )}
      </div>
      
      {/* Legend */}
      <div className="absolute bottom-12 left-8 md:left-24 z-20 pointer-events-none hidden md:flex gap-6">
        {cities.map((city, i) => (
           <div key={i} className="flex items-center gap-2">
             <div className="w-3 h-3 rounded-full" style={{ backgroundColor: city.color }} />
             <span className="text-white text-sm font-bold uppercase tracking-widest">{city.name}</span>
           </div>
        ))}
      </div>
    </section>
  );
}
