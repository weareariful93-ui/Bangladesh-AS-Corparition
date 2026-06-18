import { motion } from 'motion/react';
import { Sprout, ArrowRight, ShieldCheck, Globe } from 'lucide-react';

interface HeroSectionProps {
  onBrowseProducts: () => void;
  onRequestQuote: () => void;
}

export default function HeroSection({ onBrowseProducts, onRequestQuote }: HeroSectionProps) {
  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-radial from-slate-900 via-slate-950 to-black pt-16">
      {/* Background patterns */}
      <div className="absolute inset-0 z-0 bg-[linear-gradient(to_right,#111827_1px,transparent_1px),linear-gradient(to_bottom,#111827_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-25" />
      
      {/* Abstract light spill representing high quality agriculture */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-emerald-500/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-[300px] h-[300px] bg-amber-500/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10 text-center max-w-5xl">
        {/* Trust Batch */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-emerald-500/20 bg-emerald-500/5 text-emerald-400 text-xs font-semibold uppercase tracking-wider mb-8"
        >
          <Sprout className="w-3.5 h-3.5 animate-pulse" />
          <span>Global GAP & Phytosanitary Compliance Certified</span>
        </motion.div>

        {/* Headline */}
        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="text-4xl md:text-6xl lg:text-7xl font-sans font-bold text-transparent bg-clip-text bg-gradient-to-r from-white via-slate-100 to-amber-200 tracking-tight leading-tight md:leading-none"
        >
          Bangladesh's Trusted Agricultural Export Partner
        </motion.h1>

        {/* Subheadline */}
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mt-6 text-lg md:text-xl text-slate-300 font-sans font-normal leading-relaxed max-w-3xl mx-auto"
        >
          Supplying premium-quality vegetables and agricultural products directly from certified farms in Bangladesh.
        </motion.p>

        {/* Buttons */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <button
            onClick={onRequestQuote}
            className="w-full sm:w-auto px-8 py-4 rounded-xl font-sans font-semibold text-sm bg-gradient-to-r from-emerald-600 to-teal-500 text-white hover:from-emerald-500 hover:to-teal-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 shadow-lg shadow-emerald-500/20 active:scale-98 transition duration-200 flex items-center justify-center gap-2 group cursor-pointer"
          >
            <span>Request Quote</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
          
          <button
            onClick={onBrowseProducts}
            className="w-full sm:w-auto px-8 py-4 rounded-xl font-sans font-semibold text-sm text-slate-200 border border-slate-700 hover:bg-slate-800/60 hover:text-white transition duration-200 cursor-pointer"
          >
            Browse Products
          </button>
        </motion.div>

        {/* Minimal Hero Stats Row */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="mt-20 grid grid-cols-2 lg:grid-cols-4 gap-4 pt-10 border-t border-slate-800"
        >
          <div className="text-center p-4">
            <div className="text-3xl font-bold text-white font-mono">100%</div>
            <div className="text-xs text-slate-400 mt-1 uppercase tracking-wider">Farm Direct Sourced</div>
          </div>
          <div className="text-center p-4">
            <div className="text-3xl font-bold text-white font-mono">12+</div>
            <div className="text-xs text-slate-400 mt-1 uppercase tracking-wider">Global Trade Ports</div>
          </div>
          <div className="text-center p-4">
            <div className="text-3xl font-bold text-white font-mono">5k+ Tons</div>
            <div className="text-xs text-slate-400 mt-1 uppercase tracking-wider">Annual Export Capacity</div>
          </div>
          <div className="text-center p-4">
            <div className="text-3xl font-bold text-white font-mono">24/7</div>
            <div className="text-xs text-slate-400 mt-1 uppercase tracking-wider">Consignment Tracking</div>
          </div>
        </motion.div>
      </div>

      {/* Decorative luxury gradient bar */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-slate-800 to-transparent" />
    </section>
  );
}
