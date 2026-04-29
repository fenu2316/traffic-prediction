import React from 'react';
import { TrafficApiResponse, CongestionLabel } from '../types';
import { 
  TrendingUp, 
  TrendingDown, 
  Activity, 
  Clock, 
  MapPin, 
  AlertCircle,
  Zap,
  ArrowRight
} from 'lucide-react';
import { cn } from '../lib/utils';
import { motion } from 'motion/react';

interface DashboardProps {
  data: TrafficApiResponse[];
}

export default function Dashboard({ data }: DashboardProps) {
  const avgCongestion = Math.round(data.reduce((acc, curr) => acc + curr.prediction.congestion_score, 0) / data.length);
  const incidentsCount = data.reduce((acc, curr) => acc + curr.incidents.length, 0);

  return (
    <div className="p-8 space-y-8">
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Network Overview</h1>
          <p className="text-zinc-500 mt-1">Real-time ST-GNN spatial-temporal analysis across 8 active nodes.</p>
        </div>
        <div className="flex gap-2">
          <button className="px-4 py-2 bg-zinc-800 hover:bg-zinc-700 rounded-lg text-sm font-medium transition-colors">Export Report</button>
          <button className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 rounded-lg text-sm font-medium transition-colors shadow-lg shadow-indigo-500/20">System Wide Optimize</button>
        </div>
      </header>

      {/* Main Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard 
          label="Avg. Congestion" 
          value={`${avgCongestion}%`} 
          subValue="+4.2% from last hour" 
          icon={Activity} 
          trend="up" 
        />
        <StatCard 
          label="Active Incidents" 
          value={incidentsCount.toString()} 
          subValue={`${data.filter(d => d.incidents.length > 0).length} affected segments`} 
          icon={AlertCircle} 
          trend="neutral" 
          isWarning={incidentsCount > 0}
        />
        <StatCard 
          label="Avg. Speed" 
          value="42 km/h" 
          subValue="-12% vs historical" 
          icon={TrendingDown} 
          trend="down" 
        />
        <StatCard 
          label="Optimization Gain" 
          value="18m" 
          subValue="Aggregate travel time saved" 
          icon={Zap} 
          trend="up" 
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Active Segments List */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between mb-2">
            <h2 className="text-lg font-semibold flex items-center gap-2">
              <MapPin className="w-4 h-4 text-zinc-500" />
              Monitored Corridors
            </h2>
            <button className="text-xs text-indigo-400 hover:underline">View All</button>
          </div>
          
          <div className="bg-zinc-900/30 border border-zinc-800 rounded-2xl overflow-hidden divide-y divide-zinc-800">
            {data.map((segment, idx) => (
              <motion.div 
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.05 }}
                key={segment.request_id} 
                className="p-4 hover:bg-zinc-800/30 transition-colors cursor-pointer group"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className={cn(
                      "w-12 h-12 rounded-xl flex items-center justify-center font-bold text-xs uppercase shadow-sm border",
                      segment.prediction.congestion_label === CongestionLabel.FREE_FLOW && "bg-green-500/10 text-green-500 border-green-500/20",
                      segment.prediction.congestion_label === CongestionLabel.SLOW && "bg-yellow-500/10 text-yellow-500 border-yellow-500/20 text-[10px]",
                      segment.prediction.congestion_label === CongestionLabel.HEAVY && "bg-orange-500/10 text-orange-500 border-orange-500/20",
                      segment.prediction.congestion_label === CongestionLabel.GRIDLOCK && "bg-red-500/10 text-red-500 border-red-500/20",
                    )}>
                      {segment.prediction.predicted_speed_kmh}
                      <span className="text-[8px] ml-0.5">KM/H</span>
                    </div>
                    <div>
                      <div className="font-semibold text-sm group-hover:text-indigo-300 transition-colors">{segment.location.segment_id}</div>
                      <div className="text-[10px] text-zinc-500 uppercase tracking-widest flex items-center gap-2">
                        {segment.prediction.congestion_label.replace('_', ' ')}
                        <span className="w-1 h-1 rounded-full bg-zinc-700" />
                        ETA: {segment.prediction.travel_time_minutes}m
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-6">
                    <div className="hidden sm:flex flex-col items-end">
                       <span className="text-[10px] text-zinc-500 uppercase font-bold tracking-tighter">Confidence</span>
                       <div className="flex gap-0.5 mt-1">
                          {[1,2,3,4,5].map(i => (
                            <div key={i} className={cn("w-3 h-1 rounded-full", i <= 4 ? "bg-indigo-500" : "bg-zinc-800")} />
                          ))}
                       </div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-zinc-600 group-hover:text-white transition-colors group-hover:translate-x-1" />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Live Feed / Anomaly Panel */}
        <div className="space-y-4">
           <h2 className="text-lg font-semibold flex items-center gap-2 mb-2">
              <Activity className="w-4 h-4 text-zinc-500" />
              Predictive Alerts
            </h2>
            <div className="space-y-3">
              {data.filter(d => d.incidents.length > 0).map(d => (
                <div key={d.request_id + 'alert'} className="bg-red-500/5 border border-red-500/10 rounded-xl p-4">
                  <div className="flex items-start gap-3">
                    <div className="p-2 bg-red-500/20 rounded-lg">
                      <AlertCircle className="w-4 h-4 text-red-500" />
                    </div>
                    <div>
                      <div className="text-sm font-bold text-red-200">{d.incidents[0].type} Detected</div>
                      <p className="text-[11px] text-zinc-400 mt-1">{d.incidents[0].description}</p>
                      <div className="mt-3 flex items-center gap-2">
                        <span className="text-[10px] bg-red-500/20 text-red-400 px-1.5 py-0.5 rounded font-mono uppercase">Severity {d.incidents[0].severity}</span>
                        <span className="text-[10px] text-zinc-500">Node: {d.location.segment_id}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
              
              <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6 text-center">
                 <div className="w-12 h-12 bg-indigo-500/10 rounded-full flex items-center justify-center mx-auto mb-3">
                    <Clock className="w-6 h-6 text-indigo-400" />
                 </div>
                 <h3 className="text-sm font-bold">Upcoming: Evening Peak</h3>
                 <p className="text-[11px] text-zinc-500 mt-1">Expected buildup starting in 42 minutes. Confidence: 92%.</p>
                 <button className="mt-4 w-full py-2 bg-zinc-800 hover:bg-zinc-700 text-[10px] font-bold uppercase tracking-widest rounded-lg transition-colors">See Forecast</button>
              </div>
            </div>
        </div>
      </div>
    </div>
  );
}

function StatCard({ label, value, subValue, icon: Icon, trend, isWarning }: any) {
  return (
    <div className={cn(
      "p-6 rounded-2xl border transition-all duration-300",
      isWarning ? "bg-red-500/[0.03] border-red-500/20 shadow-lg shadow-red-500/5" : "bg-zinc-900/50 border-zinc-800 hover:border-zinc-700"
    )}>
      <div className="flex justify-between items-start mb-4">
        <div className={cn(
          "p-2 rounded-xl",
          isWarning ? "bg-red-500/20" : "bg-indigo-500/10"
        )}>
          <Icon className={cn("w-5 h-5", isWarning ? "text-red-500" : "text-indigo-400")} />
        </div>
        <div className={cn(
          "flex items-center gap-1 text-[10px] font-bold px-1.5 py-0.5 rounded-full",
          trend === 'up' ? "bg-emerald-500/10 text-emerald-500" : 
          trend === 'down' ? "bg-red-500/10 text-red-500" : "bg-zinc-800 text-zinc-400"
        )}>
          {trend === 'up' && <TrendingUp className="w-2.5 h-2.5" />}
          {trend === 'down' && <TrendingDown className="w-2.5 h-2.5" />}
          {trend === 'up' ? 'Increase' : trend === 'down' ? 'Decrease' : 'Stable'}
        </div>
      </div>
      <div className="text-2xl font-bold tracking-tight mb-1">{value}</div>
      <div className="text-[11px] font-medium text-zinc-500 uppercase tracking-wide">{label}</div>
      <div className="mt-4 h-[1px] w-full bg-zinc-800/50" />
      <p className="mt-3 text-[10px] text-zinc-500 truncate">{subValue}</p>
    </div>
  );
}
