"use client";

import { GlassCard } from "@/components/ui/glass-card";
import dynamic from "next/dynamic";
import { 
  CloudRain, 
  AlertTriangle, 
  Droplets,
  Activity 
} from "lucide-react";

// Dynamic import for Map to avoid SSR issues
const CityMap = dynamic(() => import("@/components/CityMap"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full flex items-center justify-center bg-brand-dark/50 text-gray-500 animate-pulse">
      Initializing GIS Engine...
    </div>
  )
});

export default function DashboardPage() {
  return (
    <div className="flex flex-col h-[calc(100vh-2rem)] gap-4">
      {/* Top Stats Row */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 flex-none">
        <GlassCard>
            <div className="flex justify-between items-start">
                <div>
                    <h3 className="text-gray-400 text-xs font-semibold uppercase tracking-wider">Flood Risk</h3>
                    <div className="mt-1 text-2xl font-bold text-risk-high drop-shadow-[0_0_8px_rgba(239,68,68,0.5)]">High</div>
                </div>
                <AlertTriangle className="text-risk-high h-5 w-5" />
            </div>
            <div className="mt-2 text-xs text-gray-500">Yamuna Vihar Sector 4</div>
        </GlassCard>

        <GlassCard>
            <div className="flex justify-between items-start">
                <div>
                     <h3 className="text-gray-400 text-xs font-semibold uppercase tracking-wider">Critical Zones</h3>
                    <div className="mt-1 text-2xl font-bold text-white">12</div>
                </div>
                <Activity className="text-white h-5 w-5" />
            </div>
            <div className="mt-2 text-xs text-gray-500">Requires Deployment</div>
        </GlassCard>

         <GlassCard>
             <div className="flex justify-between items-start">
                <div>
                    <h3 className="text-gray-400 text-xs font-semibold uppercase tracking-wider">Predicted Rainfall</h3>
                    <div className="mt-1 text-2xl font-bold text-brand-accent drop-shadow-[0_0_8px_rgba(56,189,248,0.5)]">50 mm/hr</div>
                </div>
                <CloudRain className="text-brand-accent h-5 w-5" />
            </div>
            <div className="mt-2 text-xs text-gray-500">Monsoon Level • Heavy</div>
        </GlassCard>

        <GlassCard>
            <div className="flex justify-between items-start">
                <div>
                    <h3 className="text-gray-400 text-xs font-semibold uppercase tracking-wider">Water Logging</h3>
                    <div className="mt-1 text-2xl font-bold text-risk-moderate">7 Areas</div>
                </div>
                <Droplets className="text-risk-moderate h-5 w-5" />
            </div>
            <div className="mt-2 text-xs text-gray-500">Drainage Capacity: 85%</div>
        </GlassCard>
      </div>

      {/* Main Map Area */}
      <div className="flex-1 min-h-0 grid grid-cols-1 lg:grid-cols-4 gap-4">
        <div className="lg:col-span-3 h-full rounded-2xl overflow-hidden border border-white/10 relative group bg-black/20">
            <div className="absolute inset-0 z-0">
                 <CityMap />
            </div>
            
            {/* Map Overlay Header */}
            <div className="absolute top-4 left-4 z-10">
                <div className="bg-black/60 backdrop-blur-md border border-white/10 px-3 py-1.5 rounded-lg flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse shadow-[0_0_8px_#ef4444]" />
                    <span className="text-xs font-medium text-white">Live Operations View</span>
                </div>
            </div>
        </div>
        
        {/* Right Sidebar / Feed */}
        <div className="lg:col-span-1 h-full flex flex-col gap-4 min-h-0">
           <GlassCard className="flex-1 flex flex-col min-h-0" variant="panel">
              <h3 className="font-semibold text-sm text-gray-200 border-b border-white/5 pb-3 mb-4 flex items-center justify-between">
                <span>Responsibility Dashboard</span>
                <span className="text-[10px] bg-white/5 px-2 py-0.5 rounded text-gray-400">Live</span>
              </h3>
              
              <div className="space-y-3 overflow-y-auto pr-2 custom-scrollbar flex-1">
                  {/* Item 1 */}
                  <div className="bg-risk-critical/10 border border-risk-critical/20 p-3 rounded-lg relative overflow-hidden group hover:border-risk-critical/40 transition-colors">
                    <div className="flex justify-between items-start relative z-10">
                        <div>
                            <div className="text-risk-critical font-bold text-sm flex items-center gap-2">
                                PWD. Delayed!
                                <span className="flex h-1.5 w-1.5 rounded-full bg-risk-critical animate-ping" />
                            </div>
                            <div className="text-xs text-gray-400 mt-1">Pump repair at Ward 12</div>
                        </div>
                        <div className="text-risk-critical font-mono text-lg font-bold">- 45m</div>
                    </div>
                  </div>

                   {/* Item 2 */}
                   <div className="bg-risk-low/10 border border-risk-low/20 p-3 rounded-lg flex justify-between items-center group hover:border-risk-low/40 transition-colors">
                    <div>
                        <div className="text-risk-low font-bold text-sm">DJB Responding</div>
                        <div className="text-xs text-gray-400 mt-1">Clear Drains Haiderpur</div>
                    </div>
                    <div className="text-risk-low font-mono text-lg font-bold">+ 10m</div>
                  </div>

                  {/* Item 3 */}
                   <div className="bg-risk-moderate/10 border border-risk-moderate/20 p-3 rounded-lg flex justify-between items-center group hover:border-risk-moderate/40 transition-colors">
                    <div>
                        <div className="text-risk-moderate font-bold text-sm">NDMC Task Active</div>
                        <div className="text-xs text-gray-400 mt-1">Deploy Pumps CK Area</div>
                    </div>
                    <div className="text-risk-moderate font-mono text-lg font-bold">On Time</div>
                  </div>
              </div>
           </GlassCard>
        </div>
      </div>
    </div>
  );
}
