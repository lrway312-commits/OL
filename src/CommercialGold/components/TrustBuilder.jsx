import React from 'react';
import { Package, ShieldCheck, Gem, PenTool } from 'lucide-react';

const TrustBuilder = () => {
  const steps = [
    { icon: <Gem size={24} />, title: "Certified Gold", text: "Every piece comes with a certificate of authenticity from the Grand Bazaar Atelier." },
    { icon: <PenTool size={24} />, title: "Bespoke Service", text: "Direct access to our master designers for one-of-a-kind editorial commissions." },
    { icon: <Package size={24} />, title: "Secure Shipping", text: "Fully insured international courier delivery to your doorstep." },
    { icon: <ShieldCheck size={24} />, title: "Lifetime Care", text: "Complimentary cleaning and lifelong structural maintenance for all atelier pieces." }
  ];

  return (
    <section className="py-48 bg-[#121212] text-white border-y border-white/10 full-bleed-container" style={{ backgroundColor: '#121212' }}>
      <div className="cg-container">
        
        <div className="text-center mb-24">
           <span className="at-ui-label text-[#C5A021] mb-4 block" style={{ color: '#C5A021' }}>The Boutique Standards</span>
           <h2 className="at-title-section text-white text-5xl mb-12">Commitment to <span className="italic opacity-50">Excellence</span></h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-20">
          {steps.map((step, i) => (
            <div key={i} className="flex flex-col items-center text-center">
               <div className="mb-8 text-[#C5A021] scale-125" style={{ color: '#C5A021' }}>{step.icon}</div>
               <h4 className="at-ui-label text-[10px] mb-4 text-white tracking-[0.3em] font-bold">{step.title}</h4>
               <p className="at-body text-sm text-white/50 leading-relaxed font-light">{step.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrustBuilder;
