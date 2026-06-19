import React from 'react';

export default function Footer() {
  return (
    <footer className="bg-[#050505] py-24 border-t border-white/10 px-8 md:px-24">
      <div className="flex flex-col items-center justify-center text-center">
        <h2 className="text-[15vw] leading-none font-black text-stroke opacity-80">MESSI</h2>
        
        <div className="mt-12 flex space-x-12 uppercase tracking-widest text-sm font-bold">
          <a href="https://en.wikipedia.org/wiki/Lionel_Messi" target="_blank" rel="noreferrer" className="hover:text-accent-gold transition-colors">Biography</a>
          <a href="https://messi.com" target="_blank" rel="noreferrer" className="hover:text-accent-gold transition-colors">Official</a>
          <a href="https://www.instagram.com/leomessi/" target="_blank" rel="noreferrer" className="hover:text-accent-gold transition-colors">Instagram</a>
        </div>

        <div className="mt-20 text-xs text-gray-600 font-medium uppercase tracking-[0.2em]">
          Designed & Developed by <a href="https://rohanpranto.netlify.app/" target="_blank" rel="noreferrer" className="text-gray-400 hover:text-[#E5C07B] transition-colors">Rohan Pranto</a>
        </div>
      </div>
    </footer>
  );
}
