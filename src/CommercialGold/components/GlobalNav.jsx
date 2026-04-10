import React, { useState, useEffect } from 'react';

const GlobalNav = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`cg-nav ${isScrolled ? 'nav-scrolled' : 'nav-transparent'} flex items-center`}>
      
      {/* Left Area (Balanced) */}
      <div className="flex-1 flex gap-10 items-center">
         <a href="#" className={`text-[11px] font-semibold uppercase tracking-widest transition-colors ${isScrolled ? 'text-cg-text/80' : 'text-white/80'} hover:text-cg-gold`}>Discovery</a>
         <div className={`w-px h-10 ${isScrolled ? 'bg-cg-border' : 'bg-white/10'}`}></div>
         <nav className="hidden md:flex gap-8">
           {["Rings", "Earrings"].map(cat => (
             <a key={cat} href="#" className={`text-[11px] font-medium uppercase tracking-wider transition-colors ${isScrolled ? 'text-cg-text/60' : 'text-white/60'} hover:text-cg-gold`}>{cat}</a>
           ))}
         </nav>
      </div>

      {/* Center Logo - Fixed Position relative to container, not overlaps */}
      <div className="flex-none px-12">
         <h1 className={`text-2xl font-serif tracking-[0.2em] uppercase italic transition-all duration-700 ${isScrolled ? 'text-cg-text scale-90' : 'text-white scale-110'}`}>
           Modern <span className={`${isScrolled ? 'text-[#C5A021]' : 'opacity-50'}`}>Gold</span>
         </h1>
      </div>

      {/* Right Area (Balanced) */}
      <div className="flex-1 flex justify-end gap-8 items-center">
         <nav className="hidden md:flex gap-8 mr-8">
           {["Necklaces", "Atelier"].map(cat => (
             <a key={cat} href="#" className={`text-[11px] font-medium uppercase tracking-wider transition-colors ${isScrolled ? 'text-cg-text/60' : 'text-white/60'} hover:text-cg-gold`}>{cat}</a>
           ))}
         </nav>
         <button className={`text-[11px] font-bold tracking-widest uppercase transition-colors ${isScrolled ? 'text-cg-text' : 'text-white'}`}>Search</button>
         <button className={`text-[11px] font-bold tracking-widest uppercase transition-colors ${isScrolled ? 'text-cg-text' : 'text-white'}`}>BAG</button>
      </div>

    </nav>
  );
};

export default GlobalNav;
