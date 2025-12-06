"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { cn } from "@/lib/utils";
import {
  BarChart3,
  Car,
  ChevronRight,
  Cpu,
  Leaf,
  Menu,
  Sparkles,
  Newspaper,
  MessageSquare,
} from "lucide-react";

const features = [
  { name: "Demographic Analysis", icon: BarChart3, id: "demographic" },
  { name: "Traffic Analysis", icon: Car, id: "traffic" },
  { name: "Energy Consumption", icon: Cpu, id: "energy" },
  { name: "Overall Comparison", icon: Leaf, id: "environmental" },
  { name: "AI Insights", icon: Sparkles, id: "ai" },
  { name: "News", icon: Newspaper, id: "news" },
  { name: "Feedback", icon: MessageSquare, id: "feedback" },
];

interface SidebarProps {
  setSelectedFeature: (featureId: string) => void;
  selectedFeature: string;
}

export function Sidebar({ setSelectedFeature, selectedFeature }: SidebarProps) {
  const [isCollapsed, setIsCollapsed] = useState(false);

  return (
    <div
      className={cn(
        "hidden md:flex flex-col bg-[#FEFEFE]/95 dark:bg-slate-900/95 backdrop-blur-sm border-r border-gray-200/60 dark:border-slate-800/60 text-gray-900 dark:text-gray-100 transition-all duration-300 ease-in-out",
        isCollapsed ? "w-16" : "w-64",
      )}
    >
      <div className="flex items-center justify-between p-5 border-b border-gray-200/60 dark:border-slate-800/60">
        {!isCollapsed && (
          <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
            Menu
          </h2>
        )}
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="text-gray-600 dark:text-gray-400 hover:bg-gray-100/80 dark:hover:bg-slate-800/80 hover:text-gray-900 dark:hover:text-gray-100 rounded-xl"
        >
          {isCollapsed ? <ChevronRight size={20} /> : <Menu size={20} />}
        </Button>
      </div>
      <ScrollArea className="flex-1">
        <nav className="space-y-1.5 p-4">
          {features.map((feature) => {
            const isActive = selectedFeature === feature.id;
            return (
              <Button
                key={feature.id}
                variant="ghost"
                className={cn(
                  "w-full justify-start transition-all duration-200 rounded-xl",
                  isCollapsed ? "px-2" : "px-4",
                  isActive
                    ? "bg-gradient-to-r from-teal-50 to-teal-50/50 dark:from-teal-950/40 dark:to-teal-950/20 text-teal-700 dark:text-teal-300 font-medium shadow-sm shadow-teal-500/10"
                    : "text-gray-700 dark:text-gray-300 hover:bg-gray-100/80 dark:hover:bg-slate-800/60 hover:text-teal-600 dark:hover:text-teal-400",
                )}
                onClick={() => setSelectedFeature(feature.id)}
              >
                <feature.icon
                  className={cn(
                    "h-5 w-5 flex-shrink-0",
                    isCollapsed ? "mr-0" : "mr-3",
                  )}
                />
                {!isCollapsed && <span className="text-sm">{feature.name}</span>}
              </Button>
            );
          })}
        </nav>
      </ScrollArea>
    </div>
  );
}
