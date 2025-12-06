// Pastel color palette for charts - soft, elegant, and distinguishable
export const chartColors = {
  // Pastel primary colors
  pastelBlue: "#A8D5E2",      // Soft sky blue
  pastelPurple: "#C8A8E9",    // Soft lavender
  pastelPink: "#F4B9C2",      // Soft rose
  pastelPeach: "#FFD4B3",     // Soft peach
  pastelMint: "#B8E6B8",      // Soft mint (very light)
  pastelLavender: "#D4C5F9",  // Soft lavender
  pastelCoral: "#FFC4A3",     // Soft coral
  pastelYellow: "#FFE5B4",    // Soft yellow
  
  // For gradients (using pastel colors)
  gradients: {
    blue: {
      from: "#A8D5E2",
      to: "#7EC8E3",
    },
    purple: {
      from: "#C8A8E9",
      to: "#B085E8",
    },
    pink: {
      from: "#F4B9C2",
      to: "#F09CA9",
    },
    peach: {
      from: "#FFD4B3",
      to: "#FFC199",
    },
  },
  
  // Opacity variations for overlays
  opacity: {
    light: "rgba(168, 213, 226, 0.1)",
    medium: "rgba(168, 213, 226, 0.2)",
    dark: "rgba(168, 213, 226, 0.3)",
  },
};

// Chart color arrays for different chart types
export const barChartColors = [chartColors.pastelBlue, chartColors.pastelPurple];
export const pieChartColors = [
  chartColors.pastelBlue,
  chartColors.pastelPurple,
  chartColors.pastelPink,
  chartColors.pastelPeach,
  chartColors.pastelMint,
  chartColors.pastelLavender,
];
export const lineChartColors = [chartColors.pastelBlue, chartColors.pastelPurple];
export const areaChartColors = [chartColors.pastelBlue, chartColors.pastelPurple];

// Specific colors for energy consumption pie chart (4 distinct pastel colors)
export const energyPieColors = [
  chartColors.pastelBlue,    // Residential
  chartColors.pastelPurple,   // Commercial
  chartColors.pastelPink,     // Industrial
  chartColors.pastelPeach,    // Others
];
