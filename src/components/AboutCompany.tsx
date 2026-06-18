import { motion } from 'motion/react';
import { Target, Compass, Eye, HeartHandshake } from 'lucide-react';

export default function AboutCompany() {
  return (
    <section id="about" className="py-24 bg-black relative scroll-mt-12">
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-emerald-500/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        
        {/* About Info Grid section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-20">
          
          <div className="lg:col-span-6 space-y-6">
            <span className="text-xs font-semibold uppercase tracking-wider text-emerald-400 font-mono">
              Premium Corporate Background
            </span>
            <h2 className="text-3xl md:text-5xl font-sans font-bold text-white tracking-tight leading-tight">
              Bangladesh AS Corporation
            </h2>
            <p className="text-slate-300 text-sm leading-relaxed">
              We are a premier global agricultural goods trading house and certified exporter based in Dhaka, Bangladesh. We bridge primary farmers with international corporate buyers who require premium quality sizing, pesticide residue control, and fast documentation.
            </p>
            <p className="text-slate-400 text-xs leading-relaxed">
              Equipped with multiple GAP processing pack-houses in major farming hubs, we secure, cure, grade, and package millions of tons of export potatoes, pungent red onions, fiery green chillies, tender bitter gourd, and Rajshahi sweet mangoes annually.
            </p>

            <div className="pt-4 grid grid-cols-2 gap-4 border-t border-slate-900">
              <div>
                <span className="text-2xl font-bold text-white font-mono block">20+ Farms</span>
                <span className="text-slate-500 text-xs">Direct contract farming clusters</span>
              </div>
              <div>
                <span className="text-2xl font-bold text-white font-mono block">HACCP-Compliant</span>
                <span className="text-slate-500 text-xs">Hygiene sorting & curing protocols</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 relative aspect-video rounded-3xl overflow-hidden bg-slate-900 border border-slate-800 p-2">
            {/* Visual preview represents cold storing / high volume transport */}
            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent z-10" />
            <img
              src="https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=800&auto=format&fit=crop"
              alt="Bangladesh High Yielding Contract Farms"
              className="w-full h-full object-cover rounded-2xl opacity-80"
              referrerPolicy="no-referrer"
            />
            <div className="absolute bottom-6 left-6 z-20">
              <span className="text-[10px] font-bold uppercase tracking-wider text-amber-400 font-mono bg-black/80 px-2.5 py-1 rounded border border-amber-400/20">
                ACTIVE FIELD HARVESTS
              </span>
              <p className="text-sm font-bold text-white mt-2">HACCP Certified Pack-house, Bangladesh</p>
            </div>
          </div>
        </div>

        {/* Mission, Vision, and Values Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Mission */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="p-8 rounded-2xl bg-slate-900/40 border border-slate-900 flex flex-col justify-between hover:border-slate-800 transition"
          >
            <div>
              <div className="p-3.5 rounded-xl bg-slate-800 text-emerald-400 inline-block mb-6">
                <Target className="w-6 h-6 animate-pulse" />
              </div>
              <h3 className="text-lg font-bold text-white font-sans tracking-wide">
                Our Sourcing Mission
              </h3>
              <p className="mt-3 text-slate-400 text-xs leading-relaxed">
                To elevate Bangladesh's agricultural status internationally by supplying premium, contaminant-free produce directly from verified, ecologically sustained farms while ensuring fair wages to our grower community.
              </p>
            </div>
          </motion.div>

          {/* Vision */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="p-8 rounded-2xl bg-slate-900/40 border border-slate-900 flex flex-col justify-between hover:border-slate-800 transition"
          >
            <div>
              <div className="p-3.5 rounded-xl bg-slate-800 text-emerald-400 inline-block mb-6">
                <Eye className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-white font-sans tracking-wide">
                Our Global Vision
              </h3>
              <p className="mt-3 text-slate-400 text-xs leading-relaxed">
                To establish Bangladesh AS Corporation as the benchmark agricultural supplier across GCC states, East Asia, and the UK, recognized for absolute compliance, rapid customs clearance, and cold-chain reliability.
              </p>
            </div>
          </motion.div>

          {/* Core Values */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="p-8 rounded-2xl bg-slate-900/40 border border-slate-900 flex flex-col justify-between hover:border-slate-800 transition"
          >
            <div>
              <div className="p-3.5 rounded-xl bg-slate-800 text-emerald-400 inline-block mb-6">
                <HeartHandshake className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-white font-sans tracking-wide">
                Core Agricultural Values
              </h3>
              <p className="mt-3 text-slate-400 text-xs leading-relaxed">
                Absolute Traceability down to individual fields, Uncompromising Grade control, 24/7 client communication loops, and complete transparency in shipping logs.
              </p>
            </div>
          </motion.div>
        </div>

      </div>
    </section>
  );
}
