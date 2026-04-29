/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  LayoutDashboard, 
  Map as MapIcon, 
  Route, 
  AlertTriangle, 
  BarChart3, 
  Settings, 
  ChevronRight,
  ShieldCheck,
  Search,
  Bell,
  User,
  Zap
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from './lib/utils';
import { Tier, TrafficApiResponse } from './types';
import Dashboard from './components/Dashboard';
import PredictiveMap from './components/PredictiveMap';
import RouteOptimizer from './components/RouteOptimizer';
import IncidentManager from './components/IncidentManager';
import FleetAnalytics from './components/FleetAnalytics';
import ChatAssistant from './components/ChatAssistant';
import { generateMockTrafficData } from './services/trafficService';

type View = 'dashboard' | 'map' | 'routes' | 'incidents' | 'analytics' | 'settings';

export default function App() {
  const [activeView, setActiveView] = useState<View>('dashboard');
  const [tier, setTier] = useState<Tier>(Tier.ENTERPRISE); // Defaulting to Enterprise for Demo
  const [trafficData, setTrafficData] = useState<TrafficApiResponse[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Initial data load
    const initialData = Array.from({ length: 8 }, () => generateMockTrafficData());
    setTrafficData(initialData);
    setLoading(false);

    // Live update simulation
    const interval = setInterval(() => {
      setTrafficData(prev => {
        const newData = [...prev];
        const indexToReplace = Math.floor(Math.random() * newData.length);
        newData[indexToReplace] = generateMockTrafficData(newData[indexToReplace].location.segment_id);
        return newData;
      });
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'map', label: 'Live Network', icon: MapIcon },
    { id: 'routes', label: 'Route Optimizer', icon: Route },
    { id: 'incidents', label: 'Incident Desk', icon: AlertTriangle, badge: trafficData.reduce((acc, curr) => acc + curr.incidents.length, 0) },
    { id: 'analytics', label: 'Fleet Analytics', icon: BarChart3 },
  ];

  return (
    <div className="flex h-screen bg-[#09090b] text-zinc-100 font-sans selection:bg-indigo-500/30 overflow-hidden">
      {/* Sidebar */}
      <aside className="w-64 border-r border-zinc-800 flex flex-col bg-[#09090b] z-20">
        <div className="p-6 flex items-center gap-3">
          <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center shadow-lg shadow-indigo-500/20">
            <Zap className="w-5 h-5 text-white fill-white" />
          </div>
          <span className="font-bold text-lg tracking-tight font-sans">OptiTraff AI</span>
        </div>

        <nav className="flex-1 px-4 space-y-1">
          <div className="mb-4 px-2">
            <div className="text-[10px] uppercase tracking-wider text-zinc-500 font-bold mb-2">Main Controls</div>
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveView(item.id as View)}
                className={cn(
                  "w-full flex items-center justify-between px-3 py-2 rounded-md transition-all duration-200 group text-sm",
                  activeView === item.id 
                    ? "bg-zinc-800 text-white shadow-sm" 
                    : "text-zinc-500 hover:text-white hover:bg-zinc-800/50"
                )}
              >
                <div className="flex items-center gap-3">
                  <item.icon className={cn("w-4 h-4", activeView === item.id ? "text-indigo-400" : "group-hover:text-indigo-400")} />
                  <span>{item.label}</span>
                </div>
                {item.badge ? (
                  <span className="bg-red-500/10 text-red-500 text-[10px] px-1.5 py-0.5 rounded-full font-bold border border-red-500/20">
                    {item.badge}
                  </span>
                ) : (
                   <ChevronRight className={cn("w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity", activeView === item.id && "opacity-100")} />
                )}
              </button>
            ))}
          </div>

          <div className="mt-8 px-2">
            <div className="text-[10px] uppercase tracking-wider text-zinc-500 font-bold mb-2">Account & Tier</div>
            <div className="bg-zinc-900/50 border border-zinc-800 rounded-lg p-3 mb-4">
              <div className="flex items-center gap-2 mb-2">
                <ShieldCheck className="w-3.5 h-3.5 text-indigo-400" />
                <span className="text-xs font-medium uppercase tracking-wide">{tier} Plan</span>
              </div>
              <div className="w-full h-1 bg-zinc-800 rounded-full overflow-hidden">
                <div className="h-full bg-indigo-500 w-3/4" />
              </div>
              <div className="flex justify-between mt-2 text-[10px] text-zinc-500">
                <span>Usage: 75%</span>
                <button className="text-indigo-400 hover:underline">Upgrade</button>
              </div>
            </div>
            
            <button
              onClick={() => setActiveView('settings')}
              className={cn(
                "w-full flex items-center gap-3 px-3 py-2 rounded-md transition-all duration-200 text-sm",
                activeView === 'settings' ? "bg-zinc-800 text-white" : "text-zinc-500 hover:text-white hover:bg-zinc-800/50"
              )}
            >
              <Settings className="w-4 h-4" />
              <span>Settings</span>
            </button>
          </div>
        </nav>

        <div className="p-4 border-t border-zinc-800">
          <div className="flex items-center gap-3 px-2 py-2">
            <div className="w-8 h-8 rounded-full bg-indigo-500/20 border border-indigo-500/30 flex items-center justify-center overflow-hidden">
               <User className="w-4 h-4 text-indigo-400" />
            </div>
            <div className="flex flex-col min-w-0">
              <span className="text-xs font-semibold truncate leading-tight">Admin Console</span>
              <span className="text-[10px] text-zinc-500 truncate">Enterprise Node: NYC-01</span>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0 relative">
        {/* Top Bar */}
        <header className="h-16 border-b border-zinc-800 flex items-center justify-between px-8 bg-[#09090b]/80 backdrop-blur-md z-10">
          <div className="flex items-center gap-4 flex-1 max-w-md">
            <div className="relative w-full group">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500 group-focus-within:text-indigo-400 transition-colors" />
              <input 
                placeholder="Search road segments, routes, or fleets..."
                className="w-full bg-zinc-900 border border-zinc-800 rounded-full py-1.5 pl-10 pr-4 text-sm focus:outline-none focus:border-indigo-500/50 focus:ring-1 focus:ring-indigo-500/20 transition-all placeholder:text-zinc-600"
              />
            </div>
          </div>
          
          <div className="flex items-center gap-4">
             <div className="hidden md:flex flex-col items-end mr-4">
                <span className="text-[10px] text-zinc-500 uppercase tracking-widest font-bold">Local Time</span>
                <span className="text-sm font-mono">{new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
             </div>
             
             <button className="p-2 text-zinc-400 hover:text-white hover:bg-zinc-800 rounded-full transition-colors relative">
                <Bell className="w-5 h-5" />
                <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-[#09090b]" />
             </button>
             
             <div className="h-4 w-px bg-zinc-800 mx-2" />
             
             <div className="flex items-center gap-2 bg-zinc-900 rounded-full px-3 py-1.5 border border-zinc-800">
                <div className="w-1.5 h-1.5 bg-green-500 rounded-full shadow-[0_0_8px_rgba(34,197,94,0.5)] animate-pulse" />
                <span className="text-[10px] font-bold uppercase tracking-widest">System Online</span>
             </div>
          </div>
        </header>

        <div className="flex-1 overflow-auto bg-[#0c0c0e]">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeView}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3, ease: [0.23, 1, 0.32, 1] }}
              className="h-full"
            >
              {activeView === 'dashboard' && <Dashboard data={trafficData} />}
              {activeView === 'map' && <PredictiveMap data={trafficData} />}
              {activeView === 'routes' && <RouteOptimizer />}
              {activeView === 'incidents' && <IncidentManager data={trafficData} />}
              {activeView === 'analytics' && <FleetAnalytics />}
              {activeView === 'settings' && (
                <div className="p-12 flex flex-col items-center justify-center text-center h-full max-w-2xl mx-auto">
                    <Settings className="w-12 h-12 text-zinc-700 mb-4" />
                    <h2 className="text-2xl font-bold mb-2">System Settings</h2>
                    <p className="text-zinc-500 mb-8">Manage your API integrations, webhook endpoints, and customized ML model parameters here.</p>
                    <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-4">
                       {['API Management', 'User Access', 'Notification Channels', 'Data Masking'].map(item => (
                         <div key={item} className="p-4 border border-zinc-800 rounded-xl bg-zinc-900/50 text-left hover:border-zinc-700 transition-colors cursor-pointer capitalize">
                            <span className="font-medium">{item}</span>
                         </div>
                       ))}
                    </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
        
        <ChatAssistant />
      </main>
    </div>
  );
}

