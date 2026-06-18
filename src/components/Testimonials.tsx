import { TESTIMONIALS } from '../data';
import { Star, Quote, Shield } from 'lucide-react';

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 bg-slate-950 relative">
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-slate-800 to-transparent" />
      
      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-emerald-400 font-mono">
            Global Buyers' Confidence
          </h2>
          <p className="mt-2 text-3xl md:text-5xl font-sans font-bold text-white tracking-tight">
            International Buyer Reviews
          </p>
          <p className="mt-4 text-slate-400">
            Read comments from global partners and supply chain directors sourcing fresh agri-vessels under our certified networks.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {TESTIMONIALS.map((col) => {
            return (
              <div
                key={col.id}
                className="bg-slate-900/30 border border-slate-900 rounded-2xl p-6 relative flex flex-col justify-between hover:border-slate-800 hover:bg-slate-900/50 transition duration-300 group"
              >
                {/* Quote Icon Background */}
                <Quote className="absolute top-6 right-6 w-8 h-8 text-slate-800/20 group-hover:text-emerald-500/5 transition duration-300" />

                <div>
                  {/* Rating Stars */}
                  <div className="flex gap-1 mb-4 text-amber-400">
                    {Array.from({ length: col.rating }).map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400" />
                    ))}
                  </div>

                  <p className="text-slate-300 text-xs leading-relaxed italic">
                    "{col.review}"
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-900/60 flex items-center justify-between">
                  <div>
                    <h4 className="text-sm font-bold text-white font-sans">{col.buyerName}</h4>
                    <p className="text-[10px] text-slate-500 font-mono mt-0.5">{col.company}</p>
                  </div>
                  
                  <span className="text-[10px] bg-slate-800 text-slate-300 font-bold px-2 py-1 rounded font-mono uppercase">
                    {col.country}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Global Assurance Banner */}
        <div className="mt-16 bg-gradient-to-r from-emerald-950/20 via-slate-900/40 to-emerald-950/20 border border-slate-900 p-8 rounded-3xl max-w-4xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4 text-left">
            <div className="p-3.5 rounded-full bg-emerald-500/10 text-emerald-400 flex-shrink-0">
              <Shield className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-white uppercase tracking-wider">Join our verified list of wholesale importers</h4>
              <p className="text-xs text-slate-400 mt-1 max-w-lg">Every customer request is governed by verified trade logistics and phytosanitary support logs from Dhaka North City Corporation.</p>
            </div>
          </div>
          
          <a
            href="#contact"
            className="px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs transition duration-200 cursor-pointer block text-center"
          >
            Become Partner Exporter
          </a>
        </div>

      </div>
    </section>
  );
}
