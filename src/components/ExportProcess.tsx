import { motion } from 'motion/react';
import { EXPORT_STEPS } from '../data';
import { ChevronRight, ArrowUpDown, ShieldCheck } from 'lucide-react';

export default function ExportProcess() {
  return (
    <section id="process" className="py-24 bg-slate-950 relative">
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-slate-800 to-transparent" />
      
      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-emerald-400 font-mono">
            How We Settle Agreements
          </h2>
          <p className="mt-2 text-3xl md:text-5xl font-sans font-bold text-white tracking-tight">
            Our 6-Step Export Process
          </p>
          <p className="mt-4 text-slate-400">
            From initial custom parameter setup down to cold loading at vessel berths, our systematic pipeline keeps operations 100% predictable.
          </p>
        </div>

        {/* Process Timeline */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 relative">
          {EXPORT_STEPS.map((item, idx) => {
            return (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="bg-slate-900/40 border border-slate-900 rounded-2xl p-6 relative hover:border-slate-800 transition duration-300 group"
              >
                {/* Background decorative path step */}
                <span className="absolute top-4 right-6 text-5xl font-mono font-black text-slate-800/20 group-hover:text-emerald-500/10 transition duration-300">
                  0{item.step}
                </span>

                <div className="flex items-center gap-3 mb-4">
                  <div className="w-8 h-8 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold font-mono text-xs">
                    {item.step}
                  </div>
                  <span className="text-xs uppercase font-bold tracking-widest text-slate-500 font-mono">
                    Phase {item.step === '1' || item.step === '2' ? 'Inception' : item.step === '3' || item.step === '4' ? 'Quality' : 'Logistics'}
                  </span>
                </div>

                <h3 className="text-lg font-sans font-bold text-white group-hover:text-amber-400 transition">
                  {item.title}
                </h3>

                <p className="mt-2 text-slate-400 text-xs leading-relaxed">
                  {item.description}
                </p>

                {/* Decorative bottom element */}
                <div className="mt-6 pt-4 border-t border-slate-900/60 flex items-center justify-between text-[11px] text-slate-500 font-mono">
                  <span>Milestone Verified</span>
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-500 opacity-60 group-hover:opacity-100 transition" />
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Shipping notice */}
        <div className="mt-12 p-4 rounded-xl bg-amber-500/5 border border-amber-500/10 max-w-xl mx-auto flex items-center gap-3 text-xs text-amber-300/90 leading-relaxed md:text-center justify-center">
          <ArrowUpDown className="w-4 h-4 flex-shrink-0 animate-bounce" />
          <span>Need custom logistics support like FOB Airport/CIF maritime combinations? Feel free to mention it in your request form.</span>
        </div>

      </div>
    </section>
  );
}
