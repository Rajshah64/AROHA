"use client";

import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Users, TrendingUp } from "lucide-react";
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
} from "recharts";
import { chartColors, barChartColors, pieChartColors } from "./chart-colors";

interface PopulationData {
  name: string;
  value: number;
}

interface GenderDistribution {
  labels: string[];
  values: number[];
}

interface DemographicData {
  population_distribution: {
    data: Array<{
      x: string[];
      y: number[];
    }>;
  };
  gender_distribution: {
    data: Array<GenderDistribution>;
  };
}

export default function DemographicAnalysis({
  demographicData,
}: {
  demographicData: DemographicData;
}) {
  const [populationData, setPopulationData] = useState<PopulationData[]>([]);
  const [genderData, setGenderData] = useState<
    { name: string; value: number }[]
  >([]);

  useEffect(() => {
    const data = demographicData.population_distribution.data[0];
    const transformedData = data.x.map((name, index) => ({
      name,
      value: data.y[index],
    }));
    setPopulationData(transformedData);

    const gender = demographicData.gender_distribution.data[0];
    const transformedGenderData = gender.labels.map((label, index) => ({
      name: label,
      value: gender.values[index],
    }));
    setGenderData(transformedGenderData);
  }, [demographicData]);

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white/95 dark:bg-slate-800/95 backdrop-blur-sm text-gray-900 dark:text-gray-100 p-3 rounded-xl shadow-lg border border-gray-200/60 dark:border-slate-700/60">
          <p className="font-semibold mb-1 text-sm">{label}</p>
          <p className="text-xs text-gray-600 dark:text-gray-400">
            {`Population: ${payload[0].value.toLocaleString()}`}
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2.5 rounded-xl bg-gradient-to-br from-teal-50 to-teal-100/50 dark:from-teal-950/40 dark:to-teal-900/20">
          <Users className="h-6 w-6 text-teal-700 dark:text-teal-400" />
        </div>
        <div>
          <h2 className="text-3xl font-bold text-gray-900 dark:text-gray-100">
            Demographic Analysis
          </h2>
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
            Population insights and distribution patterns
          </p>
        </div>
      </div>

      <Card className="bg-[#FEFEFE] dark:bg-slate-900/80 backdrop-blur-sm border border-gray-200/60 dark:border-slate-700/60 shadow-md shadow-teal-500/5 dark:shadow-teal-500/10 rounded-2xl">
        <CardHeader className="pb-4">
          <CardTitle className="text-gray-900 dark:text-gray-100 flex items-center gap-2 text-lg">
            <TrendingUp className="h-5 w-5 text-teal-700 dark:text-teal-400" />
            Population Distribution by Ward
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={350}>
            <BarChart data={populationData} margin={{ top: 10, right: 10, left: 0, bottom: 60 }}>
              <XAxis
                dataKey="name"
                stroke="currentColor"
                className="text-gray-500 dark:text-gray-500"
                fontSize={11}
                angle={-45}
                textAnchor="end"
                height={80}
                tick={{ fill: "currentColor" }}
              />
              <YAxis
                stroke="currentColor"
                className="text-gray-500 dark:text-gray-500"
                fontSize={11}
                tick={{ fill: "currentColor" }}
              />
              <Tooltip
                content={<CustomTooltip />}
                cursor={{ fill: chartColors.opacity.light, opacity: 0.2 }}
              />
              <Bar dataKey="value" radius={[12, 12, 0, 0]}>
                {populationData.map((entry, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={barChartColors[index % barChartColors.length]}
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <Card className="bg-[#FEFEFE] dark:bg-slate-900/80 backdrop-blur-sm border border-gray-200/60 dark:border-slate-700/60 shadow-md shadow-teal-500/5 dark:shadow-teal-500/10 rounded-2xl">
        <CardHeader className="pb-4">
          <CardTitle className="text-gray-900 dark:text-gray-100 flex items-center gap-2 text-lg">
            <Users className="h-5 w-5 text-teal-700 dark:text-teal-400" />
            Gender Distribution
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={350}>
            <PieChart>
              <Pie
                data={genderData}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                outerRadius={110}
                innerRadius={40}
                label={({ name, percent }) =>
                  `${name}: ${(percent * 100).toFixed(0)}%`
                }
                labelLine={false}
              >
                {genderData.map((entry, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={pieChartColors[index % pieChartColors.length]}
                  />
                ))}
              </Pie>
              <Tooltip
                content={({ active, payload }) => {
                  if (active && payload && payload.length) {
                    return (
                      <div className="bg-white/95 dark:bg-slate-800/95 backdrop-blur-sm text-gray-900 dark:text-gray-100 p-3 rounded-xl shadow-lg border border-gray-200/60 dark:border-slate-700/60">
                        <p className="font-semibold mb-1 text-sm">
                          {payload[0].name}
                        </p>
                        <p className="text-xs text-gray-600 dark:text-gray-400">
                          {`Value: ${payload[0].value.toLocaleString()}`}
                        </p>
                      </div>
                    );
                  }
                  return null;
                }}
              />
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
    </div>
  );
}
