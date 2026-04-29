import React from 'react';
import { TrafficApiResponse } from '../types';
import { 
  AlertTriangle, 
  MapPin, 
  Clock, 
  ShieldAlert, 
  ExternalLink,
  Filter,
  CheckCircle2,
  Construction,
  Car
} from 'lucide-react';
import { cn } from '../lib/utils';
import { motion } from 'motion/react';

interface IncidentManagerProps {
  data: TrafficApiResponse[];
}

export default function IncidentManager({ data }: IncidentManagerProps) {
  const incidents = data.flatMap(d => d.incidents.map(i => ({ ...i, segment_id: d.location.segment_id })));

  return (
    <div className="p-8 h-full flex flex-col">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Incident Desk</h1>
          <p className="text-zinc-500 mt-1">Real-time classification and clearance forecasting for all network anomalies.</p>
        </div>
        <div className="flex items-center gap-2">
          <div className="bg-zinc-900 border border-zinc-800 rounded-lg px-3 py-2 flex items-center gap-3">
             <Filter className="w-4 h-4 text-zinc-500" />
             <span className="text-sm font-medium">All Types</span>
          </div>
          <button className="px-4 py-2 bg-zinc-800 hover:bg-zinc-700 rounded-lg text-sm font-medium transition-colors">History</button>
        </div>
      </header>

      {incidents.length === 0 ? (
        <div className="flex-1 flex flex-col items-center justify-center text-center">
           <div className="w-16 h-16 bg-emerald-500/10 rounded-full flex items-center justify-center mb-4">
              <CheckCircle2 className="w-8 h-8 text-emerald-500" />
           </div>
           <h2 className="text-xl font-bold">Network Clear</h2>
           <p className="text-zinc-500 text-sm max-w-xs mt-2">No active incidents detected across the monitored segments.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {incidents.map((incident, idx) => (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: idx * 0.1 }}
              key={idx}
              className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 relative group overflow-hidden border-l-4 border-l-red-500"
            >
               <div className="flex justify-between items-start mb-6">
                  <div className="p-3 bg-red-500/10 rounded-xl">
                     {incident.type === 'Construction' ? <Construction className="w-6 h-6 text-red-500" /> : <ShieldAlert className="w-6 h-6 text-red-500" />}
                  </div>
                  <div className="text-right">
                     <div className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Est. Clearance</div>
                     <div className="text-lg font-bold text-red-500">{incident.eta_clear_minutes}m</div>
                  </div>
               </div>

               <h3 className="text-xl font-bold text-zinc-100 flex items-center gap-2 mb-1">
                  {incident.type}
                  {incident.severity >= 4 && <span className="text-[8px] bg-red-500 text-white px-1.5 py-0.5 rounded uppercase font-bold tracking-tighter">Critical</span>}
               </h3>
               
               <div className="flex items-center gap-2 text-zinc-500 text-xs mb-4">
                  <MapPin className="w-3 h-3" />
                  {incident.segment_id}
               </div>

               <p className="text-sm text-zinc-400 mb-6 line-clamp-2">
                  {incident.description}
               </p>

               <div className="space-y-3">
                  <div className="flex items-center justify-between text-xs">
                     <span className="text-zinc-500 flex items-center gap-2">
                        <Clock className="w-3.5 h-3.5" /> Discovery
                     </span>
                     <span className="font-mono">{new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                  </div>
                  <div className="flex items-center justify-between text-xs">
                     <span className="text-zinc-500 flex items-center gap-2">
                        <Car className="w-3.5 h-3.5" /> Delay Impact
                     </span>
                     <span className="font-bold text-orange-400">+12 min</span>
                  </div>
               </div>

               <div className="mt-6 flex gap-2">
                  <button className="flex-1 py-2 bg-zinc-800 hover:bg-zinc-700 rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-2">
                     <ExternalLink className="w-3 h-3" /> Source Feed
                  </button>
                  <button className="flex-1 py-2 bg-indigo-600 hover:bg-indigo-500 rounded-lg text-xs font-bold transition-all">
                     Reroute Fleet
                  </button>
               </div>
            </motion.div>
          ))}
          
          {/* Active Work Zones (Placeholder if no other incidents) */}
          <div className="bg-zinc-900/50 border border-zinc-800 border-dashed rounded-2xl p-6 flex flex-col items-center justify-center text-center opacity-70 group hover:opacity-100 transition-opacity">
             <Construction className="w-8 h-8 text-zinc-700 mb-2 group-hover:text-indigo-400" />
             <h4 className="text-sm font-bold">Planned Roadwork</h4>
             <p className="text-[10px] text-zinc-500 mt-1 uppercase font-bold">System Calendar synced</p>
          </div>
        </div>
      )}
    </div>
  );
}
