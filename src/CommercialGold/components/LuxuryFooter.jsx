import React from 'react';

const LuxuryFooter = () => {
  return (
    <footer className="bg-charcoal text-white/80 py-32 px-12 border-t border-white/5">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-20">
        
        {/* Brand Focus */}
        <div className="md:col-span-1">
           <h3 className="text-3xl font-serif italic text-white mb-8">Modern Gold</h3>
           <p className="text-xs font-light leading-relaxed text-white/40">
              The flagship of Turkish jewelry couture. Crafting legacy through the lens of modern editorial design.
           </p>
        </div>

        {/* Links Column 1 */}
        <div>
           <h4 className="text-[10px] uppercase tracking-widest text-white/30 mb-8">Collections</h4>
           <ul className="text-xs space-y-4 font-light">
              <li className="hover:text-gold cursor-pointer transition-colors">The Masterpiece</li>
              <li className="hover:text-gold cursor-pointer transition-colors">Silk & Stone</li>
              <li className="hover:text-gold cursor-pointer transition-colors">Bridal Editorial</li>
              <li className="hover:text-gold cursor-pointer transition-colors">Limited Accessories</li>
           </ul>
        </div>

        {/* Links Column 2 */}
        <div>
           <h4 className="text-[10px] uppercase tracking-widest text-white/30 mb-8">Experience</h4>
           <ul className="text-xs space-y-4 font-light">
              <li className="hover:text-gold cursor-pointer transition-colors">Private Viewing</li>
              <li className="hover:text-gold cursor-pointer transition-colors">Bespoke Design</li>
              <li className="hover:text-gold cursor-pointer transition-colors">Artisan Tours</li>
              <li className="hover:text-gold cursor-pointer transition-colors">The Gold Circle</li>
           </ul>
        </div>

        {/* Boutique Location */}
        <div>
           <h4 className="text-[10px] uppercase tracking-widest text-white/30 mb-8">Flagship Boutique</h4>
           <p className="text-xs font-light leading-relaxed mb-6">
              Grand Bazaar, Bedesten<br/> Istanbul, Turkey 34122
           </p>
           <p className="text-xs font-light leading-relaxed">
              Mon - Sat: 10am to 7pm<br/>
              Sunday by Appointment
           </p>
        </div>

      </div>

      {/* Legal Bar */}
      <div className="max-w-7xl mx-auto mt-32 pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8">
         <div className="flex gap-12 text-[8px] uppercase tracking-widest text-white/20">
            <span>Privacy Policy</span>
            <span>Terms of Service</span>
            <span>Shipping</span>
         </div>
         <span className="text-[8px] uppercase tracking-widest text-white/20">
            © 2026 Modern Gold London. Website by Antigravity Studio.
         </span>
      </div>
    </footer>
  );
};

export default LuxuryFooter;
