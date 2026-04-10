import React, { useState } from 'react';
import ProductCard from './ProductCard';
import { CATALOG } from '../data/catalog';

const ModularGrid = () => {
  const [filter, setFilter] = useState("All");
  const categories = ["All", "Rings", "Earrings", "Necklaces", "Bracelets"];

  const filteredProducts = filter === "All" 
    ? CATALOG 
    : CATALOG.filter(p => p.category === filter);

  return (
    <section className="py-32 bg-cg-bg">
      <div className="cg-container">
        
        {/* Department Filters */}
        <div className="flex flex-col md:flex-row justify-between items-center mb-24 gap-12 border-b border-cg-border pb-12">
           <div className="max-w-md">
              <h2 className="at-title-section italic text-5xl mb-4">The Collection</h2>
              <p className="at-ui-label text-[9px] opacity-40">Showing {filteredProducts.length} Artisan Pieces</p>
           </div>
           
           <div className="flex flex-wrap justify-center gap-6">
              {categories.map(cat => (
                <button 
                  key={cat}
                  onClick={() => setFilter(cat)}
                  className={`text-[10px] uppercase tracking-widest px-8 py-3 border transition-all duration-300 ${filter === cat ? 'bg-cg-text text-white border-cg-text' : 'bg-transparent text-cg-text/40 border-cg-border hover:border-cg-text hover:text-cg-text'}`}
                >
                  {cat}
                </button>
              ))}
           </div>
        </div>

        {/* The Grid: High Density + Layout Variety */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-12 gap-y-24">
           {filteredProducts.map((product, i) => (
             <div key={product.id} className={i === 0 || i === 5 ? "lg:col-span-2" : "col-span-1"}>
                <ProductCard product={product} />
             </div>
           ))}
        </div>

        {/* Empty State */}
        {filteredProducts.length === 0 && (
          <div className="py-40 text-center">
             <h3 className="at-title-section text-3xl opacity-20 italic">No pieces found in this category.</h3>
          </div>
        )}

        {/* Load More / Footer Accent */}
        <div className="mt-40 text-center">
           <div className="w-1 h-20 bg-cg-gold mx-auto mb-12"></div>
           <button className="cg-btn">Load Full Archive</button>
        </div>

      </div>
    </section>
  );
};

export default ModularGrid;
