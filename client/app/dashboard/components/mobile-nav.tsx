"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import {
  BarChart3,
  Car,
  Cpu,
  Leaf,
  Menu,
  Sparkles,
  Newspaper,
  MessageSquare,
} from "lucide-react";
import { cn } from "@/lib/utils";

const features = [
  { name: "Demographic Analysis", icon: BarChart3, id: "demographic" },
  { name: "Traffic Analysis", icon: Car, id: "traffic" },
  { name: "Energy Consumption", icon: Cpu, id: "energy" },
  { name: "Overall Comparison", icon: Leaf, id: "environmental" },
  { name: "AI Insights", icon: Sparkles, id: "ai" },
  { name: "News", icon: Newspaper, id: "news" },
  { name: "Feedback", icon: MessageSquare, id: "feedback" },
];

interface MobileNavProps {
  setSelectedFeature: (featureId: string) => void;
  selectedFeature: string;
}

export function MobileNav({
  setSelectedFeature,
  selectedFeature,
}: MobileNavProps) {
  const [open, setOpen] = useState(false);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          className="md:hidden text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-slate-800"
        >
          <Menu size={20} />
        </Button>
      </SheetTrigger>
      <SheetContent
        side="left"
        className="w-64 bg-[#FEFEFE]/95 dark:bg-slate-900/95 backdrop-blur-sm text-gray-900 dark:text-gray-100 border-r border-gray-200/60 dark:border-slate-800/60 p-0"
      >
        <div className="p-5 border-b border-gray-200/60 dark:border-slate-800/60">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
            Menu
          </h2>
        </div>
        <nav className="space-y-1.5 p-4">
          {features.map((feature) => {
            const isActive = selectedFeature === feature.id;
            return (
              <Button
                key={feature.id}
                variant="ghost"
                className={cn(
                  "w-full justify-start transition-all duration-200 rounded-xl",
                  isActive
                    ? "bg-gradient-to-r from-teal-50 to-teal-50/50 dark:from-teal-950/40 dark:to-teal-950/20 text-teal-700 dark:text-teal-300 font-medium shadow-sm shadow-teal-500/10"
                    : "text-gray-700 dark:text-gray-300 hover:bg-gray-100/80 dark:hover:bg-slate-800/60 hover:text-teal-600 dark:hover:text-teal-400",
                )}
                onClick={() => {
                  setSelectedFeature(feature.id);
                  setOpen(false);
                }}
              >
                <feature.icon className="h-5 w-5 mr-3 flex-shrink-0" />
                <span className="text-sm">{feature.name}</span>
              </Button>
            );
          })}
        </nav>
      </SheetContent>
    </Sheet>
  );
}
