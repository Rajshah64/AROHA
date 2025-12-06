"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Sparkles, Loader2, Search, AlertCircle } from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";

const Insights = () => {
  const [city, setCity] = useState("");
  const [insights, setInsights] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchInsights = async () => {
    if (!city.trim()) {
      setError("Please enter a city name.");
      return;
    }

    setLoading(true);
    setError("");
    setInsights("");

    try {
      const response = await fetch(
        "http://localhost:5000/api/generate-insights",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ query: city }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to get insights.");
      }

      if (!data.insights) {
        throw new Error("No insights found in response.");
      }

      setInsights(data.insights);
    } catch (err: any) {
      console.error("Fetch Error:", err);
      setError(err.message || "An unknown error occurred.");
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && !loading) {
      fetchInsights();
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2.5 rounded-xl bg-gradient-to-br from-teal-50 to-teal-100/50 dark:from-teal-950/40 dark:to-teal-900/20">
          <Sparkles className="h-6 w-6 text-teal-700 dark:text-teal-400" />
        </div>
        <div>
          <h2 className="text-3xl font-bold text-gray-900 dark:text-gray-100">
            AI-Powered Insights
          </h2>
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
            Get actionable recommendations from AI analysis
          </p>
        </div>
      </div>

      <Card className="bg-[#FEFEFE] dark:bg-slate-900/80 backdrop-blur-sm border border-gray-200/60 dark:border-slate-700/60 shadow-md shadow-teal-500/5 dark:shadow-teal-500/10 rounded-2xl">
        <CardHeader>
          <CardTitle className="text-gray-900 dark:text-gray-100 flex items-center gap-2">
            <Search className="h-5 w-5 text-teal-700 dark:text-teal-400" />
            Search City Insights
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex gap-2">
            <Input
              type="text"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Enter city name (e.g., Andheri, Mumbai)"
              className="bg-[#FEFEFE] dark:bg-slate-900/80 border-gray-200/60 dark:border-slate-700/60 text-gray-900 dark:text-gray-100 placeholder:text-gray-400 dark:placeholder:text-gray-500 rounded-xl"
              disabled={loading}
            />
            <Button
              onClick={fetchInsights}
              disabled={loading || !city.trim()}
              className="bg-teal-700 hover:bg-teal-800 dark:bg-teal-600 dark:hover:bg-teal-700 text-white rounded-xl"
            >
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                  Loading...
                </>
              ) : (
                <>
                  <Search className="h-4 w-4 mr-2" />
                  Search
                </>
              )}
            </Button>
          </div>

          {error && (
            <Alert className="bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-800">
              <AlertCircle className="h-4 w-4 text-red-600 dark:text-red-400" />
              <AlertDescription className="text-red-600 dark:text-red-400">
                {error}
              </AlertDescription>
            </Alert>
          )}
        </CardContent>
      </Card>

      {insights && (
        <Card className="bg-[#FEFEFE] dark:bg-slate-900/80 backdrop-blur-sm border border-gray-200/60 dark:border-slate-700/60 shadow-md shadow-teal-500/5 dark:shadow-teal-500/10 rounded-2xl">
          <CardHeader>
            <CardTitle className="text-gray-900 dark:text-gray-100 flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-teal-600 dark:text-teal-400" />
              AI Insights for {city}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="prose prose-sm dark:prose-invert max-w-none">
              <pre className="whitespace-pre-wrap text-gray-700 dark:text-gray-300 font-sans bg-gray-50/80 dark:bg-slate-900/50 p-4 rounded-xl border border-gray-200/60 dark:border-slate-700/60">
                {insights}
              </pre>
            </div>
          </CardContent>
        </Card>
      )}

      {loading && !insights && (
        <Card className="bg-[#FEFEFE] dark:bg-slate-900/80 backdrop-blur-sm border border-gray-200/60 dark:border-slate-700/60 shadow-md shadow-teal-500/5 dark:shadow-teal-500/10 rounded-2xl">
          <CardContent className="flex items-center justify-center py-12">
            <div className="flex flex-col items-center gap-4">
              <Loader2 className="h-8 w-8 animate-spin text-teal-600 dark:text-teal-400" />
              <p className="text-gray-600 dark:text-gray-400">
                Generating insights...
              </p>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default Insights;
