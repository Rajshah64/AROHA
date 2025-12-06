"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Zap, TrendingUp, BarChart3, Activity } from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
  LineChart,
  Line,
  AreaChart,
  Area,
} from "recharts";
import { chartColors, barChartColors, lineChartColors, areaChartColors, energyPieColors } from "./chart-colors";

const comparativeBarChartData = [
  { name: "Coal", Mumbai: 150, India: 3000 },
  { name: "Gas", Mumbai: 100, India: 2500 },
  { name: "Renewable", Mumbai: 50, India: 1500 },
  { name: "Nuclear", Mumbai: 30, India: 700 },
];

const pieChartDataMumbai = [
  { name: "Residential", value: 400 },
  { name: "Commercial", value: 300 },
  { name: "Industrial", value: 200 },
  { name: "Others", value: 100 },
];

const pieChartDataIndia = [
  { name: "Residential", value: 600 },
  { name: "Commercial", value: 500 },
  { name: "Industrial", value: 300 },
  { name: "Others", value: 150 },
];

const aqiLineChartData = [
  { name: "Jan", Mumbai: 160, India: 210 },
  { name: "Feb", Mumbai: 215, India: 175 },
  { name: "Mar", Mumbai: 190, India: 180 },
  { name: "Apr", Mumbai: 175, India: 185 },
  { name: "May", Mumbai: 120, India: 170 },
];

const economicStackedData = [
  { name: "2018", Mumbai: 100, India: 120 },
  { name: "2019", Mumbai: 110, India: 130 },
  { name: "2020", Mumbai: 90, India: 125 },
  { name: "2021", Mumbai: 95, India: 140 },
  { name: "2022", Mumbai: 105, India: 150 },
];

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white/95 dark:bg-slate-800/95 backdrop-blur-sm text-gray-900 dark:text-gray-100 p-3 rounded-xl shadow-lg border border-gray-200/60 dark:border-slate-700/60">
        <p className="font-semibold mb-2 text-sm">{label}</p>
        {payload.map((entry: any, index: number) => (
          <p
            key={index}
            className="text-xs"
            style={{ color: entry.color }}
          >{`${entry.name}: ${entry.value}`}</p>
        ))}
      </div>
    );
  }
  return null;
};

export function EnergyConsumption() {
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2.5 rounded-xl bg-gradient-to-br from-teal-50 to-teal-100/50 dark:from-teal-950/40 dark:to-teal-900/20">
          <Zap className="h-6 w-6 text-teal-700 dark:text-teal-400" />
        </div>
        <div>
          <h2 className="text-3xl font-bold text-gray-900 dark:text-gray-100">
            Energy Consumption Analysis
          </h2>
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
            Track and analyze energy usage patterns
          </p>
        </div>
      </div>

      {/* Comparative Bar Chart */}
      <Card className="bg-[#FEFEFE] dark:bg-slate-900/80 backdrop-blur-sm border border-gray-200/60 dark:border-slate-700/60 shadow-md shadow-teal-500/5 dark:shadow-teal-500/10 rounded-2xl">
        <CardHeader className="pb-4">
          <CardTitle className="text-gray-900 dark:text-gray-100 flex items-center gap-2 text-lg">
            <BarChart3 className="h-5 w-5 text-teal-700 dark:text-teal-400" />
            Installed Capacity - Mumbai vs India
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={350}>
            <BarChart data={comparativeBarChartData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
              <XAxis
                dataKey="name"
                stroke="currentColor"
                className="text-gray-500 dark:text-gray-500"
                fontSize={11}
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
              <Bar dataKey="Mumbai" name="Mumbai" radius={[12, 12, 0, 0]} fill={barChartColors[0]} />
              <Bar dataKey="India" name="India" radius={[12, 12, 0, 0]} fill={barChartColors[1]} />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Concentric Pie Chart */}
      <Card className="bg-[#FEFEFE] dark:bg-slate-900/80 backdrop-blur-sm border border-gray-200/60 dark:border-slate-700/60 shadow-md shadow-teal-500/5 dark:shadow-teal-500/10 rounded-2xl">
        <CardHeader className="pb-4">
          <CardTitle className="text-gray-900 dark:text-gray-100 flex items-center gap-2 text-lg">
            <Activity className="h-5 w-5 text-teal-700 dark:text-teal-400" />
            Energy Consumption Distribution
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={350}>
            <PieChart>
              <Tooltip content={<CustomTooltip />} />
              <Pie
                data={pieChartDataMumbai}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                innerRadius={45}
                outerRadius={75}
                label={({ name, percent }) =>
                  `${name}: ${(percent * 100).toFixed(0)}%`
                }
                labelLine={false}
              >
                {pieChartDataMumbai.map((entry, index) => (
                  <Cell
                    key={`cell-mumbai-${index}`}
                    fill={energyPieColors[index % energyPieColors.length]}
                  />
                ))}
              </Pie>
              <Pie
                data={pieChartDataIndia}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                innerRadius={80}
                outerRadius={110}
                label={({ name, percent }) =>
                  `${name}: ${(percent * 100).toFixed(0)}%`
                }
                labelLine={false}
              >
                {pieChartDataIndia.map((entry, index) => (
                  <Cell
                    key={`cell-india-${index}`}
                    fill={energyPieColors[index % energyPieColors.length]}
                  />
                ))}
              </Pie>
              <Legend
                wrapperStyle={{
                  color: "currentColor",
                  fontSize: "12px",
                }}
                iconType="circle"
              />
            </PieChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Line Chart (AQI Comparison) */}
      <Card className="bg-[#FEFEFE] dark:bg-slate-900/80 backdrop-blur-sm border border-gray-200/60 dark:border-slate-700/60 shadow-md shadow-teal-500/5 dark:shadow-teal-500/10 rounded-2xl">
        <CardHeader className="pb-4">
          <CardTitle className="text-gray-900 dark:text-gray-100 flex items-center gap-2 text-lg">
            <TrendingUp className="h-5 w-5 text-teal-700 dark:text-teal-400" />
            Air Quality Index (AQI) - Mumbai vs India
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={350}>
            <LineChart data={aqiLineChartData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
              <XAxis
                dataKey="name"
                stroke="currentColor"
                className="text-gray-500 dark:text-gray-500"
                fontSize={11}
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
                iconType="line"
              />
              <Line
                type="monotone"
                dataKey="Mumbai"
                stroke={lineChartColors[0]}
                name="Mumbai"
                strokeWidth={3}
                dot={{ r: 5, fill: lineChartColors[0] }}
                activeDot={{ r: 7 }}
              />
              <Line
                type="monotone"
                dataKey="India"
                stroke={lineChartColors[1]}
                name="India"
                strokeWidth={3}
                dot={{ r: 5, fill: lineChartColors[1] }}
                activeDot={{ r: 7 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Stacked Area Chart */}
      <Card className="bg-[#FEFEFE] dark:bg-slate-900/80 backdrop-blur-sm border border-gray-200/60 dark:border-slate-700/60 shadow-md shadow-teal-500/5 dark:shadow-teal-500/10 rounded-2xl">
        <CardHeader className="pb-4">
          <CardTitle className="text-gray-900 dark:text-gray-100 flex items-center gap-2 text-lg">
            <Activity className="h-5 w-5 text-teal-700 dark:text-teal-400" />
            Economic Trends - Mumbai vs India
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={350}>
            <AreaChart data={economicStackedData} stackOffset="expand" margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="areaGradient1" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={areaChartColors[0]} stopOpacity={0.5} />
                  <stop offset="100%" stopColor={areaChartColors[0]} stopOpacity={0.15} />
                </linearGradient>
                <linearGradient id="areaGradient2" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={areaChartColors[1]} stopOpacity={0.5} />
                  <stop offset="100%" stopColor={areaChartColors[1]} stopOpacity={0.15} />
                </linearGradient>
              </defs>
              <XAxis
                dataKey="name"
                stroke="currentColor"
                className="text-gray-500 dark:text-gray-500"
                fontSize={11}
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
                iconType="square"
              />
              <Area
                type="monotone"
                dataKey="Mumbai"
                stackId="1"
                stroke={areaChartColors[0]}
                fill="url(#areaGradient1)"
                strokeWidth={2}
              />
              <Area
                type="monotone"
                dataKey="India"
                stackId="1"
                stroke={areaChartColors[1]}
                fill="url(#areaGradient2)"
                strokeWidth={2}
              />
            </AreaChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  );
}
