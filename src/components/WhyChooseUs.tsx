import { motion } from 'motion/react';
import { Sprout, Coins, ShieldCheck, FileSpreadsheet, Ship, Headset } from 'lucide-react';

const ADVANTAGES = [
  {
    title: 'Direct Farm Sourcing',
    description: 'We eliminate supply chain middlemen by sourcing direct from contract agricultural clusters in Bogura, Jashore, and Rajshahi.',
    icon: Sprout,
    accent: 'from-emerald-500/20 to-teal-500/10'
  },
  {
    title: 'Competitive Pricing',
    description: 'Direct relationships and state-of-the-art packhouse logistics enable us to secure highly competitive FOB or CIF prices.',
    icon: Coins,
    accent: 'from-amber-500/20 to-yellow-500/10'
  },
  {
    title: 'Quality Control',
    description: 'Triple-inspection system: sorting at field harvest, pre-cooling grading at packhouses, and final quarantine lab approval.',
    icon: ShieldCheck,
    accent: 'from-blue-500/20 to-teal-500/10'
  },
  {
    title: 'Fast Documentation',
    description: 'Dedicated customs clearing desk expediting Phytosanitary release, GSP Certificate of Origin, and SGS inspection files.',
    icon: FileSpreadsheet,
    accent: 'from-purple-500/20 to-pink-500/10'
  },
  {
    title: 'Worldwide Shipping',
    description: 'Robust partnerships with leading shipping lines (Maersk, MSC, Hapag) and priority air-freight allotments on BG and EK cargo.',
    icon: Ship,
    accent: 'from-sky-500/20 to-indigo-500/10'
  },
  {
    title: 'Dedicated Export Support',
    description: '24/7 client hotline matching real-time WhatsApp updates, dynamic export logs, and automated photos of loading sequences.',
    icon: Headset,
    accent: 'from-rose-500/20 to-amber-500/10'
  }
];

export default function WhyChooseUs() {
  return (
    <section id="why" className="py-24 bg-slate-950 relative overflow-hidden">
      {/* Decorative grids */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-indigo-500/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-emerald-400 font-mono">
            Uncompromised Standards
          </h2>
          <p className="mt-2 text-3xl md:text-5xl font-sans font-bold text-white tracking-tight">
            Why Partner With Us?
          </p>
          <p className="mt-4 text-slate-400">
            Our infrastructure, dedicated farming networks, and deep knowledge of agricultural quarantine processes assure that your order arrives exactly as specified.
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {ADVANTAGES.map((adv, idx) => {
            const Icon = adv.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="group relative p-8 rounded-2xl border border-slate-900 bg-slate-900/20 hover:border-slate-800 hover:bg-slate-900/60 transition duration-300 flex flex-col justify-between"
              >
                {/* Accent Background Gradient */}
                <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${adv.accent} opacity-0 group-hover:opacity-100 transition duration-500 z-0`} />

                <div className="relative z-10 p-1">
                  <div className="inline-flex p-3 rounded-xl bg-slate-900 border border-slate-800 text-emerald-400 group-hover:bg-emerald-500 group-hover:text-black group-hover:border-transparent transition duration-300 mb-6">
                    <Icon className="w-6 h-6 animate-pulse" />
                  </div>
                  
                  <h3 className="text-xl font-sans font-bold text-white tracking-wide">
                    {adv.title}
                  </h3>
                  
                  <p className="mt-3 text-slate-400 text-sm leading-relaxed">
                    {adv.description}
                  </p>
                </div>

                <div className="relative z-10 mt-6 pt-4 border-t border-slate-900 group-hover:border-slate-800/60 text-xs font-mono font-medium text-slate-500 group-hover:text-amber-400 transition">
                  Verified Capability ✓
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
