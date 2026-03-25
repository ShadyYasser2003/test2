import { useState, useEffect } from 'react';

interface PerformanceConfig {
  enableAnimations: boolean;
  enableBackgroundAnimation: boolean;
  deviceTier: 'low' | 'medium' | 'high';
  prefersReducedMotion: boolean;
}

export function usePerformance(): PerformanceConfig {
  const [config, setConfig] = useState<PerformanceConfig>({
    enableAnimations: true,
    enableBackgroundAnimation: true,
    deviceTier: 'high',
    prefersReducedMotion: false
  });

  useEffect(() => {
    // Check for reduced motion preference
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    
    // Detect device tier based on multiple factors
    const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
    const hardwareConcurrency = navigator.hardwareConcurrency || 2;
    const deviceMemory = (navigator as any).deviceMemory || 4;
    
    // Calculate device tier
    let deviceTier: 'low' | 'medium' | 'high' = 'high';
    
    if (isMobile || hardwareConcurrency <= 2 || deviceMemory <= 2) {
      deviceTier = 'low';
    } else if (hardwareConcurrency <= 4 || deviceMemory <= 4) {
      deviceTier = 'medium';
    }
    
    // Determine if animations should be enabled
    const enableAnimations = !prefersReducedMotion && deviceTier !== 'low';
    const enableBackgroundAnimation = !prefersReducedMotion && deviceTier === 'high';
    
    setConfig({
      enableAnimations,
      enableBackgroundAnimation,
      deviceTier,
      prefersReducedMotion
    });
  }, []);

  return config;
}

// Hook to detect if element is visible
export function useIntersectionObserver(
  elementRef: React.RefObject<HTMLElement>,
  options?: IntersectionObserverInit
): boolean {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const element = elementRef.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
      },
      { threshold: 0.1, ...options }
    );

    observer.observe(element);

    return () => {
      observer.disconnect();
    };
  }, [elementRef, options]);

  return isVisible;
}

// Hook to detect if tab is active
export function useTabVisible(): boolean {
  const [isVisible, setIsVisible] = useState(!document.hidden);

  useEffect(() => {
    const handleVisibilityChange = () => {
      setIsVisible(!document.hidden);
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);

    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, []);

  return isVisible;
}
