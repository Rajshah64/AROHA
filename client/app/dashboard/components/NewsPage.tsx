"use client";

import { useState, FormEvent, ChangeEvent } from "react";
import axios from "axios";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Newspaper,
  Search,
  Loader2,
  ExternalLink,
  AlertCircle,
} from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";

const NEWS_API_KEY = "pub_697250a7137392bf26a984041e3cd4dda70fd";

interface NewsItem {
  title: string;
  description: string;
  link: string;
}

const NewsPage = () => {
  const [newsData, setNewsData] = useState<NewsItem[]>([]);
  const [region, setRegion] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>("");

  const fetchNews = async (query: string) => {
    setLoading(true);
    setError("");
    setNewsData([]);

    try {
      const response = await axios.get(
        `https://newsdata.io/api/1/news?apikey=${NEWS_API_KEY}&q=${query}`
      );

      if (
        response.data.status === "success" &&
        response.data.results.length > 0
      ) {
        setNewsData(response.data.results);
      } else {
        setError("No news found for this region.");
      }
    } catch (err) {
      console.error("Error fetching news:", err);
      setError("Failed to fetch news. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (region.trim() === "") {
      setError("Please enter a valid region.");
      return;
    }
    fetchNews(region);
  };

  const handleInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    setRegion(e.target.value);
    setError("");
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2.5 rounded-xl bg-gradient-to-br from-teal-50 to-teal-100/50 dark:from-teal-950/40 dark:to-teal-900/20">
          <Newspaper className="h-6 w-6 text-teal-700 dark:text-teal-400" />
        </div>
        <div>
          <h2 className="text-3xl font-bold text-gray-900 dark:text-gray-100">
            Latest City News
          </h2>
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
            Stay updated with latest development updates
          </p>
        </div>
      </div>

      <Card className="bg-[#FEFEFE] dark:bg-slate-900/80 backdrop-blur-sm border border-gray-200/60 dark:border-slate-700/60 shadow-md shadow-teal-500/5 dark:shadow-teal-500/10 rounded-2xl">
        <CardHeader>
          <CardTitle className="text-gray-900 dark:text-gray-100 flex items-center gap-2">
            <Search className="h-5 w-5 text-teal-700 dark:text-teal-400" />
            Search News
          </CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSearch} className="flex gap-2">
            <Input
              type="text"
              placeholder="Enter region (e.g., Andheri, Mumbai)"
              value={region}
              onChange={handleInputChange}
              className="bg-[#FEFEFE] dark:bg-slate-900/80 border-gray-200/60 dark:border-slate-700/60 text-gray-900 dark:text-gray-100 placeholder:text-gray-400 dark:placeholder:text-gray-500 rounded-xl"
              disabled={loading}
            />
            <Button
              type="submit"
              disabled={loading || !region.trim()}
              className="bg-teal-700 hover:bg-teal-800 dark:bg-teal-600 dark:hover:bg-teal-700 text-white rounded-xl"
            >
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                  Searching...
                </>
              ) : (
                <>
                  <Search className="h-4 w-4 mr-2" />
                  Search
                </>
              )}
            </Button>
          </form>

          {error && (
            <Alert className="mt-4 bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-800">
              <AlertCircle className="h-4 w-4 text-red-600 dark:text-red-400" />
              <AlertDescription className="text-red-600 dark:text-red-400">
                {error}
              </AlertDescription>
            </Alert>
          )}
        </CardContent>
      </Card>

      {loading && newsData.length === 0 && (
        <Card className="bg-[#FEFEFE] dark:bg-slate-900/80 backdrop-blur-sm border border-gray-200/60 dark:border-slate-700/60 shadow-md shadow-teal-500/5 dark:shadow-teal-500/10 rounded-2xl">
          <CardContent className="flex items-center justify-center py-12">
            <div className="flex flex-col items-center gap-4">
              <Loader2 className="h-8 w-8 animate-spin text-teal-600 dark:text-teal-400" />
              <p className="text-gray-600 dark:text-gray-400">
                Fetching news...
              </p>
            </div>
          </CardContent>
        </Card>
      )}

      {newsData.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {newsData.map((news, index) => (
            <Card
              key={index}
              className="bg-[#FEFEFE] dark:bg-slate-800/80 border border-gray-200/60 dark:border-slate-700/60 hover:border-teal-500/60 dark:hover:border-teal-400/60 transition-all duration-200 hover:shadow-md rounded-2xl"
            >
              <CardHeader>
                <CardTitle className="text-lg font-semibold text-gray-900 dark:text-gray-100 line-clamp-2">
                  {news.title}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-gray-600 dark:text-gray-400 text-sm line-clamp-3">
                  {news.description || "No description available."}
                </p>
                <Button
                  onClick={() => window.open(news.link, "_blank")}
                  variant="outline"
                  className="w-full border-teal-600 dark:border-teal-400 text-teal-600 dark:text-teal-400 hover:bg-teal-50 dark:hover:bg-teal-900/20"
                >
                  <ExternalLink className="h-4 w-4 mr-2" />
                  Read More
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};

export default NewsPage;
