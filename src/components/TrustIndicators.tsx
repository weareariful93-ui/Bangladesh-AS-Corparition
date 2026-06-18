import { motion } from 'motion/react';
import { TRUST_INDICATORS } from '../data';
import * as Icons from 'lucide-react';

export default function TrustIndicators() {
  return (
    <section id="trust" className="py-20 bg-slate-950 relative overflow-hidden">
      <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-black to-transparent pointer-events-none" />
      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-emerald-400 font-mono">
            Verified B2B Credentials
          </h2>
          <p className="mt-3 text-3xl md:text-4xl font-sans font-bold text-white tracking-tight">
            Authorized Agricultural Exporter
          </p>
          <p className="mt-4 text-slate-400">
            We operate in perfect compliance with standard international customs, agricultural quarantine regulations, and government export frameworks.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {TRUST_INDICATORS.map((indicator, idx) => {
            // Dynamically resolve icon matching name in data
            let IconComponent;
            switch(indicator.iconName) {
              case 'FileCheck': IconComponent = Icons.FileCheck; break;
              case 'ShieldCheck': IconComponent = Icons.ShieldCheck; break;
              case 'BookmarkCheck': IconComponent = Icons.BookmarkCheck; break;
              case 'Sprout': IconComponent = Icons.Sprout; break;
              case 'Globe': IconComponent = Icons.Globe; break;
              case 'ClipboardCheck': IconComponent = Icons.ClipboardCheck; break;
              default: IconComponent = Icons.FileCheck;
            }

            return (
              <motion.div
                key={indicator.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="group relative p-6 rounded-2xl border border-slate-900 bg-slate-900/40 hover:bg-slate-900/80 hover:border-slate-800 transition duration-300"
              >
                {/* Visual hover effect border */}
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-emerald-500/10 to-teal-500/10 opacity-0 group-hover:opacity-100 transition duration-350 pointer-events-none" />

                <div className="flex items-start gap-4 p-1">
                  <div className="p-3 rounded-xl bg-slate-800 text-emerald-400 group-hover:bg-emerald-500 group-hover:text-black transition duration-300">
                    <IconComponent className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-lg font-sans font-semibold text-white tracking-wide">
                      {indicator.title}
                    </h3>
                    <p className="mt-2 text-slate-400 text-sm leading-relaxed">
                      {indicator.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
