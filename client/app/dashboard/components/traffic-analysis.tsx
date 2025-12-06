"use client";
import { useEffect, useRef, useState } from "react";
import Script from "next/script";
import { Chart } from "react-google-charts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { RefreshCw, MapPin, TrendingUp } from "lucide-react";
import { chartColors, lineChartColors } from "./chart-colors";

const TrafficMap = () => {
  const mapRef = useRef<HTMLDivElement>(null);
  const [map, setMap] = useState<google.maps.Map | null>(null);
  const [directionsRendererFastest, setDirectionsRendererFastest] =
    useState<google.maps.DirectionsRenderer | null>(null);
  const [directionsRendererShortest, setDirectionsRendererShortest] =
    useState<google.maps.DirectionsRenderer | null>(null);
  const [congestionData, setCongestionData] = useState<(string | number)[][]>([
    ["Time", "Congestion Level"],
  ]);
  const [isRefreshing, setIsRefreshing] = useState(false);

  const API_KEY = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;

  useEffect(() => {
    if (typeof window === "undefined" || !API_KEY) return;

    const initMap = () => {
      if (!mapRef.current || typeof google === "undefined") return;

      const newMap = new google.maps.Map(mapRef.current, {
        center: { lat: 19.076, lng: 72.8777 }, // Mumbai
        zoom: 12,
        styles: [
          {
            featureType: "all",
            elementType: "geometry",
            stylers: [{ color: "#f5f5f5" }],
          },
        ],
      });

      setMap(newMap);

      const trafficLayer = new google.maps.TrafficLayer();
      trafficLayer.setMap(newMap);

      const rendererFastest = new google.maps.DirectionsRenderer({
        polylineOptions: { strokeColor: lineChartColors[0], strokeWeight: 4 },
      });
      rendererFastest.setMap(newMap);
      setDirectionsRendererFastest(rendererFastest);

      const rendererShortest = new google.maps.DirectionsRenderer({
        polylineOptions: { strokeColor: lineChartColors[1], strokeWeight: 4 },
      });
      rendererShortest.setMap(newMap);
      setDirectionsRendererShortest(rendererShortest);

      fetchTrafficRoute(); // Fetch traffic data on mount
    };

    const loadGoogleMapsScript = () => {
      if (typeof google !== "undefined" && google.maps) {
        initMap();
      } else {
        const script = document.createElement("script");
        script.src = `https://maps.googleapis.com/maps/api/js?key=${API_KEY}&callback=initMap&libraries=places`;
        script.async = true;
        document.body.appendChild(script);
        window.initMap = initMap;
      }
    };

    loadGoogleMapsScript();

    const interval = setInterval(fetchTrafficRoute, 300000); // Refresh every 5 mins
    return () => clearInterval(interval);
  }, [API_KEY]);

  const fetchTrafficRoute = async () => {
    if (
      !map ||
      !directionsRendererFastest ||
      !directionsRendererShortest ||
      !API_KEY
    )
      return;

    setIsRefreshing(true);
    const url = `https://routes.googleapis.com/directions/v2:computeRoutes?key=${API_KEY}`;

    const requestBodyFastest = {
      origin: {
        location: { latLng: { latitude: 19.076, longitude: 72.8777 } },
      },
      destination: {
        location: { latLng: { latitude: 19.2183, longitude: 72.9781 } },
      },
      travelMode: "DRIVE",
      routingPreference: "TRAFFIC_AWARE_OPTIMAL",
      departureTime: new Date().toISOString(),
    };

    const requestBodyShortest = {
      ...requestBodyFastest,
      routingPreference: "SHORTEST",
    };

    try {
      const [fastestResponse, shortestResponse] = await Promise.all([
        fetch(url, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(requestBodyFastest),
        }),
        fetch(url, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(requestBodyShortest),
        }),
      ]);

      const fastestData = await fastestResponse.json();
      const shortestData = await shortestResponse.json();

      if (fastestData.routes?.length && shortestData.routes?.length) {
        plotRoute(fastestData.routes[0], directionsRendererFastest);
        plotRoute(shortestData.routes[0], directionsRendererShortest);
        updateCongestionData(fastestData.routes[0].travelAdvisory?.delay ?? 0);
      }
    } catch (error) {
      console.error("Error fetching traffic-aware routes:", error);
    } finally {
      setIsRefreshing(false);
    }
  };

  const plotRoute = (
    route: any,
    renderer: google.maps.DirectionsRenderer | null
  ) => {
    if (!renderer || !map) return;
    const directionsService = new google.maps.DirectionsService();
    directionsService.route(
      {
        origin: { lat: 19.076, lng: 72.8777 },
        destination: { lat: 19.2183, lng: 72.9781 },
        travelMode: google.maps.TravelMode.DRIVING,
      },
      (result, status) => {
        if (status === "OK" && result) {
          renderer.setDirections(result);
        } else {
          console.error("Directions request failed:", status);
        }
      }
    );
  };

  const updateCongestionData = (delay: number) => {
    setCongestionData((prev) => {
      const newData = [...prev, [new Date().toLocaleTimeString(), delay]];
      // Keep only last 20 data points
      return newData.slice(-20);
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-gradient-to-br from-teal-50 to-teal-100/50 dark:from-teal-950/40 dark:to-teal-900/20">
            <MapPin className="h-6 w-6 text-teal-700 dark:text-teal-400" />
          </div>
          <div>
            <h2 className="text-3xl font-bold text-gray-900 dark:text-gray-100">
              Traffic Analysis
            </h2>
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
              Real-time traffic monitoring and route optimization
            </p>
          </div>
        </div>
        <Button
          onClick={fetchTrafficRoute}
          disabled={isRefreshing}
          className="bg-teal-700 hover:bg-teal-800 dark:bg-teal-600 dark:hover:bg-teal-700 text-white rounded-xl"
        >
          <RefreshCw
            className={`h-4 w-4 mr-2 ${isRefreshing ? "animate-spin" : ""}`}
          />
          Refresh
        </Button>
      </div>

      {/* Google Maps Script */}
      {API_KEY && (
        <Script
          src={`https://maps.googleapis.com/maps/api/js?key=${API_KEY}&callback=initMap&libraries=places`}
          strategy="beforeInteractive"
        />
      )}

      <Card className="bg-[#FEFEFE] dark:bg-slate-900/80 backdrop-blur-sm border border-gray-200/60 dark:border-slate-700/60 shadow-md shadow-teal-500/5 dark:shadow-teal-500/10 rounded-2xl">
        <CardHeader className="pb-4">
          <CardTitle className="text-gray-900 dark:text-gray-100 flex items-center gap-2 text-lg">
            <MapPin className="h-5 w-5 text-teal-700 dark:text-teal-400" />
            Traffic Map
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div
            ref={mapRef}
            className="w-full h-[500px] rounded-xl overflow-hidden border border-gray-200/60 dark:border-slate-700/60"
          />
          {!API_KEY && (
            <div className="flex items-center justify-center h-[500px] text-gray-500 dark:text-gray-400">
              <p>Google Maps API key is required to display the map.</p>
            </div>
          )}
        </CardContent>
      </Card>

      <Card className="bg-[#FEFEFE] dark:bg-slate-900/80 backdrop-blur-sm border border-gray-200/60 dark:border-slate-700/60 shadow-md shadow-teal-500/5 dark:shadow-teal-500/10 rounded-2xl">
        <CardHeader className="pb-4">
          <CardTitle className="text-gray-900 dark:text-gray-100 flex items-center gap-2 text-lg">
            <TrendingUp className="h-5 w-5 text-teal-700 dark:text-teal-400" />
            Congestion Trends
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Chart
            width={"100%"}
            height={"400px"}
            chartType="LineChart"
            loader={
              <div className="flex items-center justify-center h-[400px] text-gray-600 dark:text-gray-400">
                Loading Chart...
              </div>
            }
            data={congestionData}
            options={{
              hAxis: {
                title: "Time",
                titleTextStyle: { color: "#6b7280" },
                textStyle: { color: "#6b7280" },
              },
              vAxis: {
                title: "Congestion Level (Seconds Delay)",
                titleTextStyle: { color: "#6b7280" },
                textStyle: { color: "#6b7280" },
              },
              colors: [lineChartColors[0]],
              legend: { position: "bottom", textStyle: { color: "#6b7280" } },
              backgroundColor: "transparent",
              chartArea: { width: "80%", height: "70%" },
              lineWidth: 3,
              pointSize: 5,
            }}
          />
        </CardContent>
      </Card>
    </div>
  );
};

export default TrafficMap;
