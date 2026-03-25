import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, Activity, Zap } from "lucide-react";

interface PerformanceMetric {
  name: string;
  value: number;
  rating: string;
}

export function PerformanceDashboard() {
  const [isOpen, setIsOpen] = useState(false);
  const [metrics, setMetrics] = useState<PerformanceMetric[]>([]);
  const [isDevelopment, setIsDevelopment] = useState(false);

  useEffect(() => {
    // Only show in development mode
    setIsDevelopment(window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1");
  }, []);

  useEffect(() => {
    if (!isDevelopment) return;

    const handlePerformanceEntry = () => {
      if (typeof performance !== "undefined") {
        const perfData: PerformanceMetric[] = [];

        // Get navigation timing
        const navigation = performance.getEntriesByType("navigation")[0] as PerformanceNavigationTiming;
        if (navigation) {
          const ttfb = navigation.responseStart - navigation.requestStart;
          const domContentLoaded = navigation.domContentLoadedEventEnd - navigation.fetchStart;
          const loadComplete = navigation.loadEventEnd - navigation.fetchStart;

          perfData.push(
            { name: "TTFB", value: Math.round(ttfb), rating: getRating("TTFB", ttfb) },
            { name: "DOM Ready", value: Math.round(domContentLoaded), rating: getRating("FCP", domContentLoaded) },
            { name: "Load Complete", value: Math.round(loadComplete), rating: getRating("LCP", loadComplete) }
          );
        }

        setMetrics(perfData);
      }
    };

    // Initial check
    handlePerformanceEntry();

    // Update on page load
    window.addEventListener("load", handlePerformanceEntry);

    return () => {
      window.removeEventListener("load", handlePerformanceEntry);
    };
  }, [isDevelopment]);

  const getRating = (metric: string, value: number): string => {
    const thresholds: Record<string, { good: number; needsImprovement: number }> = {
      TTFB: { good: 800, needsImprovement: 1800 },
      FCP: { good: 1800, needsImprovement: 3000 },
      LCP: { good: 2500, needsImprovement: 4000 },
    };

    const threshold = thresholds[metric];
    if (!threshold) return "unknown";

    if (value <= threshold.good) return "good";
    if (value <= threshold.needsImprovement) return "needs-improvement";
    return "poor";
  };

  const getRatingColor = (rating: string): string => {
    switch (rating) {
      case "good":
        return "text-green-400 bg-green-400/10";
      case "needs-improvement":
        return "text-yellow-400 bg-yellow-400/10";
      case "poor":
        return "text-red-400 bg-red-400/10";
      default:
        return "text-gray-400 bg-gray-400/10";
    }
  };

  if (!isDevelopment) return null;

  return (
    <>
      {/* Floating Button */}
      <motion.button
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-24 left-4 z-50 w-12 h-12 rounded-full bg-gradient-to-br from-purple-600 to-blue-600 text-white shadow-lg flex items-center justify-center hover:shadow-xl transition-shadow"
        title="Performance Dashboard"
      >
        <Activity className="w-5 h-5" />
      </motion.button>

      {/* Performance Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, x: -100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100 }}
            className="fixed bottom-40 left-4 z-50 w-80 bg-gray-900/95 backdrop-blur-lg rounded-2xl shadow-2xl border border-white/10 overflow-hidden"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b border-white/10">
              <div className="flex items-center gap-2">
                <Zap className="w-5 h-5 text-yellow-400" />
                <h3 className="text-white font-semibold">Performance</h3>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="text-gray-400 hover:text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Metrics */}
            <div className="p-4 space-y-3">
              {metrics.length === 0 ? (
                <p className="text-gray-400 text-sm text-center py-4">
                  Loading metrics...
                </p>
              ) : (
                metrics.map((metric) => (
                  <div
                    key={metric.name}
                    className="flex items-center justify-between p-3 rounded-lg bg-white/5 hover:bg-white/10 transition-colors"
                  >
                    <div>
                      <p className="text-white text-sm font-medium">{metric.name}</p>
                      <p className="text-gray-400 text-xs">{metric.value}ms</p>
                    </div>
                    <div className={`px-3 py-1 rounded-full text-xs font-medium ${getRatingColor(metric.rating)}`}>
                      {metric.rating === "good" && "Good"}
                      {metric.rating === "needs-improvement" && "Fair"}
                      {metric.rating === "poor" && "Poor"}
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Footer */}
            <div className="p-3 bg-white/5 border-t border-white/10">
              <p className="text-gray-400 text-xs text-center">
                Dev Mode Only • Core Web Vitals
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
