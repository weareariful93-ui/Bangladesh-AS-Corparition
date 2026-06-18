import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { FAQ_ITEMS } from '../data';
import { HelpCircle, ChevronDown, ChevronUp } from 'lucide-react';

export default function FAQSection() {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const toggleExpand = (id: string) => {
    setExpandedId(prev => (prev === id ? null : id));
  };

  return (
    <section id="faq" className="py-24 bg-black relative scroll-mt-12">
      <div className="absolute top-1/2 right-1/4 w-[300px] h-[300px] bg-emerald-500/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="container mx-auto px-6 max-w-4xl relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-emerald-400 font-mono">
            Direct Expert Answers
          </h2>
          <p className="mt-2 text-3xl md:text-5xl font-sans font-bold text-white tracking-tight">
            Frequently Asked Questions
          </p>
          <p className="mt-4 text-slate-400">
            Learn more about standard agricultural customs parameters, loading port details, and contract structures from Bangladesh.
          </p>
        </div>

        {/* Accordions */}
        <div className="space-y-4">
          {FAQ_ITEMS.map((faq) => {
            const isExpanded = expandedId === faq.id;
            return (
              <div
                key={faq.id}
                className="bg-slate-900/20 border border-slate-900 rounded-2xl overflow-hidden transition duration-300"
              >
                <button
                  onClick={() => toggleExpand(faq.id)}
                  className="w-full text-left p-6 font-sans font-semibold text-white hover:text-emerald-400 flex justify-between items-center gap-4 transition cursor-pointer"
                >
                  <span className="flex items-center gap-3 text-sm md:text-base">
                    <HelpCircle className="w-5 h-5 text-emerald-400 flex-shrink-0" />
                    <span>{faq.question}</span>
                  </span>
                  
                  {isExpanded ? (
                    <ChevronUp className="w-5 h-5 text-slate-500" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-slate-500" />
                  )}
                </button>

                <AnimatePresence initial={false}>
                  {isExpanded && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                    >
                      <div className="p-6 pt-0 border-t border-slate-900/60 text-slate-400 text-xs md:text-sm leading-relaxed">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
