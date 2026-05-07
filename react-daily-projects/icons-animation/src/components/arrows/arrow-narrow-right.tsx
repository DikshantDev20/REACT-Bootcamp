"use client";
import { motion } from "framer-motion";

interface ArrowNarrowRightProps {
  variant?: 'outline' | 'filled';
  size?: number;
  color?: string;
  strokeWidth?: number;
}

export default function ArrowNarrowRight({ 
  variant = 'outline', 
  size = 24, 
  color = 'currentColor',
  strokeWidth = 2 
}: ArrowNarrowRightProps) {
  const isOutline = variant === 'outline';
  
  /**
   * Animation variants for the main arrow shaft (bodyVariants)
   * Controls the horizontal line animation
   */
  const bodyVariants = {
    initial: { 
      pathLength: 0,
      opacity: 0,
      x: -10
    },
    animate: { 
      pathLength: 1,
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.8,
        ease: [0.34, 1.56, 0.64, 1] as [number, number, number, number],
        pathLength: { duration: 0.9, ease: "easeInOut" as const }
      }
    },
    hover: {
      pathLength: [1, 0.8, 1], // Pulse effect
      x: [0, 2, 0], // Slight bounce right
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
   * Animation variants for the arrowhead paths (headVariants)
   * Controls both top and bottom arrowhead tips
   */
  const headVariants = {
    initial: { 
      scale: 0,
      opacity: 0,
      pathLength: 0,
      x: -5
    },
    animate: { 
      scale: 1,
      opacity: 1,
      pathLength: 1,
      x: 0,
      transition: {
        duration: 0.6,
        delay: 0.4, // Start after shaft begins
        ease: [0.34, 1.56, 0.64, 1] as [number, number, number, number],
        pathLength: { duration: 0.7, ease: "easeInOut" as const }
      }
    },
    hover: {
      scale: 1.2,
      x: [0, 3, 0], // Bounce right with arrowhead
      pathLength: [1, 0, 1], // Redraw on hover
      transition: { 
        duration: 0.5,
        ease: "easeInOut" as const,
        pathLength: { 
          duration: 0.5, 
          ease: "easeInOut" as const 
        }
      }
    }
  };

  /**
   * Animation variants for the entire SVG container (svgVariants)
   * Controls overall landing and hover effects
   */
  const svgVariants = {
    initial: {
      scale: 0,
      opacity: 0,
      rotate: 180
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
      scale: 1.15,
      rotate: [0, -3, 3, 0], // Subtle rotation wiggle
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
      className="icon icon-tabler icons-tabler-outline icon-tabler-arrow-narrow-right"
    >
      {/* Background path */}
      <motion.path 
        stroke="none" 
        d="M0 0h24v24H0z" 
        fill="none" 
        initial={{ opacity: 0 }}
        animate={{ opacity: 0 }}
      />
      
      {/* Main arrow shaft */}
      <motion.path 
        d="M5 12l14 0" 
        variants={bodyVariants}
        fill="none"
        stroke={color}
        strokeWidth={isOutline ? strokeWidth : 0}
        style={{ originX: 0.5, originY: 0.5 }}
      />
      
      {/* Top arrowhead */}
      <motion.path 
        d="M15 16l4 -4" 
        variants={headVariants}
        fill="none"
        stroke={color}
        strokeWidth={isOutline ? strokeWidth : 0}
        style={{ originX: 0.5, originY: 0.5 }}
      />
      
      {/* Bottom arrowhead */}
      <motion.path 
        d="M15 8l4 4" 
        variants={headVariants}
        fill="none"
        stroke={color}
        strokeWidth={isOutline ? strokeWidth : 0}
        style={{ originX: 0.5, originY: 0.5 }}
      />
    </motion.svg>
  );
}
