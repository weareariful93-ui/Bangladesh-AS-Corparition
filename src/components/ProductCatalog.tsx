import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { EXPORT_PRODUCTS } from '../data';
import { Product } from '../types';
import { Search, SlidersHorizontal, Scale, Package, Calendar, MapPin, Layers } from 'lucide-react';

interface ProductCatalogProps {
  onSelectProductForQuote: (productName: string) => void;
}

export default function ProductCatalog({ onSelectProductForQuote }: ProductCatalogProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'All' | 'Vegetables' | 'Fruits' | 'Agricultural'>('All');
  const [activeProductDetails, setActiveProductDetails] = useState<Product | null>(null);

  const filteredProducts = EXPORT_PRODUCTS.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          product.scientificName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          product.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <section id="catalog" className="py-24 bg-black relative scroll-mt-12">
      {/* Visual Accents */}
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-emerald-500/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-0 w-80 h-80 bg-amber-500/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-12">
          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wider text-emerald-400 font-mono">
              Premium Fresh Produce
            </h2>
            <p className="mt-2 text-3xl md:text-5xl font-sans font-bold text-white tracking-tight">
              Export Product Catalog
            </p>
            <p className="mt-3 text-slate-400 max-w-xl">
              Strictly graded agricultural products harvested from certified primary farms, packed under HACCP guidelines, and prepared for air/sea transit.
            </p>
          </div>

          {/* Category Tabs */}
          <div className="flex flex-wrap gap-2 bg-slate-900/60 p-1.5 rounded-xl border border-slate-800">
            {(['All', 'Vegetables', 'Fruits', 'Agricultural'] as const).map(cat => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 text-xs font-semibold rounded-lg transition duration-200 cursor-pointer ${
                  selectedCategory === cat 
                    ? 'bg-gradient-to-r from-emerald-600 to-teal-500 text-white shadow-md' 
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Search Bar */}
        <div className="relative mb-8 max-w-lg">
          <input
            type="text"
            placeholder="Search products by name, scientific query, or origin..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-11 pr-4 py-3 bg-slate-950 border border-slate-800 rounded-xl text-slate-200 placeholder-slate-500 outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition font-sans text-sm"
          />
          <Search className="w-4 h-4 text-slate-500 absolute left-4 top-1/2 -translate-y-1/2" />
        </div>

        {/* Grid of Products */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProducts.map((product) => (
            <motion.div
              layout
              key={product.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.4 }}
              className="bg-slate-900/30 border border-slate-900 rounded-2xl overflow-hidden hover:border-slate-800 transition duration-300 flex flex-col group p-1"
            >
              {/* Product Image */}
              <div className="relative aspect-video w-full rounded-xl overflow-hidden bg-slate-950">
                <img
                  src={product.image}
                  alt={product.name}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                
                {/* Category Label */}
                <span className="absolute top-3 right-3 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider rounded bg-black/80 text-amber-400 border border-amber-400/20">
                  {product.category}
                </span>
              </div>

              {/* Card Meta */}
              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-start gap-2">
                    <h3 className="text-xl font-sans font-semibold text-white tracking-wide">
                      {product.name}
                    </h3>
                  </div>
                  <p className="text-xs italic text-slate-400 mt-1 font-mono">
                    {product.scientificName}
                  </p>
                  
                  <p className="mt-3 text-slate-400 text-xs leading-relaxed line-clamp-3">
                    {product.description}
                  </p>

                  {/* B2B Specs List */}
                  <div className="mt-4 grid grid-cols-2 gap-y-2 gap-x-2 border-t border-b border-slate-900/60 py-3 text-xs">
                    <div className="flex items-center gap-2 text-slate-400">
                      <Scale className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0" />
                      <span>MOQ: <strong className="text-white font-mono">{product.moq}</strong></span>
                    </div>
                    <div className="flex items-center gap-2 text-slate-400">
                      <Package className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0" />
                      <span className="truncate">Pack: <strong className="text-white text-[11px]">{product.packaging}</strong></span>
                    </div>
                    <div className="flex items-center gap-2 text-slate-400">
                      <Calendar className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0" />
                      <span className="truncate">Cap: <strong className="text-white text-[11px]">{product.capacity}</strong></span>
                    </div>
                    <div className="flex items-center gap-2 text-slate-400">
                      <MapPin className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0" />
                      <span className="truncate">Origin: <strong className="text-white text-[11px]">{product.origin.split(',')[0]}</strong></span>
                    </div>
                  </div>
                </div>

                <div className="mt-5 flex gap-2 pt-2">
                  <button
                    onClick={() => setActiveProductDetails(product)}
                    className="flex-1 px-3 py-2.5 rounded-lg border border-slate-800 text-xs font-semibold text-slate-300 hover:text-white hover:bg-slate-800 hover:border-slate-700 transition cursor-pointer text-center"
                  >
                    View Specs
                  </button>
                  <button
                    onClick={() => onSelectProductForQuote(product.name)}
                    className="flex-1 px-3 py-2.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold transition shadow-md cursor-pointer text-center"
                  >
                    Request Quote
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Empty Search Result */}
        {filteredProducts.length === 0 && (
          <div className="text-center py-16 bg-slate-900/20 border border-slate-900 rounded-2xl mt-8">
            <Layers className="w-12 h-12 text-slate-600 mx-auto mb-4" />
            <h4 className="text-lg font-semibold text-white">No products found</h4>
            <p className="text-slate-400 text-sm mt-1">Please try modifying your search, reset tags, or contact us directly on WhatsApp.</p>
            <button
              onClick={() => { setSearchTerm(''); setSelectedCategory('All'); }}
              className="mt-4 px-4 py-2 rounded bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-white cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        )}

        {/* Detailed Spec Sheet Modal */}
        <AnimatePresence>
          {activeProductDetails && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="bg-slate-950 border border-slate-800 rounded-2xl max-w-2xl w-full overflow-hidden shadow-2xl relative block"
              >
                {/* Close Button */}
                <button
                  onClick={() => setActiveProductDetails(null)}
                  className="absolute top-4 right-4 text-slate-400 hover:text-white bg-slate-900 p-2 rounded-full border border-slate-800 transition z-10 cursor-pointer"
                >
                  ✕
                </button>

                <div className="grid grid-cols-1 md:grid-cols-2">
                  <div className="aspect-square md:h-full bg-slate-900 relative">
                    <img
                      src={activeProductDetails.image}
                      alt={activeProductDetails.name}
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>

                  <div className="p-6 md:p-8 flex flex-col justify-between">
                    <div>
                      <span className="text-emerald-400 text-[10px] uppercase font-bold tracking-wider font-mono">
                        TECHNICAL SPECIFICATION SHEET
                      </span>
                      <h3 className="text-2xl font-sans font-bold text-white tracking-wide mt-1">
                        {activeProductDetails.name}
                      </h3>
                      <p className="text-xs italic text-slate-400 mt-0.5 font-mono">
                        {activeProductDetails.scientificName}
                      </p>
                      <p className="text-slate-300 text-xs mt-4 leading-relaxed">
                        {activeProductDetails.description}
                      </p>

                      <div className="mt-6 space-y-2 border-t border-slate-900 pt-4 text-xs">
                        <div>
                          <span className="text-slate-500 font-medium">Farming Origin: </span>
                          <span className="text-slate-200">{activeProductDetails.origin}</span>
                        </div>
                        <div>
                          <span className="text-slate-500 font-medium">Export Capacity: </span>
                          <span className="text-slate-200">{activeProductDetails.capacity}</span>
                        </div>
                        <div>
                          <span className="text-slate-500 font-medium font-mono">Export HS Code: </span>
                          <span className="text-slate-200 font-mono">0709.90 / 0804.59</span>
                        </div>
                      </div>

                      <div className="mt-5 bg-emerald-500/5 border border-emerald-500/10 rounded-xl p-3">
                        <h4 className="text-[10px] font-bold uppercase tracking-wider text-emerald-400 mb-2">Quality & Sizing Sorters:</h4>
                        <ul className="text-[11px] text-slate-300 space-y-1.5 list-disc pl-4">
                          {activeProductDetails.specifications.map((spec, i) => (
                            <li key={i}>{spec}</li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="mt-6 pt-4 border-t border-slate-900 flex gap-3">
                      <button
                        onClick={() => {
                          onSelectProductForQuote(activeProductDetails.name);
                          setActiveProductDetails(null);
                        }}
                        className="w-full py-3 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-500 text-white hover:from-emerald-500 hover:to-teal-400 font-semibold text-xs text-center transition cursor-pointer"
                      >
                        Select For Formal RFQ
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
