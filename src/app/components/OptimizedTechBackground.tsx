import { useRef, useEffect, useState } from "react";
import { usePerformance, useIntersectionObserver, useTabVisible } from "../hooks/usePerformance";

interface OptimizedTechBackgroundProps {
  intensity?: "low" | "medium" | "high";
  className?: string;
}

export function OptimizedTechBackground({ 
  intensity = "medium", 
  className = "" 
}: OptimizedTechBackgroundProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationFrameRef = useRef<number>();
  const lastFrameTimeRef = useRef<number>(0);
  
  const { enableBackgroundAnimation, deviceTier } = usePerformance();
  const isVisible = useIntersectionObserver(containerRef);
  const isTabVisible = useTabVisible();
  
  const shouldAnimate = enableBackgroundAnimation && isVisible && isTabVisible;

  // Adjust intensity based on device tier
  const effectiveIntensity = deviceTier === 'low' ? 'low' : 
                            deviceTier === 'medium' ? 'medium' : 
                            intensity;

  // Reduced particle counts (50-70% less)
  const particleCount = effectiveIntensity === "low" ? 5 : 
                       effectiveIntensity === "medium" ? 8 : 12;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !shouldAnimate) return;

    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    // Set canvas size
    const resizeCanvas = () => {
      const { width, height } = containerRef.current?.getBoundingClientRect() || { width: 0, height: 0 };
      canvas.width = width;
      canvas.height = height;
    };
    
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Particle system
    class Particle {
      x: number;
      y: number;
      vx: number;
      vy: number;
      size: number;
      opacity: number;
      opacityDirection: number;

      constructor(canvasWidth: number, canvasHeight: number) {
        this.x = Math.random() * canvasWidth;
        this.y = Math.random() * canvasHeight;
        this.vx = (Math.random() - 0.5) * 0.3;
        this.vy = (Math.random() - 0.5) * 0.3;
        this.size = Math.random() * 2 + 1;
        this.opacity = Math.random() * 0.3 + 0.1;
        this.opacityDirection = Math.random() > 0.5 ? 0.002 : -0.002;
      }

      update(canvasWidth: number, canvasHeight: number) {
        this.x += this.vx;
        this.y += this.vy;
        
        // Wrap around edges
        if (this.x < 0) this.x = canvasWidth;
        if (this.x > canvasWidth) this.x = 0;
        if (this.y < 0) this.y = canvasHeight;
        if (this.y > canvasHeight) this.y = 0;

        // Pulse opacity
        this.opacity += this.opacityDirection;
        if (this.opacity <= 0.1 || this.opacity >= 0.4) {
          this.opacityDirection *= -1;
        }
      }

      draw(ctx: CanvasRenderingContext2D) {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(96, 165, 250, ${this.opacity})`;
        ctx.fill();
      }
    }

    // Create particles
    const particles: Particle[] = [];
    for (let i = 0; i < particleCount; i++) {
      particles.push(new Particle(canvas.width, canvas.height));
    }

    // Throttle to 30 FPS (1000ms / 30fps = ~33ms per frame)
    const targetFPS = 30;
    const frameInterval = 1000 / targetFPS;

    // Animation loop
    const animate = (currentTime: number) => {
      const elapsed = currentTime - lastFrameTimeRef.current;

      // Only render if enough time has passed (throttling)
      if (elapsed >= frameInterval) {
        lastFrameTimeRef.current = currentTime - (elapsed % frameInterval);

        // Clear canvas
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        // Update and draw particles
        particles.forEach(particle => {
          particle.update(canvas.width, canvas.height);
          particle.draw(ctx);
        });

        // Draw connections between nearby particles
        ctx.strokeStyle = 'rgba(96, 165, 250, 0.15)';
        ctx.lineWidth = 1;
        
        for (let i = 0; i < particles.length; i++) {
          for (let j = i + 1; j < particles.length; j++) {
            const dx = particles[i].x - particles[j].x;
            const dy = particles[i].y - particles[j].y;
            const distance = Math.sqrt(dx * dx + dy * dy);

            // Only draw connections within 150px
            if (distance < 150) {
              ctx.beginPath();
              ctx.moveTo(particles[i].x, particles[i].y);
              ctx.lineTo(particles[j].x, particles[j].y);
              ctx.globalAlpha = (1 - distance / 150) * 0.3;
              ctx.stroke();
              ctx.globalAlpha = 1;
            }
          }
        }
      }

      animationFrameRef.current = requestAnimationFrame(animate);
    };

    animationFrameRef.current = requestAnimationFrame(animate);

    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
      window.removeEventListener('resize', resizeCanvas);
    };
  }, [shouldAnimate, particleCount]);

  // If background animation is disabled, show static gradient
  if (!enableBackgroundAnimation) {
    return (
      <div ref={containerRef} className={`absolute inset-0 overflow-hidden ${className}`}>
        <div 
          className="absolute inset-0" 
          style={{ 
            background: 'linear-gradient(135deg, #020617 0%, #0B1220 50%, #0B2A6F 100%)' 
          }} 
        />
        <div 
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(37, 99, 235, 0.4) 1px, transparent 0)',
            backgroundSize: '60px 60px'
          }}
        />
      </div>
    );
  }

  return (
    <div ref={containerRef} className={`absolute inset-0 overflow-hidden ${className}`}>
      {/* Base Gradient - No animation */}
      <div 
        className="absolute inset-0" 
        style={{ 
          background: 'linear-gradient(135deg, #020617 0%, #0B1220 50%, #0B2A6F 100%)' 
        }} 
      />

      {/* Static Grid Pattern - No animation to reduce GPU load */}
      <div
        className="absolute inset-0 opacity-[0.12]"
        style={{
          backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(37, 99, 235, 0.4) 1px, transparent 0)',
          backgroundSize: '60px 60px'
        }}
      />
      
      {/* Canvas for optimized particle animation */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full"
        style={{ opacity: 0.6 }}
      />
      
      {/* Subtle glow effects - CSS only, no JS animation */}
      <div 
        className="absolute top-1/4 right-1/4 w-[500px] h-[500px] rounded-full blur-[100px] opacity-20"
        style={{ 
          background: 'radial-gradient(circle, rgba(37, 99, 235, 0.4) 0%, transparent 70%)',
          animation: 'pulse 10s ease-in-out infinite'
        }}
      />
      <div 
        className="absolute bottom-1/4 left-1/4 w-[400px] h-[400px] rounded-full blur-[80px] opacity-15"
        style={{ 
          background: 'radial-gradient(circle, rgba(34, 211, 238, 0.3) 0%, transparent 70%)',
          animation: 'pulse 12s ease-in-out infinite 2s'
        }}
      />
      
      {/* Readability overlay */}
      <div 
        className="absolute inset-0" 
        style={{
          background: `
            radial-gradient(ellipse 800px 600px at center, transparent 0%, rgba(2, 6, 23, 0.3) 50%, rgba(2, 6, 23, 0.6) 100%),
            radial-gradient(circle 400px at center, rgba(2, 6, 23, 0.5) 0%, transparent 100%)
          `,
        }}
      />
      
      {/* Text protection layer */}
      <div 
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-5xl h-[500px]"
        style={{
          background: 'radial-gradient(ellipse at center, rgba(2, 6, 23, 0.4) 0%, transparent 70%)',
          pointerEvents: 'none',
        }}
      />

      {/* CSS Keyframes for subtle pulse */}
      <style>{`
        @keyframes pulse {
          0%, 100% { 
            transform: scale(1);
            opacity: 0.2;
          }
          50% { 
            transform: scale(1.1);
            opacity: 0.3;
          }
        }
      `}</style>
    </div>
  );
}
