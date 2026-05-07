'use client'

import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';

/**
 * Props interface for CircleDashedCheck component
 */
interface CircleDashedCheckProps {
  /** Variant style: 'outline' for stroke-only, 'filled' for filled shape */
  variant?: 'outline' | 'filled';
  /** Size of the icon in pixels (default: 64) */
  size?: number;
  /** Color of the icon (default: 'currentColor' - inherits from parent) */
  color?: string;
}

/**
 * Animated Circle Dashed Check Icon Component
 * 
 * A fully animated success checkmark icon with a dashed circle border.
 * Features smooth path drawing animations, hover effects, and interactive scaling.
 * 
 * @param variant - Style variant: 'outline' (stroke only) or 'filled' (filled shape)
 * @param size - Icon size in pixels (default: 64)
 * @param color - Icon color (default: 'currentColor')
 * 
 * @example
 * ```tsx
 * <CircleDashedCheck variant="outline" size={64} color="#10b981" />
 * <CircleDashedCheck variant="filled" size={48} color="#22c55e" />
 * ```
 */
export default function CircleDashedCheck({ 
  variant = 'outline', 
  size = 64, 
  color = 'currentColor' 
}: CircleDashedCheckProps) {
  // Determine if we're using outline variant (affects fill and stroke)
  const isOutline = variant === 'outline';
  
  // State to track hover for checkmark redraw animation
  const [isHovered, setIsHovered] = useState(false);
  const [pathLength, setPathLength] = useState(1);

  // When hover starts, reset pathLength to 0, then animate to 1
  // This creates a smooth redraw effect where the checkmark draws from 0% to 100%
  useEffect(() => {
    if (isHovered) {
      // Reset to 0 first (happens almost instantly)
      setPathLength(0);
      // Then animate to 1 after a very small delay to ensure reset completes
      const timer = setTimeout(() => {
        setPathLength(1);
      }, 10); // Minimal delay for smooth transition
      return () => clearTimeout(timer);
    } else {
      // Keep at 1 when not hovered
      setPathLength(1);
    }
  }, [isHovered]);

  /**
   * Animation variants for the dashed circle paths (headVariants)
   * These control the 8 dashed segments that form the circle border
   * Each path will appear one by one in sequence (stacked animation)
   */
  const headVariants = {
    // Initial state: hidden, scaled down, no path drawn
    initial: { 
      scale: 0,
      opacity: 0,
      pathLength: 0
    },
    // Animated state: visible, full scale, path fully drawn
    animate: { 
      scale: 1,
      opacity: 1,
      pathLength: 1,
      transition: {
        duration: 1.2,
        // Custom cubic-bezier easing for spring-like bounce effect
        ease: [0.34, 1.56, 0.64, 1] as [number, number, number, number],
        // Path drawing animation (stroke appears progressively)
        // Each path takes 1.2 seconds to draw completely (increased for smoother animation)
        pathLength: { duration: 1.2, ease: "easeInOut" as const }
      }
    },
    // Hover state: slight scale up and rotation animation
    hover: {
      scale: 1.1,
      rotate: [0, -10, 10, -10, 0], // Wiggle animation on hover
      transition: { duration: 0.5 }
    }
  };

  // Duration for each circle path to complete (in seconds) - increased for smoother animation
  const circlePathDuration = 1.2;
  // Delay between each path start (reduced for faster overall animation)
  const pathDelay = 0.2;
  // Total number of circle paths
  const totalCirclePaths = 8;
  // Total time for all circle paths to complete sequentially
  // Calculation: (pathDelay * (totalCirclePaths - 1)) + circlePathDuration
  // This accounts for the reduced delay between paths
  const totalCircleAnimationTime = (pathDelay * (totalCirclePaths - 1)) + circlePathDuration;

  /**
   * Animation variants for the checkmark path (bodyVariants)
   * This controls the checkmark that appears inside the circle
   * It will only start animating after all 8 circle paths have completed
   */
  const bodyVariants = {
    // Initial state: hidden, path not drawn, slightly offset downward
    initial: { 
      pathLength: 0,
      opacity: 0,
      y: 10
    },
    // Animated state: visible, path fully drawn, in correct position
    animate: { 
      pathLength: 1,
      opacity: 1,
      y: 0,
      transition: {
        duration: 1,
        // Delay until all 8 circle paths complete (sequential animation)
        // Each path takes 0.8s, so 8 paths = 6.4s total
        delay: totalCircleAnimationTime, // Start after all circle paths are done
        ease: "easeOut" as const,
        // Path drawing animation for checkmark
        pathLength: { duration: 1.2, ease: "easeInOut" as const }
      }
    },
    // Hover state: redraws the checkmark smoothly from 0% to 100%
    hover: {
      pathLength: [0, 1], // Animate from 0 to 1 (redraws the checkmark)
      scaleY: 1.05, // Slight vertical scale for emphasis
      transition: { 
        duration: 0.6, // Smooth drawing animation duration
        ease: "easeInOut" as const,
        // Path drawing animation on hover
        pathLength: { 
          duration: 0.6, 
          ease: "easeInOut" as const 
        }
      }
    }
  };

  /**
   * Animation variants for the entire SVG container (svgVariants)
   * Controls overall hover effects on the entire icon
   */
  const svgVariants = {
    hover: {
      scale: 1.15, // Scale up on hover
      rotate: [0, -5, 5, 0], // Subtle rotation wiggle
      transition: { 
        duration: 0.6,
        ease: "easeInOut" as const
      }
    }
  };

  // Array of the 8 dashed circle segment paths
  // These form the dashed border around the checkmark
  const circlePaths = [
    "M8.56 3.69a9 9 0 0 0 -2.92 1.95",
    "M3.69 8.56a9 9 0 0 0 -.69 3.44",
    "M3.69 15.44a9 9 0 0 0 1.95 2.92",
    "M8.56 20.31a9 9 0 0 0 3.44 .69",
    "M15.44 20.31a9 9 0 0 0 2.92 -1.95",
    "M20.31 15.44a9 9 0 0 0 .69 -3.44",
    "M20.31 8.56a9 9 0 0 0 -1.95 -2.92",
    "M15.44 3.69a9 9 0 0 0 -3.44 -.69"
  ];

  // Checkmark path (the actual check symbol)
  const checkmarkPath = "M9 12l2 2l4 -4";

  return (
    <motion.svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={isOutline ? 'none' : color}
      stroke={color}
      strokeWidth={isOutline ? 2 : 0}
      strokeLinecap="round"
      strokeLinejoin="round"
      variants={svgVariants}
      initial="initial"
      animate="animate"
      whileHover="hover"
      whileTap={{ scale: 0.95 }} // Press down effect
      style={{ 
        cursor: 'pointer',
        // Add subtle drop shadow for depth
        filter: 'drop-shadow(0 2px 8px rgba(0, 0, 0, 0.1))'
      }}
    >
      {/* Invisible background path for proper viewBox */}
      <motion.path 
        stroke="none" 
        d="M0 0h24v24H0z" 
        fill="none" 
      />
      
      {/* Render each of the 8 dashed circle segments sequentially (one by one) */}
      {/* Each segment appears with reduced delay for faster overall animation */}
      {circlePaths.map((path, index) => {
        // Calculate delay with reduced gap between paths
        // Path 0 starts at 0s, Path 1 starts at 0.2s, Path 2 at 0.4s, etc.
        // This creates overlapping animations for a smoother, faster effect
        const sequentialDelay = index * pathDelay;
        
        // Create a custom variant for each segment with sequential delay
        const segmentVariants = {
          initial: headVariants.initial,
          animate: {
            ...headVariants.animate,
            transition: {
              ...headVariants.animate?.transition,
              // Each path starts only after the previous one completes
              delay: sequentialDelay,
            }
          },
          hover: headVariants.hover
        };
        
        return (
          <motion.path
            key={`circle-segment-${index}`}
            d={path}
            variants={segmentVariants}
            fill={isOutline ? 'none' : color}
            stroke={color}
            strokeWidth={isOutline ? 2 : 0}
            style={{ 
              // Set transform origin to center for proper rotation
              originX: 0.5, 
              originY: 0.5 
            }}
          />
        );
      })}
      
      {/* Checkmark path - uses bodyVariants for delayed appearance */}
      {/* On hover, the checkmark redraws smoothly from 0% to 100% */}
      <motion.path
        d={checkmarkPath}
        variants={bodyVariants}
        fill={isOutline ? 'none' : color}
        stroke={color}
        strokeWidth={isOutline ? 2 : 0}
        onHoverStart={() => setIsHovered(true)}
        onHoverEnd={() => setIsHovered(false)}
        animate={{
          // Animate pathLength from 0 to 1 when hovered (creates smooth drawing effect)
          pathLength: pathLength,
          scaleY: isHovered ? 1.05 : 1,
        }}
        transition={{
          pathLength: {
            duration: 0.6, // Smooth drawing animation duration (0% to 100%)
            ease: "easeInOut" as const,
          },
          scaleY: {
            duration: 0.3,
            ease: "easeOut" as const
          }
        }}
        style={{ 
          // Set transform origin to center for proper scaling
          originX: 0.5, 
          originY: 0.5 
        }}
      />
    </motion.svg>
  );
}
