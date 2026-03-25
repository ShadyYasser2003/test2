import { motion } from "motion/react";

interface TechBackgroundProps {
  intensity?: "low" | "medium" | "high";
  className?: string;
}

export function TechBackground({ intensity = "medium", className = "" }: TechBackgroundProps) {
  const particleCount = intensity === "low" ? 15 : intensity === "medium" ? 25 : 35;
  const nodeCount = intensity === "low" ? 12 : intensity === "medium" ? 18 : 24;
  const lineCount = intensity === "low" ? 10 : intensity === "medium" ? 15 : 20;

  return (
    <div className={`absolute inset-0 overflow-hidden ${className}`}>
      {/* BG_BaseGradient */}
      <div 
        className="absolute inset-0" 
        style={{ 
          background: 'linear-gradient(135deg, #020617 0%, #0B1220 50%, #0B2A6F 100%)' 
        }} 
      />

      {/* BG_SubtleGridDots - Animated Dots Grid */}
      <motion.div
        animate={{
          backgroundPosition: ["0px 0px", "60px 60px"],
        }}
        transition={{
          duration: 30,
          repeat: Infinity,
          ease: "linear",
        }}
        className="absolute inset-0 opacity-[0.15]"
        style={{
          backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(37, 99, 235, 0.3) 1px, transparent 0)',
          backgroundSize: '60px 60px'
        }}
      />
      
      {/* BG_Particles - Floating Particles */}
      {[...Array(particleCount)].map((_, i) => (
        <motion.div
          key={`particle-${i}`}
          animate={{
            y: [0, -100, 0],
            x: [0, Math.random() * 50 - 25, 0],
            opacity: [0.1, 0.3, 0.1],
          }}
          transition={{
            duration: 15 + Math.random() * 10,
            repeat: Infinity,
            ease: "easeInOut",
            delay: Math.random() * 5,
          }}
          className="absolute w-1 h-1 bg-blue-400 rounded-full blur-sm"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
        />
      ))}
      
      {/* BG_NetworkNodes - Connection Nodes (Enhanced Visibility) */}
      <svg className="absolute inset-0 w-full h-full">
        <defs>
          <filter id="nodeGlow">
            <feGaussianBlur stdDeviation="2" result="coloredBlur"/>
            <feMerge>
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>
        
        {/* Generate nodes with positions */}
        {(() => {
          const nodes = [...Array(nodeCount)].map(() => ({
            x: 10 + Math.random() * 80,
            y: 10 + Math.random() * 80,
            size: Math.random() > 0.7 ? 5 : 3,
          }));
          
          return (
            <>
              {/* Connection Lines between nearby nodes */}
              {nodes.map((node1, i) => 
                nodes.slice(i + 1).map((node2, j) => {
                  const distance = Math.sqrt(
                    Math.pow(node1.x - node2.x, 2) + Math.pow(node1.y - node2.y, 2)
                  );
                  
                  // Only connect nodes within 25% distance
                  if (distance < 25) {
                    return (
                      <motion.line
                        key={`connection-${i}-${j}`}
                        x1={`${node1.x}%`}
                        y1={`${node1.y}%`}
                        x2={`${node2.x}%`}
                        y2={`${node2.y}%`}
                        stroke="#60A5FA"
                        strokeWidth="1.5"
                        strokeOpacity="0"
                        animate={{
                          strokeOpacity: [0, 0.4, 0],
                        }}
                        transition={{
                          duration: 4,
                          repeat: Infinity,
                          delay: Math.random() * 2,
                          ease: "easeInOut",
                        }}
                      />
                    );
                  }
                  return null;
                })
              )}
              
              {/* Nodes */}
              {nodes.map((node, i) => {
                const isLargeNode = node.size === 5;
                const baseOpacity = isLargeNode ? 0.7 : 0.5;
                
                return (
                  <motion.circle
                    key={`node-${i}`}
                    cx={`${node.x}%`}
                    cy={`${node.y}%`}
                    r={node.size}
                    fill="#60A5FA"
                    filter="url(#nodeGlow)"
                    animate={{
                      r: [node.size, node.size * 1.3, node.size],
                      opacity: [baseOpacity * 0.6, baseOpacity, baseOpacity * 0.6],
                    }}
                    transition={{
                      duration: 4 + Math.random() * 2,
                      repeat: Infinity,
                      ease: "easeInOut",
                      delay: Math.random() * 3,
                    }}
                  />
                );
              })}
            </>
          );
        })()}
      </svg>
      
      {/* BG_CircuitTraces - Enhanced Network Lines */}
      <svg className="absolute inset-0 w-full h-full opacity-50">
        <defs>
          <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#3B82F6" stopOpacity="0" />
            <stop offset="50%" stopColor="#60A5FA" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#3B82F6" stopOpacity="0" />
          </linearGradient>
          <filter id="lineGlow">
            <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
            <feMerge>
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>
        {[...Array(lineCount)].map((_, i) => {
          const isDashed = Math.random() > 0.6; // Some lines are dashed for motion hint
          
          return (
            <motion.line
              key={`line-${i}`}
              x1={`${Math.random() * 100}%`}
              y1={`${Math.random() * 100}%`}
              x2={`${Math.random() * 100}%`}
              y2={`${Math.random() * 100}%`}
              stroke="url(#lineGradient)"
              strokeWidth="1.5"
              strokeDasharray={isDashed ? "5,5" : "none"}
              filter="url(#lineGlow)"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: [0, 0.55, 0] }}
              transition={{
                duration: 8,
                repeat: Infinity,
                ease: "easeInOut",
                delay: i * 1,
              }}
            />
          );
        })}
      </svg>
      
      {/* Glow Gradients - Electric Blue Highlights */}
      <motion.div
        animate={{
          scale: [1, 1.3, 1],
          opacity: [0.2, 0.4, 0.2],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute top-1/4 right-1/4 w-[600px] h-[600px] rounded-full blur-[120px]"
        style={{ background: 'radial-gradient(circle, rgba(37, 99, 235, 0.3) 0%, transparent 70%)' }}
      />
      <motion.div
        animate={{
          scale: [1.2, 1, 1.2],
          opacity: [0.15, 0.3, 0.15],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 2,
        }}
        className="absolute bottom-1/4 left-1/4 w-[500px] h-[500px] rounded-full blur-[100px]"
        style={{ background: 'radial-gradient(circle, rgba(34, 211, 238, 0.2) 0%, transparent 70%)' }}
      />
      
      {/* Network Clusters - Strategic Placement */}
      {/* Cluster 1: Top Right */}
      <div className="absolute top-[10%] right-[10%] w-64 h-64">
        <svg className="w-full h-full opacity-40">
          <defs>
            <radialGradient id="clusterGradient1">
              <stop offset="0%" stopColor="#60A5FA" stopOpacity="0.6" />
              <stop offset="100%" stopColor="#3B82F6" stopOpacity="0" />
            </radialGradient>
          </defs>
          {[...Array(6)].map((_, i) => (
            <motion.circle
              key={`cluster1-${i}`}
              cx={`${30 + Math.random() * 40}%`}
              cy={`${30 + Math.random() * 40}%`}
              r="3"
              fill="url(#clusterGradient1)"
              animate={{
                opacity: [0.4, 0.8, 0.4],
              }}
              transition={{
                duration: 3 + Math.random(),
                repeat: Infinity,
                delay: i * 0.3,
              }}
            />
          ))}
        </svg>
      </div>

      {/* Cluster 2: Center */}
      <div className="absolute top-[45%] left-[50%] w-72 h-72 -translate-x-1/2 -translate-y-1/2">
        <svg className="w-full h-full opacity-30">
          {[...Array(8)].map((_, i) => (
            <motion.circle
              key={`cluster2-${i}`}
              cx={`${40 + Math.random() * 20}%`}
              cy={`${40 + Math.random() * 20}%`}
              r="4"
              fill="#60A5FA"
              fillOpacity="0.5"
              animate={{
                scale: [1, 1.2, 1],
                opacity: [0.3, 0.6, 0.3],
              }}
              transition={{
                duration: 4 + Math.random(),
                repeat: Infinity,
                delay: i * 0.4,
              }}
            />
          ))}
        </svg>
      </div>

      {/* Cluster 3: Bottom Left */}
      <div className="absolute bottom-[15%] left-[15%] w-56 h-56">
        <svg className="w-full h-full opacity-35">
          {[...Array(5)].map((_, i) => (
            <motion.circle
              key={`cluster3-${i}`}
              cx={`${35 + Math.random() * 30}%`}
              cy={`${35 + Math.random() * 30}%`}
              r="3.5"
              fill="#3B82F6"
              fillOpacity="0.6"
              animate={{
                opacity: [0.3, 0.7, 0.3],
              }}
              transition={{
                duration: 3.5 + Math.random(),
                repeat: Infinity,
                delay: i * 0.35,
              }}
            />
          ))}
        </svg>
      </div>

      {/* BG_BottomWave - Data Wave */}
      <motion.div
        animate={{
          x: [0, 100, 0],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "linear",
        }}
        className="absolute bottom-0 left-0 right-0 h-32 opacity-20"
        style={{
          background: 'repeating-linear-gradient(90deg, transparent, transparent 10px, rgba(37, 99, 235, 0.3) 10px, rgba(37, 99, 235, 0.3) 20px)',
        }}
      />
      
      {/* BG_ReadabilityOverlay - Enhanced Vignette for Text Readability */}
      <div 
        className="absolute inset-0" 
        style={{
          background: `
            radial-gradient(ellipse 800px 600px at center, transparent 0%, rgba(2, 6, 23, 0.3) 50%, rgba(2, 6, 23, 0.6) 100%),
            radial-gradient(circle 400px at center, rgba(2, 6, 23, 0.5) 0%, transparent 100%)
          `,
        }}
      />
      
      {/* Extra Text Protection Layer - Center Focus */}
      <div 
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-5xl h-[500px]"
        style={{
          background: 'radial-gradient(ellipse at center, rgba(2, 6, 23, 0.4) 0%, transparent 70%)',
          pointerEvents: 'none',
        }}
      />
    </div>
  );
}
