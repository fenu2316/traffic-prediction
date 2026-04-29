import React from 'react';
import { TrafficApiResponse, CongestionLabel } from '../types';
import { motion } from 'motion/react';
import { cn } from '../lib/utils';
import { Layers, MousePointer2, Thermometer, Wifi } from 'lucide-react';

interface PredictiveMapProps {
  data: TrafficApiResponse[];
}

export default function PredictiveMap({ data }: PredictiveMapProps) {
  return (
    <div className="flex flex-col h-full bg-[#09090b]">
       <div className="p-4 border-b border-zinc-800 flex items-center justify-between bg-zinc-950/50">
          <div className="flex items-center gap-4">
             <div className="flex items-center gap-2 px-3 py-1 bg-zinc-800 rounded-full border border-zinc-700">
                <Layers className="w-3.5 h-3.5 text-indigo-400" />
                <span className="text-[10px] font-bold uppercase tracking-wider">Layer: ST-GNN Flow</span>
             </div>
             <div className="flex items-center gap-2 px-3 py-1 bg-zinc-800 rounded-full border border-zinc-700 opacity-50 cursor-not-allowed">
                <Thermometer className="w-3.5 h-3.5 text-zinc-500" />
                <span className="text-[10px] font-bold uppercase tracking-wider text-zinc-500">Incident Heatmap</span>
             </div>
          </div>
          <div className="flex items-center gap-3">
             <span className="text-[10px] text-zinc-500 font-mono">RENDER_LATENCY: 12ms</span>
             <div className="w-px h-4 bg-zinc-800" />
             <div className="flex items-center gap-2 text-zinc-400 hover:text-white cursor-pointer transition-colors">
                <MousePointer2 className="w-4 h-4" />
                <span className="text-xs">Selection Mode</span>
             </div>
          </div>
       </div>

       <div className="flex-1 relative overflow-hidden flex items-center justify-center p-12">
          {/* Schematic SVG Map */}
          <div className="w-full max-w-5xl aspect-video bg-zinc-900/20 rounded-3xl border border-zinc-800/50 relative overflow-hidden shadow-2xl">
             {/* Grid background */}
             <div className="absolute inset-0" style={{ 
               backgroundImage: 'radial-gradient(circle, #27272a 1px, transparent 1px)', 
               backgroundSize: '40px 40px',
               opacity: 0.1
             }} />

             <svg viewBox="0 0 800 450" className="w-full h-full p-12 drop-shadow-[0_0_20px_rgba(0,0,0,0.5)]">
                {/* Road Network Connections */}
                <g className="roads stroke-[12] fill-none stroke-zinc-800/40 join-round cap-round">
                   <path d="M50 225 L750 225" /> {/* Main Spine */}
                   <path d="M400 50 L400 400" /> {/* Meridian */}
                   <path d="M150 100 L650 350" /> {/* Diagonal 1 */}
                   <path d="M150 350 L650 100" /> {/* Diagonal 2 */}
                </g>

                {/* Animated Traffic Flows */}
                {data.map((segment, idx) => {
                   // Map segment IDs to fixed path coordinates for the schematic
                   const pathData = [
                     "M50 225 L350 225", // 0
                     "M400 225 L750 225", // 1
                     "M400 50 L400 200", // 2
                     "M400 250 L400 400", // 3
                     "M150 100 L350 200", // 4
                     "M450 250 L650 350", // 5
                     "M150 350 L350 250", // 6
                     "M450 200 L650 100", // 7
                   ][idx] || "M50 50 L100 100";

                   const color = segment.prediction.congestion_label === CongestionLabel.FREE_FLOW ? "#22c55e" :
                                 segment.prediction.congestion_label === CongestionLabel.SLOW ? "#eab308" :
                                 segment.prediction.congestion_label === CongestionLabel.HEAVY ? "#f97316" : "#ef4444";

                   return (
                     <g key={segment.request_id} className="cursor-pointer group">
                        <path 
                           d={pathData} 
                           className="stroke-[12] fill-none" 
                           stroke={color} 
                           strokeOpacity="0.2"
                           strokeLinecap="round"
                        />
                        <motion.path 
                           d={pathData} 
                           className="stroke-[6] fill-none" 
                           stroke={color} 
                           strokeLinecap="round"
                           initial={{ strokeDasharray: "1, 20" }}
                           animate={{ strokeDashoffset: -1000 }}
                           transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                        />
                        {/* Node Label */}
                        <foreignObject 
                          x={parseInt(pathData.split(' ')[1]) - 40} 
                          y={parseInt(pathData.split(' ')[2]) - 15} 
                          width="120" 
                          height="40"
                        >
                           <div className="flex flex-col">
                              <div className="text-[8px] bg-[#09090b]/80 border border-zinc-800 px-1 py-0.5 rounded text-zinc-400 w-fit backdrop-blur-sm">
                                 ID: {segment.location.segment_id.substring(0, 10)}
                              </div>
                           </div>
                        </foreignObject>
                     </g>
                   )
                })}
             </svg>
             
             {/* Map Controls Floating Overlay */}
             <div className="absolute bottom-6 right-6 flex flex-col gap-2">
                <div className="bg-zinc-900/90 border border-zinc-800 p-3 rounded-2xl flex flex-col gap-3 shadow-xl backdrop-blur-md">
                   <div className="flex items-center gap-3">
                      <div className="w-3 h-3 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.5)]" />
                      <span className="text-[10px] font-bold text-zinc-400">OPTIMAL</span>
                   </div>
                   <div className="flex items-center gap-3">
                      <div className="w-3 h-3 rounded-full bg-yellow-500 shadow-[0_0_8px_rgba(234,179,8,0.5)]" />
                      <span className="text-[10px] font-bold text-zinc-400">INCREASED LOAD</span>
                   </div>
                   <div className="flex items-center gap-3">
                      <div className="w-3 h-3 rounded-full bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.5)]" />
                      <span className="text-[10px] font-bold text-zinc-400">GRIDLOCK ALERT</span>
                   </div>
                </div>
             </div>

             <div className="absolute top-6 left-6 p-4 bg-zinc-900/90 border border-zinc-800 rounded-2xl shadow-xl backdrop-blur-md max-w-xs">
                <div className="flex items-center gap-2 mb-2">
                   <Wifi className="w-3.5 h-3.5 text-indigo-400" />
                   <span className="text-[10px] font-bold uppercase tracking-widest text-indigo-400">Global Feed</span>
                </div>
                <h3 className="text-sm font-bold truncate">Traffic Pulse NYC-MANHATTAN</h3>
                <p className="text-[11px] text-zinc-500 mt-1">Aggregated probe data from 12k vehicles. Anomaly detection active.</p>
                <div className="mt-3 grid grid-cols-2 gap-2">
                   <div className="bg-zinc-800/50 p-2 rounded-lg border border-zinc-700/50">
                      <div className="text-[8px] text-zinc-500 font-bold uppercase">PROBES</div>
                      <div className="text-xs font-mono">12.4k</div>
                   </div>
                   <div className="bg-zinc-800/50 p-2 rounded-lg border border-zinc-700/50">
                      <div className="text-[8px] text-zinc-500 font-bold uppercase">Uptime</div>
                      <div className="text-xs font-mono">99.98%</div>
                   </div>
                </div>
             </div>
          </div>
       </div>
    </div>
  );
}
