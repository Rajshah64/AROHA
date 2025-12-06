"use client";

import { useState, useEffect } from "react";
import { motion } from "motion/react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { MessageSquare, Search, MapPin } from "lucide-react";
import reviews from "../../../../server/Backend/review.json";

interface Review {
  region: string;
  comment: string;
}

const Feedback = () => {
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [filteredReviews, setFilteredReviews] = useState<Review[]>([]);

  useEffect(() => {
    if (searchTerm === "") {
      setFilteredReviews([]);
    } else {
      const filtered = reviews.filter((review: Review) =>
        review.region.toLowerCase().includes(searchTerm.toLowerCase())
      );
      setFilteredReviews(filtered);
    }
  }, [searchTerm]);

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2.5 rounded-xl bg-gradient-to-br from-teal-50 to-teal-100/50 dark:from-teal-950/40 dark:to-teal-900/20">
          <MessageSquare className="h-6 w-6 text-teal-700 dark:text-teal-400" />
        </div>
        <div>
          <h2 className="text-3xl font-bold text-gray-900 dark:text-gray-100">
            City Feedbacks
          </h2>
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
            View feedback and reviews from different regions
          </p>
        </div>
      </div>

      <Card className="bg-[#FEFEFE] dark:bg-slate-900/80 backdrop-blur-sm border border-gray-200/60 dark:border-slate-700/60 shadow-md shadow-teal-500/5 dark:shadow-teal-500/10 rounded-2xl">
        <CardHeader>
          <CardTitle className="text-gray-900 dark:text-gray-100 flex items-center gap-2">
            <Search className="h-5 w-5 text-teal-700 dark:text-teal-400" />
            Search Feedback
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Input
            type="text"
            placeholder="Enter city name to search feedback..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="bg-[#FEFEFE] dark:bg-slate-900/80 border-gray-200/60 dark:border-slate-700/60 text-gray-900 dark:text-gray-100 placeholder:text-gray-400 dark:placeholder:text-gray-500 rounded-xl"
          />
        </CardContent>
      </Card>

      {filteredReviews.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredReviews.map((review, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
            >
              <Card className="bg-[#FEFEFE] dark:bg-slate-800/80 border border-gray-200/60 dark:border-slate-700/60 hover:border-teal-500/60 dark:hover:border-teal-400/60 transition-all duration-200 hover:shadow-md rounded-2xl">
                <CardHeader>
                  <CardTitle className="text-gray-900 dark:text-gray-100 flex items-center gap-2">
                    <MapPin className="h-5 w-5 text-teal-700 dark:text-teal-400" />
                    {review.region}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                    {review.comment}
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      ) : searchTerm ? (
        <Card className="bg-[#FEFEFE] dark:bg-slate-900/80 backdrop-blur-sm border border-gray-200/60 dark:border-slate-700/60 shadow-md shadow-teal-500/5 dark:shadow-teal-500/10 rounded-2xl">
          <CardContent className="py-12">
            <div className="flex flex-col items-center justify-center text-center">
              <MessageSquare className="h-12 w-12 text-gray-400 dark:text-gray-500 mb-4" />
              <p className="text-gray-600 dark:text-gray-400">
                No feedbacks found for "{searchTerm}".
              </p>
            </div>
          </CardContent>
        </Card>
      ) : (
        <Card className="bg-[#FEFEFE] dark:bg-slate-900/80 backdrop-blur-sm border border-gray-200/60 dark:border-slate-700/60 shadow-md shadow-teal-500/5 dark:shadow-teal-500/10 rounded-2xl">
          <CardContent className="py-12">
            <div className="flex flex-col items-center justify-center text-center">
              <Search className="h-12 w-12 text-gray-400 dark:text-gray-500 mb-4" />
              <p className="text-gray-600 dark:text-gray-400">
                Enter a city name above to search for feedbacks.
              </p>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default Feedback;
