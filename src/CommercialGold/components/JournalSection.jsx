import React from 'react';
import { motion } from 'framer-motion';

const JournalSection = () => {
  const journalImg = "/assets/giellygold/gielly_gold_necklace_artisan_close_1775815480398.png";

  return (
    <section className="py-40 bg-cg-bg overflow-hidden">
      <div className="cg-container">
        <div className="flex flex-col md:flex-row gap-24 items-center">
           
           <motion.div 
             initial={{ opacity: 0, x: -50 }}
             whileInView={{ opacity: 1, x: 0 }}
             viewport={{ once: true }}
             transition={{ duration: 1.5 }}
             className="md:w-1/2"
           >
              <div className="aspect-[16/10] overflow-hidden grayscale brightness-90 hover:grayscale-0 transition-all duration-[2s]">
                 <img src={journalImg} alt="Atelier Journal" className="w-full h-full object-cover" />
              </div>
           </motion.div>

           <motion.div 
             initial={{ opacity: 0, x: 50 }}
             whileInView={{ opacity: 1, x: 0 }}
             viewport={{ once: true }}
             transition={{ duration: 1.5, delay: 0.3 }}
             className="md:w-1/2"
           >
              <span className="at-ui-label text-gold mb-8 block">The Journal — Volume IV</span>
              <h2 className="at-title-hero text-6xl mb-12">
                 On the <br/> <span className="opacity-30">Patience</span> of Gold
              </h2>
              <p className="at-body mb-12 text-cg-text/60">
                 In an era of instant gratification, our Turkish ateliers remain sanctuaries of time. Discover the philosophy behind our hand-woven filigree technique.
              </p>
              <a href="#" className="luxury-link border-b border-cg-text/20 pb-2">Read Article</a>
           </motion.div>

        </div>
      </div>
    </section>
  );
};

export default JournalSection;
