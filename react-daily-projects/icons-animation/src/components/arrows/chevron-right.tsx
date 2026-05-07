"use client";
import { motion } from "framer-motion";

interface ChevronRightProps {
  variant?: 'outline' | 'filled';
  size?: number;
  color?: string;
  strokeWidth?: number;
}

export default function ChevronRight({ 
  variant = 'outline', 
  size = 24, 
  color = 'currentColor',
  strokeWidth = 2 
}: ChevronRightProps) {
  const isOutline = variant === 'outline';
  
  /**
   * Animation variants for the chevron path (chevronVariants)
   * Controls the main chevron arrow path animation
   * For right-facing chevron, slides from left
   */
  const chevronVariants = {
    // Initial state: hidden, scaled down, no path drawn, positioned to the left
    initial: { 
      scale: 0,
      opacity: 0,
      pathLength: 0,
      x: -10
    },
    // Animated state: visible, full scale, path fully drawn, in correct position
    animate: { 
      scale: 1,
      opacity: 1,
      pathLength: 1,
      x: 0,
      transition: {
        duration: 0.8,
        // Custom cubic-bezier easing for spring-like bounce effect
        ease: [0.34, 1.56, 0.64, 1] as [number, number, number, number],
        // Path drawing animation (stroke appears progressively)
        pathLength: { duration: 0.9, ease: "easeInOut" as const }
      }
    },
    // Hover state: bounce right animation with path redraw
    hover: {
      x: [0, 4, 0], // Bounce right effect
      pathLength: [1, 0, 1], // Redraw the path on hover
      scale: 1.1,
      transition: { 
        duration: 0.6,
        ease: "easeInOut" as const,
        pathLength: { 
          duration: 0.6, 
          ease: "easeInOut" as const 
        }
      }
    }
  };

  /**
   * Animation variants for the entire SVG container (svgVariants)
   * Controls overall landing and hover effects on the entire icon
   */
  const svgVariants = {
    initial: {
      scale: 0,
      opacity: 0,
      rotate: 180 // Rotate from opposite direction for right chevron
    },
    animate: {
      scale: 1,
      opacity: 1,
      rotate: 0,
      transition: {
        duration: 0.6,
        ease: [0.34, 1.56, 0.64, 1] as [number, number, number, number],
      }
    },
    hover: {
      scale: 1.15, // Scale up on hover
      rotate: [0, -5, 5, 0], // Subtle rotation wiggle
      transition: { 
        duration: 0.5,
        ease: "easeInOut" as const
      }
    }
  };

  return (
    <motion.svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={isOutline ? 'none' : color}
      stroke={color}
      strokeWidth={isOutline ? strokeWidth : 0}
      strokeLinecap="round"
      strokeLinejoin="round"
      variants={svgVariants}
      initial="initial"
      animate="animate"
      whileHover="hover"
      style={{ cursor: 'pointer', originX: 0.5, originY: 0.5 }}
      className="icon icon-tabler icons-tabler-outline icon-tabler-chevron-right"
    >
      {/* Background path (invisible but helps with layout) */}
      <motion.path 
        stroke="none" 
        d="M0 0h24v24H0z" 
        fill="none" 
        initial={{ opacity: 0 }}
        animate={{ opacity: 0 }}
      />
      
      {/* Main chevron path with animation */}
      <motion.path 
        d="M9 6l6 6l-6 6" 
        variants={chevronVariants}
        fill={isOutline ? 'none' : color}
        stroke={color}
        strokeWidth={isOutline ? strokeWidth : 0}
        style={{ originX: 0.5, originY: 0.5 }}
      />
    </motion.svg>
  );
}
