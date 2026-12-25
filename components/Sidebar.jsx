"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  BarChart3,
  Menu,
  X,
  Map as MapIcon,
  Activity,
  ShieldAlert,
  Layers
} from "lucide-react";

// MOCS Navigation Items
const navigation = [
  {
    name: "Overview",
    href: "/",
    icon: BarChart3,
    description: "City operations dashboard",
  },
  {
    name: "Operations Map",
    href: "/map",
    icon: MapIcon,
    description: "Real-time GIS view",
  },
  {
    name: "Risk Analytics",
    href: "/analytics",
    icon: Activity,
    description: "Predictive flood models",
  },
  {
    name: "Alerts & Tasks",
    href: "/alerts",
    icon: ShieldAlert,
    description: "Emergency response feed",
  },
  {
    name: "Simulations",
    href: "/simulations",
    icon: Layers,
    description: "Intervention planning",
  },
];

const Sidebar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  return (
    <>
      <Button
        variant="outline"
        size="icon"
        className="fixed top-4 left-4 z-50 lg:hidden border-white/20 bg-black/50 backdrop-blur-md text-white"
        onClick={() => setIsOpen(!isOpen)}
      >
        {isOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
      </Button>

      <div
        className={cn(
          "fixed inset-y-0 left-0 z-40 w-72 h-screen transform transition-transform duration-300 ease-in-out lg:translate-x-0",
          isOpen ? "translate-x-0" : "-translate-x-full",
          "glass-panel border-r border-white/5"
        )}
      >
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="p-6 border-b border-white/5">
            <div className="flex items-center space-x-3">
              <div className="h-10 w-10 bg-gradient-to-br from-brand-accent to-blue-600 rounded-lg flex items-center justify-center shadow-lg shadow-blue-500/20">
                <Activity className="text-white h-6 w-6" />
              </div>
              <div>
                <h1 className="text-lg font-bold text-white tracking-wide">
                  MOCS
                </h1>
                <p className="text-[10px] text-blue-200 uppercase tracking-wider font-semibold">
                  Control System
                </p>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex-1 p-4 space-y-2">
            {navigation.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className={cn(
                    "flex items-center gap-3 p-3 rounded-xl transition-all duration-200 group relative overflow-hidden",
                    isActive
                      ? "bg-brand-accent/10 text-brand-accent shadow-[0_0_20px_rgba(56,189,248,0.15)] border border-brand-accent/20"
                      : "text-gray-400 hover:bg-white/5 hover:text-white border border-transparent"
                  )}
                >
                  <item.icon
                    className={cn(
                      "h-5 w-5 shrink-0 transition-colors",
                      isActive ? "text-brand-accent" : "text-gray-500 group-hover:text-white"
                    )}
                  />
                  <div className="flex flex-col">
                    <span className={cn("font-medium text-sm", isActive ? "text-white" : "text-gray-300 group-hover:text-white")}>
                      {item.name}
                    </span>
                    <span className="text-[10px] text-gray-500 group-hover:text-gray-400">
                      {item.description}
                    </span>
                  </div>

                  {isActive && (
                    <div className="absolute right-0 top-1/2 -translate-y-1/2 w-1 h-8 bg-brand-accent rounded-l-full shadow-[0_0_10px_#38bdf8]" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Footer */}
          <div className="p-4 border-t border-white/5 bg-black/20">
            <div className="flex items-center space-x-2 text-xs text-gray-500">
              <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              <span>System Operational</span>
            </div>
          </div>
        </div>
      </div>

      {isOpen && (
        <div
          className="fixed inset-0 z-30 bg-black/80 backdrop-blur-sm lg:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}
    </>
  );
};

export default Sidebar;
