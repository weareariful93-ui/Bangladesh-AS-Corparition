import { useState } from 'react';
import { motion } from 'motion/react';
import { EXPORT_MARKETS } from '../data';
import { Globe, Plane, Ship, Check, Navigation, AlertCircle } from 'lucide-react';

export default function ExportMarkets() {
  const [selectedMarket, setSelectedMarket] = useState<typeof EXPORT_MARKETS[number] | null>(EXPORT_MARKETS[0]);

  return (
    <section id="markets" className="py-24 bg-black relative scroll-mt-12">
      {/* Decorative starry / grid background */}
      <div className="absolute inset-0 z-0 bg-[radial-gradient(circle_at_center,rgba(16,185,129,0.02)_1px,transparent_1px)] bg-[size:24px_24px]" />
      
      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-emerald-400 font-mono">
            Global Trade Operations
          </h2>
          <p className="mt-2 text-3xl md:text-5xl font-sans font-bold text-white tracking-tight">
            Our Principal Export Markets
          </p>
          <p className="mt-4 text-slate-400">
            Exporting verified agricultural produce to GCC nations, ASEAN, and Europe. Each route features dedicated cold chain integration.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Countries Selector Column */}
          <div className="lg:col-span-4 flex flex-col gap-3">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500 font-mono pl-2 mb-2 block">
              Active Trade Hubs
            </span>
            
            <div className="space-y-2 overflow-y-auto max-h-[460px] pr-2 custom-scrollbar">
              {EXPORT_MARKETS.map((market) => {
                const isSelected = selectedMarket?.country === market.country;
                return (
                  <button
                    key={market.country}
                    onClick={() => setSelectedMarket(market)}
                    className={`w-full text-left p-4 rounded-xl border transition-all duration-300 flex items-center justify-between cursor-pointer ${
                      isSelected 
                        ? 'bg-slate-900 border-emerald-500/50 shadow-md shadow-emerald-500/5' 
                        : 'bg-slate-900/20 border-slate-900 hover:border-slate-800 hover:bg-slate-900/45'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className={`p-2 rounded-lg font-bold text-xs transition ${
                        isSelected ? 'bg-emerald-500 text-black' : 'bg-slate-800 text-slate-200'
                      }`}>
                        {market.code}
                      </div>
                      <div>
                        <h4 className="text-sm font-bold text-white font-sans">{market.country}</h4>
                        <p className="text-[11px] text-slate-500 mt-0.5">Primary: {market.hub}</p>
                      </div>
                    </div>
                    
                    {isSelected && (
                      <motion.div layoutId="activeDot" className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Interactive World Grid map illustration */}
          <div className="lg:col-span-8 bg-slate-950 border border-slate-900 rounded-3xl p-6 md:p-8 flex flex-col justify-between relative overflow-hidden">
            <div className="absolute top-4 right-4 text-[10px] font-mono text-slate-600 flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              <span>LIVE CARGO CHANNELS</span>
            </div>

            {/* Simulated Map Visual representation */}
            <div className="relative aspect-video w-full rounded-2xl bg-slate-950/80 border border-slate-900 overflow-hidden flex items-center justify-center p-2 mb-6">
              
              {/* Grid backdrop */}
              <div className="absolute inset-0 bg-[linear-gradient(to_right,#090d16_1px,transparent_1px),linear-gradient(to_bottom,#090d16_1px,transparent_1px)] bg-[size:1.5rem_1.5rem]" />
              
              {/* Stylized custom vector of Eastern hemisphere trade routes */}
              <svg viewBox="0 0 800 450" className="w-full h-full relative z-10 select-none opacity-90">
                {/* Bangladesh center hub (Dhaka) */}
                <circle cx="560" cy="220" r="8" className="fill-emerald-400 animate-ping opacity-45" />
                <circle cx="560" cy="220" r="5" className="fill-emerald-400" />
                <text x="575" y="224" className="fill-emerald-300 font-sans text-[11px] font-bold">Bangladesh Hub</text>

                {/* Draw connection lines on state change */}
                {EXPORT_MARKETS.map((market) => {
                  const isSelected = selectedMarket?.country === market.country;
                  const targetX = parseInt(market.coords.x) * 8;
                  const targetY = parseInt(market.coords.y) * 4.5;
                  
                  return (
                    <g key={market.country}>
                      {/* Connection path curves */}
                      <path
                        d={`M 560 220 Q ${(560 + targetX)/2} ${(220 + targetY)/2 - 40} ${targetX} ${targetY}`}
                        fill="none"
                        stroke={isSelected ? '#34d399' : '#1e293b'}
                        strokeWidth={isSelected ? '2' : '1'}
                        strokeDasharray={isSelected ? 'None' : '4,4'}
                        className="transition-all duration-300"
                      />

                      {/* Travel pulse dot along selected line */}
                      {isSelected && (
                        <circle r="3" fill="#eab308">
                          <animateMotion
                            path={`M 560 220 Q ${(560 + targetX)/2} ${(220 + targetY)/2 - 40} ${targetX} ${targetY}`}
                            dur="2s"
                            repeatCount="indefinite"
                          />
                        </circle>
                      )}

                      {/* Target node dot */}
                      <circle
                        cx={targetX}
                        cy={targetY}
                        r={isSelected ? '7' : '4'}
                        className={`${isSelected ? 'fill-amber-400' : 'fill-slate-800'} transition-all`}
                      />
                      <text
                        x={targetX + 10}
                        y={targetY + 4}
                        fill={isSelected ? '#eab308' : '#64748b'}
                        className="font-bold text-[10px]"
                      >
                        {market.code}
                      </text>
                    </g>
                  );
                })}
              </svg>

              {/* Float Legend */}
              <div className="absolute bottom-4 left-4 bg-slate-950/90 border border-slate-900 p-3 rounded-lg text-[10px] space-y-1.5 font-mono">
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-400" />
                  <span className="text-slate-300">Dhaka Sourcing Center</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
                  <span className="text-slate-300">Selected Delivery Node</span>
                </div>
              </div>
            </div>

            {/* Shipping logistics breakdown */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 border-t border-slate-900 pt-6">
              <div className="p-4 rounded-xl bg-slate-900/40 border border-slate-900">
                <div className="flex items-center gap-2 mb-2 text-amber-400">
                  <Plane className="w-3.5 h-3.5" />
                  <span className="text-xs font-bold uppercase tracking-wider font-sans">Air Cargo Lead</span>
                </div>
                <p className="text-[11px] text-slate-400 leading-relaxed">
                  24 to 48 Hours Express Transit direct from Dhaka (DAC) Airport. Highly recommended for fragile items like Fresh Coriander, Chilli, and Mangoes.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-slate-900/40 border border-slate-900">
                <div className="flex items-center gap-2 mb-2 text-emerald-400">
                  <Ship className="w-3.5 h-3.5" />
                  <span className="text-xs font-bold uppercase tracking-wider font-sans">Sea Freight Reefers</span>
                </div>
                <p className="text-[11px] text-slate-400 leading-relaxed">
                  12 to 22 Days. Packed in high-volume, controlled atmosphere reefer units via Chittagong Port (CGP). Optimal for Potato, Onion, and Squash.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-emerald-500/5 border border-emerald-500/10 flex flex-col justify-between">
                <div>
                  <h4 className="text-xs font-bold text-white font-sans flex items-center gap-1.5">
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                    <span>Target Market Specs</span>
                  </h4>
                  <ul className="mt-2 text-[10px] text-slate-400 space-y-1 list-disc pl-3">
                    <li>Custom clearing in: {selectedMarket ? selectedMarket.country : 'UAE'}</li>
                    <li>Port: {selectedMarket ? selectedMarket.hub : 'Dubai'}</li>
                    <li>Quality: USDA/OECD Standards</li>
                  </ul>
                </div>
                <p className="text-[9px] text-slate-500 italic mt-3">
                  Fully supported by local custom desks.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
