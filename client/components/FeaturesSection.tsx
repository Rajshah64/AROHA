"use client";

import { useState, useEffect } from "react";
import { motion } from "motion/react";

const features = [
  {
    title: "Demographic Analysis",
    description: "Population trends and planning insights.",
    gradient: "from-blue-500 via-purple-500 to-pink-500",
    span: "md:col-span-2 md:row-span-2",
    svg: "demographic",
  },
  {
    title: "Traffic Optimization",
    description: "Real-time congestion monitoring.",
    gradient: "from-teal-500 via-cyan-500 to-blue-500",
    span: "",
    svg: "traffic",
  },
  {
    title: "Energy Monitoring",
    description: "Track energy usage patterns.",
    gradient: "from-yellow-500 via-orange-500 to-red-500",
    span: "",
    svg: "energy",
  },
  {
    title: "Environmental Impact",
    description: "Air quality & green coverage insights.",
    gradient: "from-green-500 via-emerald-500 to-teal-500",
    span: "",
    svg: "environment",
  },
  {
    title: "AI-Powered Insights",
    description: "Actionable recommendations from ML.",
    gradient: "from-purple-500 via-pink-500 to-rose-500",
    span: "",
    svg: "ai",
  },
  {
    title: "Latest City News",
    description: "Stay updated with development updates.",
    gradient: "from-indigo-500 via-blue-500 to-cyan-500",
    span: "",
    svg: "news",
  },
];

// Interactive SVG Illustrations
const SVGIllustrations = {
  demographic: ({ isHovered }: { isHovered: boolean }) => (
    <svg
      viewBox="0 0 200 200"
      className="w-full h-full"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="demoGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop
            offset="0%"
            stopColor="#3b82f6"
            stopOpacity={isHovered ? 1 : 0.6}
          />
          <stop
            offset="100%"
            stopColor="#8b5cf6"
            stopOpacity={isHovered ? 1 : 0.6}
          />
        </linearGradient>
      </defs>
      {/* Bar Chart */}
      <motion.rect
        x="40"
        y="120"
        width="20"
        height="60"
        fill="url(#demoGrad)"
        rx="4"
        animate={{ height: isHovered ? 80 : 60, y: isHovered ? 100 : 120 }}
        transition={{ duration: 0.3 }}
      />
      <motion.rect
        x="70"
        y="100"
        width="20"
        height="80"
        fill="url(#demoGrad)"
        rx="4"
        animate={{ height: isHovered ? 100 : 80, y: isHovered ? 80 : 100 }}
        transition={{ duration: 0.3, delay: 0.1 }}
      />
      <motion.rect
        x="100"
        y="80"
        width="20"
        height="100"
        fill="url(#demoGrad)"
        rx="4"
        animate={{ height: isHovered ? 120 : 100, y: isHovered ? 60 : 80 }}
        transition={{ duration: 0.3, delay: 0.2 }}
      />
      <motion.rect
        x="130"
        y="90"
        width="20"
        height="90"
        fill="url(#demoGrad)"
        rx="4"
        animate={{ height: isHovered ? 110 : 90, y: isHovered ? 70 : 90 }}
        transition={{ duration: 0.3, delay: 0.15 }}
      />
      {/* People icons */}
      <motion.circle
        cx="50"
        cy="50"
        r="15"
        fill="url(#demoGrad)"
        animate={{ scale: isHovered ? 1.2 : 1, y: isHovered ? -5 : 0 }}
        transition={{ duration: 0.3 }}
      />
      <motion.circle
        cx="100"
        cy="50"
        r="15"
        fill="url(#demoGrad)"
        animate={{ scale: isHovered ? 1.2 : 1, y: isHovered ? -5 : 0 }}
        transition={{ duration: 0.3, delay: 0.1 }}
      />
      <motion.circle
        cx="150"
        cy="50"
        r="15"
        fill="url(#demoGrad)"
        animate={{ scale: isHovered ? 1.2 : 1, y: isHovered ? -5 : 0 }}
        transition={{ duration: 0.3, delay: 0.2 }}
      />
    </svg>
  ),
  traffic: ({ isHovered }: { isHovered: boolean }) => (
    <svg
      viewBox="0 0 200 200"
      className="w-full h-full"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="trafficGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop
            offset="0%"
            stopColor="#14b8a6"
            stopOpacity={isHovered ? 1 : 0.6}
          />
          <stop
            offset="100%"
            stopColor="#06b6d4"
            stopOpacity={isHovered ? 1 : 0.6}
          />
        </linearGradient>
      </defs>
      {/* Road */}
      <rect
        x="20"
        y="100"
        width="160"
        height="8"
        fill="url(#trafficGrad)"
        rx="4"
      />
      {/* Cars */}
      <motion.rect
        x="30"
        y="85"
        width="30"
        height="20"
        fill="url(#trafficGrad)"
        rx="4"
        animate={{ x: isHovered ? 50 : 30 }}
        transition={{ duration: 0.5, ease: "easeInOut" }}
      />
      <motion.rect
        x="100"
        y="85"
        width="30"
        height="20"
        fill="url(#trafficGrad)"
        rx="4"
        animate={{ x: isHovered ? 120 : 100 }}
        transition={{ duration: 0.5, delay: 0.2, ease: "easeInOut" }}
      />
      <motion.rect
        x="140"
        y="85"
        width="30"
        height="20"
        fill="url(#trafficGrad)"
        rx="4"
        animate={{ x: isHovered ? 160 : 140 }}
        transition={{ duration: 0.5, delay: 0.4, ease: "easeInOut" }}
      />
      {/* Traffic lights */}
      <motion.circle
        cx="50"
        cy="50"
        r="12"
        fill={isHovered ? "#10b981" : "#6ee7b7"}
        animate={{ scale: isHovered ? 1.3 : 1 }}
        transition={{ duration: 0.3 }}
      />
    </svg>
  ),
  energy: ({ isHovered }: { isHovered: boolean }) => (
    <svg
      viewBox="0 0 200 200"
      className="w-full h-full"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="energyGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop
            offset="0%"
            stopColor="#eab308"
            stopOpacity={isHovered ? 1 : 0.6}
          />
          <stop
            offset="100%"
            stopColor="#f97316"
            stopOpacity={isHovered ? 1 : 0.6}
          />
        </linearGradient>
      </defs>
      {/* Lightning bolt */}
      <motion.path
        d="M 100 30 L 80 100 L 100 100 L 100 170 L 120 100 L 100 100 Z"
        fill="url(#energyGrad)"
        animate={{ scale: isHovered ? 1.2 : 1, rotate: isHovered ? 5 : 0 }}
        transition={{ duration: 0.3 }}
      />
      {/* Energy waves */}
      <motion.circle
        cx="100"
        cy="100"
        r="40"
        fill="none"
        stroke="url(#energyGrad)"
        strokeWidth="2"
        opacity="0.3"
        animate={{ r: isHovered ? 60 : 40, opacity: isHovered ? 0.5 : 0.3 }}
        transition={{ duration: 0.5 }}
      />
      <motion.circle
        cx="100"
        cy="100"
        r="60"
        fill="none"
        stroke="url(#energyGrad)"
        strokeWidth="2"
        opacity="0.2"
        animate={{ r: isHovered ? 80 : 60, opacity: isHovered ? 0.4 : 0.2 }}
        transition={{ duration: 0.5, delay: 0.1 }}
      />
    </svg>
  ),
  environment: ({ isHovered }: { isHovered: boolean }) => (
    <svg
      viewBox="0 0 200 200"
      className="w-full h-full"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="envGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop
            offset="0%"
            stopColor="#22c55e"
            stopOpacity={isHovered ? 1 : 0.6}
          />
          <stop
            offset="100%"
            stopColor="#14b8a6"
            stopOpacity={isHovered ? 1 : 0.6}
          />
        </linearGradient>
      </defs>
      {/* Trees */}
      <motion.path
        d="M 50 150 L 50 120 L 40 120 L 50 100 L 60 120 L 50 120 Z"
        fill="url(#envGrad)"
        animate={{ scale: isHovered ? 1.2 : 1, y: isHovered ? -5 : 0 }}
        transition={{ duration: 0.3 }}
      />
      <motion.path
        d="M 100 150 L 100 110 L 85 110 L 100 90 L 115 110 L 100 110 Z"
        fill="url(#envGrad)"
        animate={{ scale: isHovered ? 1.2 : 1, y: isHovered ? -5 : 0 }}
        transition={{ duration: 0.3, delay: 0.1 }}
      />
      <motion.path
        d="M 150 150 L 150 120 L 140 120 L 150 100 L 160 120 L 150 120 Z"
        fill="url(#envGrad)"
        animate={{ scale: isHovered ? 1.2 : 1, y: isHovered ? -5 : 0 }}
        transition={{ duration: 0.3, delay: 0.2 }}
      />
      {/* Sun */}
      <motion.circle
        cx="170"
        cy="40"
        r="20"
        fill="url(#envGrad)"
        animate={{ scale: isHovered ? 1.3 : 1, rotate: isHovered ? 180 : 0 }}
        transition={{ duration: 0.5 }}
      />
    </svg>
  ),
  ai: ({ isHovered }: { isHovered: boolean }) => (
    <svg
      viewBox="0 0 200 200"
      className="w-full h-full"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="aiGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop
            offset="0%"
            stopColor="#a855f7"
            stopOpacity={isHovered ? 1 : 0.6}
          />
          <stop
            offset="100%"
            stopColor="#ec4899"
            stopOpacity={isHovered ? 1 : 0.6}
          />
        </linearGradient>
      </defs>
      {/* Neural network nodes */}
      <motion.circle
        cx="50"
        cy="50"
        r="12"
        fill="url(#aiGrad)"
        animate={{ scale: isHovered ? 1.5 : 1 }}
        transition={{ duration: 0.3 }}
      />
      <motion.circle
        cx="100"
        cy="50"
        r="12"
        fill="url(#aiGrad)"
        animate={{ scale: isHovered ? 1.5 : 1 }}
        transition={{ duration: 0.3, delay: 0.1 }}
      />
      <motion.circle
        cx="150"
        cy="50"
        r="12"
        fill="url(#aiGrad)"
        animate={{ scale: isHovered ? 1.5 : 1 }}
        transition={{ duration: 0.3, delay: 0.2 }}
      />
      <motion.circle
        cx="75"
        cy="100"
        r="12"
        fill="url(#aiGrad)"
        animate={{ scale: isHovered ? 1.5 : 1 }}
        transition={{ duration: 0.3, delay: 0.15 }}
      />
      <motion.circle
        cx="125"
        cy="100"
        r="12"
        fill="url(#aiGrad)"
        animate={{ scale: isHovered ? 1.5 : 1 }}
        transition={{ duration: 0.3, delay: 0.25 }}
      />
      <motion.circle
        cx="100"
        cy="150"
        r="15"
        fill="url(#aiGrad)"
        animate={{ scale: isHovered ? 1.5 : 1 }}
        transition={{ duration: 0.3, delay: 0.2 }}
      />
      {/* Connection lines */}
      <motion.line
        x1="50"
        y1="50"
        x2="75"
        y2="100"
        stroke="url(#aiGrad)"
        strokeWidth="2"
        opacity="0.4"
        animate={{ opacity: isHovered ? 0.8 : 0.4 }}
        transition={{ duration: 0.3 }}
      />
      <motion.line
        x1="100"
        y1="50"
        x2="75"
        y2="100"
        stroke="url(#aiGrad)"
        strokeWidth="2"
        opacity="0.4"
        animate={{ opacity: isHovered ? 0.8 : 0.4 }}
        transition={{ duration: 0.3, delay: 0.1 }}
      />
      <motion.line
        x1="150"
        y1="50"
        x2="125"
        y2="100"
        stroke="url(#aiGrad)"
        strokeWidth="2"
        opacity="0.4"
        animate={{ opacity: isHovered ? 0.8 : 0.4 }}
        transition={{ duration: 0.3, delay: 0.2 }}
      />
      <motion.line
        x1="75"
        y1="100"
        x2="100"
        y2="150"
        stroke="url(#aiGrad)"
        strokeWidth="2"
        opacity="0.4"
        animate={{ opacity: isHovered ? 0.8 : 0.4 }}
        transition={{ duration: 0.3, delay: 0.15 }}
      />
      <motion.line
        x1="125"
        y1="100"
        x2="100"
        y2="150"
        stroke="url(#aiGrad)"
        strokeWidth="2"
        opacity="0.4"
        animate={{ opacity: isHovered ? 0.8 : 0.4 }}
        transition={{ duration: 0.3, delay: 0.25 }}
      />
    </svg>
  ),
  news: ({ isHovered }: { isHovered: boolean }) => (
    <svg
      viewBox="0 0 200 200"
      className="w-full h-full"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="newsGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop
            offset="0%"
            stopColor="#6366f1"
            stopOpacity={isHovered ? 1 : 0.6}
          />
          <stop
            offset="100%"
            stopColor="#06b6d4"
            stopOpacity={isHovered ? 1 : 0.6}
          />
        </linearGradient>
      </defs>
      {/* Newspaper */}
      <motion.rect
        x="50"
        y="60"
        width="100"
        height="120"
        fill="white"
        stroke="url(#newsGrad)"
        strokeWidth="3"
        rx="4"
        animate={{ scale: isHovered ? 1.05 : 1, rotate: isHovered ? 2 : 0 }}
        transition={{ duration: 0.3 }}
      />
      {/* Text lines */}
      <motion.rect
        x="60"
        y="80"
        width="80"
        height="4"
        fill="url(#newsGrad)"
        rx="2"
        animate={{ width: isHovered ? 90 : 80 }}
        transition={{ duration: 0.3 }}
      />
      <motion.rect
        x="60"
        y="95"
        width="70"
        height="4"
        fill="url(#newsGrad)"
        rx="2"
        opacity="0.6"
        animate={{ width: isHovered ? 80 : 70 }}
        transition={{ duration: 0.3, delay: 0.1 }}
      />
      <motion.rect
        x="60"
        y="110"
        width="75"
        height="4"
        fill="url(#newsGrad)"
        rx="2"
        opacity="0.4"
        animate={{ width: isHovered ? 85 : 75 }}
        transition={{ duration: 0.3, delay: 0.2 }}
      />
      {/* News icon */}
      <motion.circle
        cx="160"
        cy="80"
        r="15"
        fill="url(#newsGrad)"
        animate={{ scale: isHovered ? 1.3 : 1 }}
        transition={{ duration: 0.3 }}
      />
    </svg>
  ),
};

const SkeletonCard = ({ span }: { span: string }) => (
  <div
    className={`relative rounded-xl overflow-hidden bg-[#FEFEFE] dark:bg-slate-800 border border-gray-200/60 dark:border-slate-700 animate-pulse ${span}`}
  >
    {/* SVG Grid Pattern Skeleton */}
    <svg
      className="w-full h-full opacity-20 dark:opacity-10"
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
    >
      <defs>
        <pattern
          id="grid-pattern"
          width="20"
          height="20"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M 20 0 L 0 0 0 20"
            fill="none"
            stroke="currentColor"
            strokeWidth="0.5"
            className="text-gray-400 dark:text-slate-600"
          />
        </pattern>
      </defs>
      <rect width="100" height="100" fill="url(#grid-pattern)" />
    </svg>
  </div>
);

const FeatureCard = ({ f, index }: any) => {
  const [isHovered, setIsHovered] = useState(false);
  const SVGComponent = SVGIllustrations[f.svg as keyof typeof SVGIllustrations];

  return (
    <motion.div
      className={`relative rounded-xl bg-[#FEFEFE] dark:bg-slate-800 border border-gray-200/60 dark:border-slate-700 p-6 flex flex-col justify-between hover:shadow-xl transition-all cursor-pointer overflow-hidden group ${f.span}`}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      viewport={{ once: true }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      whileHover={{ scale: 1.02, y: -4 }}
    >
      {/* Gradient background */}
      <div
        className={`absolute inset-0 bg-gradient-to-br ${f.gradient} opacity-10 dark:opacity-20 group-hover:opacity-20 dark:group-hover:opacity-30 transition-opacity duration-300`}
      />

      {/* SVG Illustration */}
      <div className="relative z-10 flex-1 flex items-center justify-center mb-4 min-h-[120px]">
        {SVGComponent && <SVGComponent isHovered={isHovered} />}
      </div>

      {/* Content */}
      <div className="relative z-10">
        <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2 group-hover:text-teal-600 dark:group-hover:text-teal-400 transition-colors">
          {f.title}
        </h3>
        <p className="text-gray-600 dark:text-slate-300 text-sm">
          {f.description}
        </p>
      </div>

      {/* Hover Border Effect */}
      <div
        className={`absolute inset-0 border-2 border-transparent group-hover:border-teal-500/50 rounded-xl transition-all duration-300 pointer-events-none`}
      />
    </motion.div>
  );
};

export default function FeaturesSection() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => setLoading(false), 900);
  }, []);

  return (
    <section className="py-20 bg-gradient-to-br from-[#FAF8F0] via-[#F5F2E8] to-[#FAF8F0] dark:bg-slate-900">
      <div className="max-w-7xl mx-auto px-4">
        <motion.h2
          className="text-4xl font-bold text-center text-gray-900 dark:text-white mb-4"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Our Features
        </motion.h2>

        <motion.p
          className="text-center text-gray-600 dark:text-slate-400 max-w-2xl mx-auto mb-12"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          High-performance tools designed for modern city intelligence.
        </motion.p>

        {/* BENTO GRID */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 auto-rows-[260px] md:auto-rows-[260px]">
          {loading
            ? features.map((f, i) => <SkeletonCard key={i} span={f.span} />)
            : features.map((f, i) => <FeatureCard key={i} f={f} index={i} />)}
        </div>
      </div>
    </section>
  );
}
