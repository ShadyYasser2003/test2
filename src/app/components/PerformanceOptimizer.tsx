import { Helmet } from "react-helmet-async";

/**
 * PerformanceOptimizer Component
 * Adds performance optimization meta tags and resource hints
 */
export function PerformanceOptimizer() {
  return (
    <Helmet>
      {/* DNS Prefetch - Resolve DNS early for external domains */}
      <link rel="dns-prefetch" href="https://fonts.googleapis.com" />
      <link rel="dns-prefetch" href="https://fonts.gstatic.com" />

      {/* Preconnect - Establish early connections to important third-party origins */}
      <link rel="preconnect" href="https://fonts.googleapis.com" crossOrigin="anonymous" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />

      {/* Resource Hints */}
      <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover" />

      {/* Performance Hints */}
      <meta httpEquiv="x-dns-prefetch-control" content="on" />

      {/* Optimize font loading */}
      <link rel="preload" as="style" href="https://fonts.googleapis.com/css2?family=Cairo:wght@300;400;600;700&display=swap" />
    </Helmet>
  );
}
