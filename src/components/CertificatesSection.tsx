import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CERTIFICATES } from '../data';
import { Award, ShieldAlert, BadgeCheck, FileText, ExternalLink } from 'lucide-react';
import { Certificate } from '../types';

export default function CertificatesSection() {
  const [selectedCert, setSelectedCert] = useState<Certificate | null>(null);

  return (
    <section id="certificates" className="py-24 bg-black relative">
      <div className="absolute top-1/2 left-1/4 w-[400px] h-[400px] bg-emerald-500/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-emerald-400 font-mono">
            Compliance & Legitimacy
          </h2>
          <p className="mt-2 text-3xl md:text-5xl font-sans font-bold text-white tracking-tight">
            Government Registry & Safety Certificates
          </p>
          <p className="mt-4 text-slate-400">
            We operate in compliance with Bangladeshi trade authorities and maintain active Phytosanitary credentials designed for biological pest control assurance.
          </p>
        </div>

        {/* Certificates Table/Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {CERTIFICATES.map((cert) => {
            return (
              <div
                key={cert.id}
                onClick={() => setSelectedCert(cert)}
                className="bg-slate-900/30 border border-slate-900 rounded-2xl p-6 hover:border-slate-800 hover:bg-slate-900/50 transition duration-300 flex flex-col justify-between cursor-pointer group"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <div className="p-2.5 rounded-lg bg-slate-800 text-amber-400 group-hover:bg-amber-400 group-hover:text-black transition">
                      <FileText className="w-5 h-5" />
                    </div>
                    <span className="text-[10px] font-mono text-slate-500 group-hover:text-amber-400 transition flex items-center gap-1">
                      <span>INSPECT SCAN</span>
                      <ExternalLink className="w-3 h-3" />
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-white font-sans group-hover:text-emerald-400 transition tracking-wide leading-tight">
                    {cert.title}
                  </h3>
                  <p className="text-xs text-slate-500 font-mono mt-1">
                    Issuer: {cert.issuer}
                  </p>
                  <p className="mt-4 text-slate-400 text-xs leading-relaxed line-clamp-3">
                    {cert.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-900/60 flex items-center justify-between text-[11px] font-mono">
                  <span className="text-slate-500">Reg No:</span>
                  <span className="text-slate-300 tracking-wider truncate max-w-[160px]">{cert.number}</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Dynamic Scan Inspector Modal */}
        <AnimatePresence>
          {selectedCert && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/95 backdrop-blur-md">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="bg-slate-950 border border-slate-800 rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl relative p-6 md:p-8 block text-center"
              >
                <button
                  onClick={() => setSelectedCert(null)}
                  className="absolute top-4 right-4 text-slate-400 hover:text-white bg-slate-900 p-2 rounded-full border border-slate-800 transition z-10 cursor-pointer"
                >
                  ✕
                </button>

                <div className="mx-auto w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 mb-6">
                  <Award className="w-8 h-8" />
                </div>

                <span className="text-xs font-mono font-bold uppercase tracking-widest text-slate-500 block mb-1">
                  BANGLADESH CUSTOMS EXPORT RELEASE COMPLIANT
                </span>
                <h3 className="text-2xl font-sans font-bold text-white tracking-wide">
                  {selectedCert.title}
                </h3>
                <p className="text-xs italic text-slate-400 font-mono mt-1">
                  {selectedCert.issuer}
                </p>

                {/* Simulated high value certificate paper display */}
                <div className="my-6 border border-slate-800/80 bg-slate-900/40 rounded-xl p-5 text-left font-mono relative overflow-hidden">
                  <div className="absolute -top-10 -right-10 w-32 h-32 bg-emerald-500/5 rounded-full blur-2xl" />
                  
                  <div className="space-y-3.5 text-xs text-slate-300">
                    <div className="border-b border-slate-800/85 pb-2 flex justify-between">
                      <span className="text-slate-500">REGISTRATION AUTHOR:</span>
                      <span className="text-slate-100 uppercase tracking-widest">Govt. Certified BD</span>
                    </div>
                    <div className="border-b border-slate-800/85 pb-2 flex justify-between">
                      <span className="text-slate-500">CREDENTIAL ID:</span>
                      <span className="text-amber-400 font-bold">{selectedCert.number}</span>
                    </div>
                    <div className="border-b border-slate-800/85 pb-2 flex justify-between">
                      <span className="text-slate-500">SCOPE OF CARGO:</span>
                      <span className="text-slate-100">Agricultural Fresh Produce Exporter</span>
                    </div>
                    <div className="pt-2">
                      <span className="text-slate-500 block mb-1">STATUS DETAILS:</span>
                      <p className="text-[11px] text-slate-400 leading-relaxed font-sans italic">
                        "{selectedCert.description}"
                      </p>
                    </div>
                  </div>

                  <div className="mt-6 flex items-center justify-between text-[10px] text-slate-500 border-t border-slate-800 pt-3">
                    <span className="flex items-center gap-1 text-emerald-400 font-sans font-bold uppercase">
                      <BadgeCheck className="w-3.5 h-3.5" />
                      <span>LEGALLY VERIFIED CERTIFIED</span>
                    </span>
                    <span>ACTIVE IN 2026</span>
                  </div>
                </div>

                <div className="flex gap-3">
                  <button
                    onClick={() => setSelectedCert(null)}
                    className="w-full py-3 rounded-xl bg-slate-900 hover:bg-slate-800 font-semibold text-xs text-slate-300 hover:text-white transition cursor-pointer"
                  >
                    Close Verification view
                  </button>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
