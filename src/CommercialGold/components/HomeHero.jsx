import React from 'react';
import { motion } from 'framer-motion';

const HomeHero = () => {
  const heroImg = "/assets/giellygold/gielly_gold_model_necklace_fullshot_1775815597629.png";

  return (
    <section className="relative h-screen w-full overflow-hidden bg-cg-text">
      
      {/* Full-Bleed Background Aspect */}
      <motion.div 
        initial={{ scale: 1.1, opacity: 0 }}
        animate={{ scale: 1, opacity: 0.8 }}
        transition={{ duration: 2.5, ease: "easeOut" }}
        className="absolute inset-0"
      >
        <img src={heroImg} alt="Modern Gold Atelier" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-cg-text via-cg-text/20 to-transparent"></div>
      </motion.div>

      {/* Centered Floating Content */}
      <div className="relative z-10 h-full flex flex-col justify-end pb-32 px-12 md:px-24">
         <motion.div
           initial={{ opacity: 0, y: 50 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ delay: 0.5, duration: 1.5, ease: [0.19, 1, 0.22, 1] }}
           className="max-w-4xl"
         >
            <span className="at-ui-label text-gold/60 mb-8 block">Legacy Exhibition 2026</span>
            <h1 className="at-title-hero text-white mb-12">
               The <span className="italic font-light opacity-40">Atelier</span> <br/>
               <span className="text-gold">Heritage</span>
            </h1>
            <div className="flex flex-col md:flex-row gap-12 items-start md:items-center">
               <p className="at-body text-white italic text-xl max-w-sm drop-shadow-md">
                  Hand-woven filigree from the heart of the Grand Bazaar, curated for the modern archive.
               </p>
               <div className="flex gap-6">
                  <button className="cg-btn bg-gold border-gold text-white hover:bg-white hover:text-cg-text">Shop Collection</button>
                  <button className="cg-btn border-white/20 text-white hover:border-white">Bespoke Inquiry</button>
               </div>
            </div>
         </motion.div>
      </div>

      {/* Bottom Visual Anchor */}
      <div className="absolute bottom-0 left-0 w-full h-px bg-white/10"></div>
      
    </section>
  );
};

export default HomeHero;
