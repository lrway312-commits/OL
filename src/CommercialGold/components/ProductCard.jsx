import React from 'react';
import { motion } from 'framer-motion';

const ProductCard = ({ product }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="group"
    >
      {/* Image Container with Hover Effect */}
      <div className="relative aspect-[4/5] bg-cg-surface overflow-hidden border border-cg-border mb-6">
        <img 
          src={product.image} 
          alt={product.name} 
          className="w-full h-full object-cover transition-transform duration-[1.5s] ease-out group-hover:scale-105"
        />
        
        {/* Quick Add Overlay */}
        <div className="absolute inset-x-0 bottom-0 p-6 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out bg-cg-text/90 backdrop-blur-sm">
           <button className="w-full text-[10px] font-bold tracking-widest uppercase text-white hover:text-cg-gold">Quick Add — ${product.price}</button>
        </div>
        
        {/* New/Best Seller Tag */}
        {product.id % 3 === 0 && (
           <div className="absolute top-4 left-4 bg-cg-gold px-3 py-1 text-[8px] font-bold text-white uppercase tracking-widest">
              Limited Edition
           </div>
        )}
      </div>

      {/* Product Metadata */}
      <div className="text-center md:text-left">
        <span className="text-[9px] uppercase tracking-widest text-cg-text-muted mb-2 block">{product.category}</span>
        <h4 className="at-title-section text-lg mb-2">{product.name}</h4>
        <div className="flex items-center gap-4 justify-center md:justify-start">
           <span className="text-sm font-medium text-cg-text">${product.price.toLocaleString()}</span>
           <span className="w-8 h-px bg-cg-border"></span>
           <span className="text-[10px] font-light text-cg-text-muted italic">Gold / Diamonds</span>
        </div>
      </div>
    </motion.div>
  );
};

export default ProductCard;
