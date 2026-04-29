import React, { useMemo } from 'react';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  AreaChart, 
  Area,
  BarChart,
  Bar,
  Cell
} from 'recharts';
import { generateHistoricalStats } from '../services/trafficService';
import { 
  Download, 
  Calendar, 
  Filter, 
  TrendingUp, 
  Clock, 
  Zap,
  Users
} from 'lucide-react';
import { cn } from '../lib/utils';

export default function FleetAnalytics() {
  const data = useMemo(() => generateHistoricalStats(), []);

  const totalCongestionHours = data.reduce((acc, curr) => acc + (curr.congestionIndex > 50 ? 1 : 0), 0);
  const avgDelay = Math.round(data.reduce((acc, curr) => acc + curr.delay, 0) / data.length);

  return (
    <div className="p-8 space-y-8 pb-20">
      <header className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 mb-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Fleet Analytics</h1>
          <p className="text-zinc-500 mt-1">Aggregated KPIs and historical bottleneck identification for high-density corridors.</p>
        </div>
        <div className="flex items-center gap-3">
           <button className="flex items-center gap-2 px-4 py-2 bg-zinc-900 border border-zinc-800 rounded-lg text-sm font-medium hover:bg-zinc-800 transition-all">
              <Calendar className="w-4 h-4" /> Last 30 Days
           </button>
           <button className="flex items-center gap-2 px-4 py-2 bg-zinc-900 border border-zinc-800 rounded-lg text-sm font-medium hover:bg-zinc-800 transition-all">
              <Download className="w-4 h-4 text-indigo-400" /> Export CSV
           </button>
        </div>
      </header>

      {/* KPI Ribbons */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <KPIBox 
          label="Total Delay (Hours)" 
          value="1,242" 
          change="-4.2%" 
          trend="down"
          icon={Clock} 
        />
        <KPIBox 
          label="Avg. Gridlock Period" 
          value="42m" 
          change="+1.5%" 
          trend="up"
          icon={TrendingUp} 
        />
        <KPIBox 
          label="Fuel Waste Index" 
          value="12.4" 
          change="-8.1%" 
          trend="down"
          icon={Zap} 
        />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-8 mt-8">
        {/* Main Chart */}
        <div className="bg-zinc-900/50 border border-zinc-800 rounded-3xl p-8 flex flex-col h-[400px]">
           <div className="flex items-center justify-between mb-8">
              <div>
                 <h3 className="text-lg font-bold">24-Hour Congestion Pattern</h3>
                 <p className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest mt-1">Spatio-temporal average across NYC Node</p>
              </div>
              <div className="flex items-center gap-4">
                 <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-indigo-500 shadow-[0_0_8px_rgba(99,102,241,0.5)]" />
                    <span className="text-[10px] font-bold text-zinc-400 uppercase">Congestion Index</span>
                 </div>
              </div>
           </div>
           
           <div className="flex-1 w-full min-h-0">
             <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={data}>
                   <defs>
                      <linearGradient id="colorIdx" x1="0" y1="0" x2="0" y2="1">
                         <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3}/>
                         <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                      </linearGradient>
                   </defs>
                   <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" vertical={false} />
                   <XAxis 
                      dataKey="time" 
                      stroke="#4b5563" 
                      fontSize={10} 
                      axisLine={false} 
                      tickLine={false} 
                      minTickGap={20}
                   />
                   <YAxis 
                      stroke="#4b5563" 
                      fontSize={10} 
                      axisLine={false} 
                      tickLine={false} 
                   />
                   <Tooltip 
                      contentStyle={{ backgroundColor: '#09090b', borderColor: '#1f2937', borderRadius: '12px', fontSize: '10px' }}
                      itemStyle={{ color: '#6366f1' }}
                   />
                   <Area 
                      type="monotone" 
                      dataKey="congestionIndex" 
                      stroke="#6366f1" 
                      strokeWidth={3} 
                      fillOpacity={1} 
                      fill="url(#colorIdx)" 
                   />
                </AreaChart>
             </ResponsiveContainer>
           </div>
        </div>

        {/* Delay Stats */}
        <div className="bg-zinc-900/50 border border-zinc-800 rounded-3xl p-8 flex flex-col h-[400px]">
           <div className="flex items-center justify-between mb-8">
              <div>
                 <h3 className="text-lg font-bold">Delay Distribution</h3>
                 <p className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest mt-1">Average minutes per segment per hour</p>
              </div>
              <button className="text-[10px] font-bold text-indigo-400 uppercase tracking-widest hover:underline">Adjust Granularity</button>
           </div>
           
           <div className="flex-1 w-full min-h-0">
             <ResponsiveContainer width="100%" height="100%">
                <BarChart data={data.slice(6, 20)}>
                   <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" vertical={false} />
                   <XAxis 
                      dataKey="time" 
                      stroke="#4b5563" 
                      fontSize={10} 
                      axisLine={false} 
                      tickLine={false} 
                   />
                   <YAxis 
                      stroke="#4b5563" 
                      fontSize={10} 
                      axisLine={false} 
                      tickLine={false} 
                   />
                   <Tooltip 
                      contentStyle={{ backgroundColor: '#09090b', borderColor: '#1f2937', borderRadius: '12px', fontSize: '10px' }}
                   />
                   <Bar dataKey="delay" radius={[4, 4, 0, 0]}>
                      {data.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.delay > 20 ? '#ef4444' : '#6366f1'} opacity={0.8} />
                      ))}
                   </Bar>
                </BarChart>
             </ResponsiveContainer>
           </div>
        </div>
      </div>

      {/* Corridor Insights */}
      <div className="bg-zinc-900/30 border border-zinc-800 rounded-3xl p-8 overflow-hidden">
         <h3 className="text-lg font-bold mb-6">Corridor Performance Matrix</h3>
         <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
               <thead className="border-b border-zinc-800">
                  <tr className="text-zinc-500 uppercase text-[10px] font-bold tracking-widest">
                     <th className="pb-4">Segment Name</th>
                     <th className="pb-4">Avg. Daily Delay</th>
                     <th className="pb-4">Trend (7d)</th>
                     <th className="pb-4">Incident Rate</th>
                     <th className="pb-4">Optimality Score</th>
                  </tr>
               </thead>
               <tbody className="divide-y divide-zinc-800/50">
                  {[
                    { name: 'Broadway Expansion', delay: '14m', trend: '+2%', rate: 'Low', score: 94 },
                    { name: 'FDR Drive Tunnel', delay: '28m', trend: '-12%', rate: 'Medium', score: 72 },
                    { name: 'Queensboro Inbound', delay: '42m', trend: '+18%', rate: 'High', score: 45 },
                    { name: 'Lincoln South', delay: '12m', trend: '-4%', rate: 'Low', score: 98 },
                  ].map(c => (
                    <tr key={c.name} className="hover:bg-zinc-800/20 group transition-colors">
                       <td className="py-4 font-medium group-hover:text-indigo-400 transition-colors uppercase tracking-tight text-xs">{c.name}</td>
                       <td className="py-4 font-mono">{c.delay}</td>
                       <td className={cn("py-4 text-xs font-bold", c.trend.startsWith('+') ? "text-red-400" : "text-emerald-400")}>{c.trend}</td>
                       <td className="py-4">
                          <span className={cn(
                            "px-2 py-0.5 rounded-full text-[10px] font-bold uppercase",
                            c.rate === 'Low' ? "bg-emerald-500/10 text-emerald-500" : 
                            c.rate === 'Medium' ? "bg-orange-500/10 text-orange-500" : "bg-red-500/10 text-red-500"
                          )}>{c.rate}</span>
                       </td>
                       <td className="py-4">
                          <div className="flex items-center gap-3">
                             <div className="flex-1 max-w-[80px] h-1.5 bg-zinc-800 rounded-full overflow-hidden">
                                <div className="h-full bg-indigo-500" style={{ width: `${c.score}%` }} />
                             </div>
                             <span className="text-[10px] font-bold font-mono">{c.score}</span>
                          </div>
                       </td>
                    </tr>
                  ))}
               </tbody>
            </table>
         </div>
      </div>
    </div>
  );
}

function KPIBox({ label, value, change, trend, icon: Icon }: any) {
  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 hover:border-zinc-700 transition-all group overflow-hidden relative">
       <div className="flex justify-between items-start mb-4 relative z-10">
          <div className="p-2 bg-indigo-500/10 rounded-xl group-hover:bg-indigo-500 group-hover:text-white transition-all duration-300">
             <Icon className="w-5 h-5 text-indigo-400 group-hover:text-white transition-colors" />
          </div>
          <div className={cn(
            "text-[10px] font-bold px-1.5 py-0.5 rounded-full",
            trend === 'down' ? "bg-emerald-500/10 text-emerald-500" : "bg-red-500/10 text-red-500"
          )}>{change}</div>
       </div>
       <div className="text-3xl font-bold tracking-tight mb-1 relative z-10">{value}</div>
       <div className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest relative z-10">{label}</div>
       
       {/* Background accent */}
       <div className="absolute -right-4 -bottom-4 w-24 h-24 bg-indigo-500/5 rounded-full group-hover:bg-indigo-500/10 transition-colors duration-500" />
    </div>
  );
}
