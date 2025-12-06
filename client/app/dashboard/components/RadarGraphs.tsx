"use client";

import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Search, BarChart3, Loader2, X } from "lucide-react";
import { chartColors, barChartColors } from "./chart-colors";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  CartesianGrid,
} from "recharts";

interface RadarData {
  theta: string;
  actual: number;
  predicted: number;
}

const regions = [
  "Alibaug", "Ambarnath", "Andheri East", "Andheri West", "Badlapur", "Balkum", "Bandra East", "Bandra West",
  "Bhandup", "Bhayandar", "Bhiwandi", "Boisar", "Borivali East", "Borivali West", "Byculla", "Charni Road",
  "Chembur", "Chunabhatti", "Colaba", "Cotton Green", "Cuffe Parade", "Dadar", "Dadar East", "Dadar West",
  "Dahanu", "Dahisar", "Dockyard Road", "Dombivli", "Elphinstone", "Ghodbunder", "Girgaon", "Ghatkopar",
  "Grant Road", "Goregaon East", "Goregaon West", "Hiranandani Estate", "Jogeshwari East", "Jogeshwari West",
  "Juhu", "Kalwa", "Kalyan", "Kandivali East", "Kandivali West", "Kanjurmarg", "Karjat", "King Circle",
  "Khopoli", "Kolshet", "Kurla", "Lower Parel", "Mahim", "Mahalaxmi", "Malad East", "Malad West", "Manpada",
  "Marine Lines", "Matunga", "Matheran", "Mazgaon", "Mulund", "Mumbai Central", "Mumbra", "Murud", "Nahur",
  "Nalasopara", "Owale", "Panvel", "Parel", "Pen", "Powai", "Prabhadevi", "Reay Road", "Sandhurst Road",
  "Santacruz", "Sewri", "Shahapur", "Sion", "Sion East", "Sion West", "Tardeo", "Thane", "Ulhasnagar",
  "Vasai", "Versova", "Vidyavihar", "Vikhroli", "Vile Parle", "Virar", "Wadala", "Worli"
].sort();

const RadarGraphs = () => {
  const [graphData, setGraphData] = useState<RadarData[]>([]);
  const [selectedRegion, setSelectedRegion] = useState("");
  const [loadingRegion, setLoadingRegion] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [filteredRegions, setFilteredRegions] = useState<string[]>(regions);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    if (searchQuery === "") {
      setFilteredRegions(regions);
    } else {
      const filtered = regions.filter((region) =>
        region.toLowerCase().includes(searchQuery.toLowerCase())
      );
      setFilteredRegions(filtered);
    }
  }, [searchQuery]);

  const fetchGraphData = async (region: string) => {
    try {
      setLoadingRegion(region);
      const response = await fetch(`http://localhost:5251/api/radar-graph?region=${region}`);
      if (!response.ok) {
        throw new Error("Network response was not ok");
      }
      const data = await response.json();
      const transformedData = data.labels.map((name: string, index: number) => ({
        theta: name,
        actual: data.actual_values[index],
        predicted: data.predicted_values[index]
      }));
      setGraphData(transformedData);
    } catch (error) {
      console.error("Error fetching radar graph data:", error);
    } finally {
      setLoadingRegion("");
    }
  };

  const handleViewGraph = (region: string) => {
    setSelectedRegion(region);
    fetchGraphData(region);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedRegion("");
    setGraphData([]);
  };

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white/95 dark:bg-slate-800/95 backdrop-blur-sm text-gray-900 dark:text-gray-100 p-3 rounded-xl shadow-lg border border-gray-200/60 dark:border-slate-700/60">
          <p className="font-semibold mb-2 text-sm">{label}</p>
          {payload.map((entry: any, index: number) => (
            <p key={index} className="text-xs" style={{ color: entry.color }}>
              {`${entry.name}: ${entry.value}`}
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2.5 rounded-xl bg-gradient-to-br from-teal-50 to-teal-100/50 dark:from-teal-950/40 dark:to-teal-900/20">
          <BarChart3 className="h-6 w-6 text-teal-700 dark:text-teal-400" />
        </div>
        <div>
          <h2 className="text-3xl font-bold text-gray-900 dark:text-gray-100">
            Overall Comparison
          </h2>
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
            Compare actual vs predicted values by region
          </p>
        </div>
      </div>

      <Card className="bg-[#FEFEFE] dark:bg-slate-900/80 backdrop-blur-sm border border-gray-200/60 dark:border-slate-700/60 shadow-md shadow-teal-500/5 dark:shadow-teal-500/10 rounded-2xl">
        <CardContent className="pt-6">
          <div className="relative mb-6">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            <Input
              type="text"
              placeholder="Search Region..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 bg-[#FEFEFE] dark:bg-slate-900/80 border-gray-200/60 dark:border-slate-700/60 text-gray-900 dark:text-gray-100 rounded-xl"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredRegions.map((region, index) => (
              <Card
                key={index}
                className="bg-[#FEFEFE] dark:bg-slate-800/80 border border-gray-200/60 dark:border-slate-700/60 hover:border-teal-500/60 dark:hover:border-teal-400/60 transition-all duration-200 rounded-xl shadow-sm hover:shadow-md"
              >
                <CardContent className="p-4">
                  <div className="flex justify-between items-center">
                    <span className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                      {region}
                    </span>
                    <Button
                      onClick={() => handleViewGraph(region)}
                      disabled={loadingRegion === region}
                      className="bg-teal-700 hover:bg-teal-800 dark:bg-teal-600 dark:hover:bg-teal-700 text-white rounded-lg"
                      size="sm"
                    >
                      {loadingRegion === region ? (
                        <Loader2 className="h-4 w-4 animate-spin" />
                      ) : (
                        "View Graph"
                      )}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>

      <Dialog open={isModalOpen} onOpenChange={closeModal}>
        <DialogContent className="max-w-5xl bg-white/95 dark:bg-slate-900/95 backdrop-blur-sm border border-gray-200/60 dark:border-slate-700/60 rounded-2xl shadow-xl">
          <DialogHeader>
            <DialogTitle className="text-gray-900 dark:text-gray-100 text-lg">
              {selectedRegion} - Comparison Graph
            </DialogTitle>
          </DialogHeader>
          <div className="mt-4">
            {graphData.length > 0 ? (
              <ResponsiveContainer width="100%" height={500}>
                <BarChart data={graphData} margin={{ top: 10, right: 10, left: 0, bottom: 60 }}>
                  <CartesianGrid
                    strokeDasharray="3 3"
                    stroke="currentColor"
                    className="text-gray-200 dark:text-gray-800"
                    opacity={0.3}
                  />
                  <XAxis
                    dataKey="theta"
                    stroke="currentColor"
                    className="text-gray-500 dark:text-gray-500"
                    fontSize={11}
                    angle={-45}
                    textAnchor="end"
                    height={100}
                    tick={{ fill: "currentColor" }}
                  />
                  <YAxis
                    stroke="currentColor"
                    className="text-gray-500 dark:text-gray-500"
                    fontSize={11}
                    tick={{ fill: "currentColor" }}
                  />
                  <Tooltip content={<CustomTooltip />} />
                  <Legend
                    wrapperStyle={{
                      color: "currentColor",
                      fontSize: "12px",
                    }}
                    iconType="circle"
                  />
                  <Bar
                    dataKey="actual"
                    name="Actual"
                    radius={[12, 12, 0, 0]}
                    fill={barChartColors[0]}
                  />
                  <Bar
                    dataKey="predicted"
                    name="Predicted"
                    radius={[12, 12, 0, 0]}
                    fill={barChartColors[1]}
                  />
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <div className="flex items-center justify-center h-[500px]">
                <Loader2 className="h-8 w-8 animate-spin text-teal-600 dark:text-teal-400" />
              </div>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default RadarGraphs;
