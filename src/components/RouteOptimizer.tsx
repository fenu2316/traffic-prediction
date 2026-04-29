import React, { useState } from 'react';
import { 
  Navigation, 
  MapPin, 
  MoreVertical, 
  Clock, 
  Leaf, 
  Zap, 
  Search,
  ArrowRight,
  ShieldCheck,
  Activity
} from 'lucide-react';
import { cn } from '../lib/utils';
import { motion } from 'motion/react';

export default function RouteOptimizer() {
  const [calculating, setCalculating] = useState(false);
  const [results, setResults] = useState<any[]>([]);

  const handleSearch = () => {
    setCalculating(true);
    setTimeout(() => {
      setResults([
        { id: '1', name: 'AI Optimal', time: '22m', distance: '12.4 km', type: 'fastest', efficiency: 98, risk: 'Low', reason: 'Avoids 5th Ave congestion via tunnel bypass.' },
        { id: '2', name: 'Eco Path', time: '28m', distance: '11.8 km', type: 'balanced', efficiency: 92, risk: 'Very Low', reason: 'Minimal stop-and-go. Optimized for fuel efficiency.' },
        { id: '3', name: 'Central Bypass', time: '26m', distance: '14.2 km', type: 'alternative', efficiency: 85, risk: 'Medium', reason: 'Longer route but consistent speed. High incident probability on bridge.' },
      ]);
      setCalculating(false);
    }, 1500);
  };

  return (
    <div className="p-8 max-w-5xl mx-auto h-full flex flex-col">
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight">Route Optimization</h1>
        <p className="text-zinc-500 mt-1">Multi-modal Bayesian route selection with real-time incident re-routing.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 flex-1">
        {/* Left: Input */}
        <div className="md:col-span-1 space-y-6">
          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 shadow-xl">
             <div className="space-y-4">
                <div className="relative">
                   <div className="absolute left-3 top-1/2 -translate-y-1/2 w-2 h-2 rounded-full border-2 border-indigo-400" />
                   <input placeholder="Starting Location" className="w-full bg-zinc-800 border border-zinc-700 rounded-xl py-3 pl-10 pr-4 text-sm focus:outline-none focus:border-indigo-500 transition-all" defaultValue="Battery Park, NY" />
                </div>
                <div className="relative pl-3 flex flex-col gap-1 py-1">
                   {[1,2,3].map(i => <div key={i} className="w-0.5 h-1 bg-zinc-700/50 rounded-full" />)}
                </div>
                <div className="relative">
                   <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-red-500" />
                   <input placeholder="Destination" className="w-full bg-zinc-800 border border-zinc-700 rounded-xl py-3 pl-10 pr-4 text-sm focus:outline-none focus:border-indigo-500 transition-all" defaultValue="Central Park, NY" />
                </div>
             </div>
             
             <div className="mt-8 space-y-3">
                <div className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest px-1">Optimization Weight</div>
                <div className="grid grid-cols-3 gap-2">
                   {['Speed', 'Eco', 'Distance'].map(w => (
                     <button key={w} className={cn("py-2 text-[10px] font-bold rounded-lg border border-zinc-800 transition-all", w === 'Speed' ? "bg-indigo-600 border-indigo-500" : "bg-zinc-800 hover:bg-zinc-700")}>
                        {w}
                     </button>
                   ))}
                </div>
             </div>

             <button 
               onClick={handleSearch}
               className="w-full mt-8 py-3 bg-indigo-600 hover:bg-indigo-500 rounded-xl font-bold text-sm shadow-lg shadow-indigo-500/20 transition-all flex items-center justify-center gap-2"
               disabled={calculating}
             >
               {calculating ? (
                 <>
                   <Activity className="w-4 h-4 animate-spin" />
                   Processing...
                 </>
               ) : (
                 <>
                   <Zap className="w-4 h-4" />
                   Calculate Optimal
                 </>
               )}
             </button>
          </div>
          
          <div className="bg-indigo-500/5 border border-indigo-500/10 rounded-2xl p-4 flex gap-3 items-start">
             <ShieldCheck className="w-5 h-5 text-indigo-400 mt-1" />
             <p className="text-[11px] text-zinc-400 leading-relaxed">
               Enterprise users receive continuous background re-routing. If a faster route is detected mid-trip, a webhook event will be triggered automatically.
             </p>
          </div>
        </div>

        {/* Right: Results */}
        <div className="md:col-span-2">
           {!results.length && !calculating && (
             <div className="h-full flex flex-col items-center justify-center text-center p-12 bg-zinc-900/20 border border-zinc-800 border-dashed rounded-3xl">
                <div className="w-16 h-16 bg-zinc-800 rounded-full flex items-center justify-center mb-4">
                   <Navigation className="w-8 h-8 text-zinc-600" />
                </div>
                <h3 className="text-lg font-bold">Ready to Optimize</h3>
                <p className="text-zinc-500 text-sm max-w-xs mt-2">Enter your fleet start and end points to see multi-route Bayesian forecasts.</p>
             </div>
           )}

           {calculating && (
             <div className="space-y-4">
                {[1,2,3].map(i => (
                  <div key={i} className="h-32 bg-zinc-900 animate-pulse border border-zinc-800 rounded-2xl" />
                ))}
             </div>
           )}

           <div className="space-y-4">
             {results.map((route, idx) => (
               <motion.div
                 initial={{ opacity: 0, y: 10 }}
                 animate={{ opacity: 1, y: 0 }}
                 transition={{ delay: idx * 0.1 }}
                 key={route.id}
                 className="group bg-zinc-900 border border-zinc-800 hover:border-indigo-500/30 p-5 rounded-2xl transition-all cursor-pointer relative overflow-hidden"
               >
                 <div className="flex items-center justify-between relative z-10">
                   <div className="flex items-center gap-4">
                      <div className={cn(
                        "w-12 h-12 rounded-xl flex items-center justify-center",
                        route.type === 'fastest' ? "bg-indigo-600" : 
                        route.type === 'balanced' ? "bg-emerald-600" : "bg-zinc-800"
                      )}>
                         {route.type === 'fastest' ? <Zap className="w-6 h-6 text-white" /> : 
                          route.type === 'balanced' ? <Leaf className="w-6 h-6 text-white" /> : <Navigation className="w-6 h-6 text-white" />}
                      </div>
                      <div>
                         <div className="flex items-center gap-2">
                            <h4 className="font-bold">{route.name}</h4>
                            <span className="text-[10px] font-bold px-1.5 py-0.5 bg-zinc-800 text-zinc-500 rounded uppercase tracking-wider">{route.type}</span>
                         </div>
                         <p className="text-[11px] text-zinc-500 mt-0.5">{route.reason}</p>
                      </div>
                   </div>
                   
                   <div className="flex flex-col items-end">
                      <div className="text-xl font-bold flex items-center gap-1">
                         {route.time}
                      </div>
                      <div className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">{route.distance}</div>
                   </div>
                 </div>
                 
                 <div className="mt-4 flex items-center gap-6 border-t border-zinc-800 pt-4 opacity-0 group-hover:opacity-100 transition-opacity">
                    <div className="flex items-center gap-2">
                       <Activity className="w-3.5 h-3.5 text-zinc-500" />
                       <span className="text-[10px] text-zinc-400 font-bold uppercase">Efficiency: {route.efficiency}%</span>
                    </div>
                    <div className="flex items-center gap-2">
                       <Clock className="w-3.5 h-3.5 text-zinc-500" />
                       <span className="text-[10px] text-zinc-400 font-bold uppercase">Confidence: 95%</span>
                    </div>
                    <button className="ml-auto flex items-center gap-2 text-xs font-bold text-indigo-400 hover:text-indigo-300">
                       Select Route <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                 </div>
                 
                 {/* Decorative Background Glow */}
                 <div className={cn(
                    "absolute -right-20 -bottom-20 w-40 h-40 rounded-full blur-[80px] opacity-0 group-hover:opacity-20 transition-opacity pointer-events-none",
                    route.type === 'fastest' ? "bg-indigo-600" : "bg-emerald-600"
                 )} />
               </motion.div>
             ))}
           </div>
        </div>
      </div>
    </div>
  );
}
