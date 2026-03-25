import { RouterProvider } from "react-router";
import { router } from "./routes.tsx";
import { LanguageProvider } from "./context/LanguageContext.tsx";
import { AuthProvider } from "./context/AuthContext.tsx";
import { Toaster } from "sonner";
import { HelmetProvider } from "react-helmet-async";
import { ErrorBoundary } from "./components/ErrorBoundary.tsx";
import { PerformanceDashboard } from "./components/PerformanceDashboard.tsx";
import { PerformanceOptimizer } from "./components/PerformanceOptimizer.tsx";
import { useEffect } from "react";
import { initPerformanceMonitoring } from "./utils/performance.ts";

export default function App() {
  useEffect(() => {
    // Initialize Web Vitals performance monitoring
    initPerformanceMonitoring();
  }, []);

  return (
    <ErrorBoundary>
      <HelmetProvider>
        <PerformanceOptimizer />
        <LanguageProvider>
          <AuthProvider>
            <RouterProvider router={router} />
            <Toaster position="top-center" richColors closeButton />
            <PerformanceDashboard />
          </AuthProvider>
        </LanguageProvider>
      </HelmetProvider>
    </ErrorBoundary>
  );
}