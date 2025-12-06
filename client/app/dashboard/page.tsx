"use client";

import { useState, useEffect } from "react";
import { useTheme } from "next-themes";
import { Sidebar } from "./components/sidebar";
import TrafficMap from "./components/traffic-analysis";
import { EnergyConsumption } from "./components/energy-consumption";
import RadarGraphs from "./components/RadarGraphs";
import { UserNav } from "./components/user-nav";
import { MobileNav } from "./components/mobile-nav";
import NewsPage from "./components/NewsPage";
import DemographicAnalysis from "./components/demographic-analysis";
import Insights from "./components/Ai_insights";
import Feedback from "./components/Feedback";
import demographicData from "../../../server/Backend/population_data.json";

export default function Dashboard() {
  const [selectedFeature, setSelectedFeature] = useState("demographic");
  const { theme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    // Override body background for dashboard
    document.body.style.background = theme === 'dark' ? 'rgb(15, 23, 42)' : 'rgb(250, 248, 240)';
    return () => {
      // Reset body background when leaving dashboard
      document.body.style.background = '';
    };
  }, [theme]);

  const renderFeature = () => {
    switch (selectedFeature) {
      case "demographic":
        return <DemographicAnalysis demographicData={demographicData} />;
      case "traffic":
        return <TrafficMap />;
      case "energy":
        return <EnergyConsumption />;
      case "environmental":
        return <RadarGraphs />;
      case "ai":
        return <Insights />;
      case "news":
        return <NewsPage />;
      case "feedback":
        return <Feedback />;
      default:
        return null;
    }
  };

  if (!mounted) {
    return null;
  }

  return (
    <div 
      data-dashboard 
      className="flex h-screen bg-[#FAF8F0] dark:bg-slate-900 text-gray-900 dark:text-gray-100 transition-colors duration-300"
    >
      <Sidebar setSelectedFeature={setSelectedFeature} selectedFeature={selectedFeature} />
      <div className="flex-1 flex flex-col overflow-hidden">
        <header className="flex justify-between items-center p-5 md:p-7 bg-[#FEFEFE]/95 dark:bg-slate-800/95 backdrop-blur-sm border-b border-gray-200/60 dark:border-slate-700/60">
          <h1 className="text-2xl md:text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-teal-600 to-teal-700 dark:from-teal-400 dark:to-teal-500">
            अroha
          </h1>
          <div className="flex items-center space-x-3 md:space-x-4">
            <MobileNav setSelectedFeature={setSelectedFeature} selectedFeature={selectedFeature} />
            <UserNav />
          </div>
        </header>
        <main className="flex-1 overflow-x-hidden overflow-y-auto p-5 md:p-7 bg-[#FAF8F0] dark:bg-slate-900 transition-colors duration-300">
          <div className="max-w-7xl mx-auto">{renderFeature()}</div>
        </main>
      </div>
    </div>
  );
}
