import { onCLS, onFCP, onLCP, onTTFB, onINP, Metric } from "web-vitals";

// Performance monitoring configuration
const PERFORMANCE_ENDPOINT = "/api/analytics"; // Replace with actual endpoint
const ENABLE_CONSOLE_LOG = true; // Set to false in production

// Send metrics to analytics service
function sendToAnalytics(metric: Metric) {
  const body = JSON.stringify({
    name: metric.name,
    value: metric.value,
    rating: metric.rating,
    delta: metric.delta,
    id: metric.id,
    navigationType: metric.navigationType,
    timestamp: Date.now(),
    url: window.location.href,
  });

  // Log to console in development
  if (ENABLE_CONSOLE_LOG) {
    console.log(`[Performance] ${metric.name}:`, {
      value: metric.value,
      rating: metric.rating,
      delta: metric.delta,
    });
  }

  // Send to analytics endpoint (example - adjust based on your backend)
  if (typeof navigator !== "undefined" && navigator.sendBeacon) {
    navigator.sendBeacon(PERFORMANCE_ENDPOINT, body);
  } else {
    fetch(PERFORMANCE_ENDPOINT, {
      method: "POST",
      body,
      headers: { "Content-Type": "application/json" },
      keepalive: true,
    }).catch((err) => {
      if (ENABLE_CONSOLE_LOG) {
        console.error("Failed to send analytics:", err);
      }
    });
  }
}

// Initialize performance monitoring
export function initPerformanceMonitoring() {
  // Core Web Vitals
  onCLS(sendToAnalytics); // Cumulative Layout Shift
  onINP(sendToAnalytics); // Interaction to Next Paint (new standard for responsiveness)
  onLCP(sendToAnalytics); // Largest Contentful Paint
  onFCP(sendToAnalytics); // First Contentful Paint
  onTTFB(sendToAnalytics); // Time to First Byte

  // Log initialization
  if (ENABLE_CONSOLE_LOG) {
    console.log("[Performance] Monitoring initialized");
  }
}

// Get performance ratings with colors
export function getPerformanceRating(metric: string, value: number): {
  rating: string;
  color: string;
} {
  const thresholds: Record<string, { good: number; needsImprovement: number }> =
    {
      CLS: { good: 0.1, needsImprovement: 0.25 },
      INP: { good: 200, needsImprovement: 500 },
      LCP: { good: 2500, needsImprovement: 4000 },
      FCP: { good: 1800, needsImprovement: 3000 },
      TTFB: { good: 800, needsImprovement: 1800 },
    };

  const threshold = thresholds[metric];
  if (!threshold) {
    return { rating: "unknown", color: "gray" };
  }

  if (value <= threshold.good) {
    return { rating: "good", color: "green" };
  } else if (value <= threshold.needsImprovement) {
    return { rating: "needs-improvement", color: "orange" };
  } else {
    return { rating: "poor", color: "red" };
  }
}

// Custom performance markers
export function markPerformance(name: string) {
  if (typeof performance !== "undefined" && performance.mark) {
    performance.mark(name);
  }
}

export function measurePerformance(
  name: string,
  startMark: string,
  endMark: string
) {
  if (typeof performance !== "undefined" && performance.measure) {
    try {
      performance.measure(name, startMark, endMark);
      const measure = performance.getEntriesByName(name)[0];
      if (ENABLE_CONSOLE_LOG) {
        console.log(`[Performance] ${name}: ${measure.duration.toFixed(2)}ms`);
      }
      return measure.duration;
    } catch (error) {
      if (ENABLE_CONSOLE_LOG) {
        console.error("Performance measurement failed:", error);
      }
    }
  }
  return 0;
}

// Monitor route changes performance
export function monitorRouteChange(routeName: string) {
  markPerformance(`route-${routeName}-start`);

  return () => {
    markPerformance(`route-${routeName}-end`);
    measurePerformance(
      `Route: ${routeName}`,
      `route-${routeName}-start`,
      `route-${routeName}-end`
    );
  };
}