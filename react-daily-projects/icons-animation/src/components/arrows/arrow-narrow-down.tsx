"use client";
import { motion } from "framer-motion";

interface ArrowNarrowDownProps {
  variant?: 'outline' | 'filled';
  size?: number;
  color?: string;
  strokeWidth?: number;
}

export default function ArrowNarrowDown({ 
  variant = 'outline', 
  size = 24, 
  color = 'currentColor',
  strokeWidth = 2 
}: ArrowNarrowDownProps) {
  const isOutline = variant === 'outline';
  
  /**
   * Animation variants for the main arrow shaft (bodyVariants)
   * Controls the vertical line animation
   */
  const bodyVariants = {
    initial: { 
      pathLength: 0,
      opacity: 0,
      y: -10
    },
    animate: { 
      pathLength: 1,
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.34, 1.56, 0.64, 1] as [number, number, number, number],
        pathLength: { duration: 0.9, ease: "easeInOut" as const }
      }
    },
    hover: {
      pathLength: [1, 0.8, 1], // Pulse effect
      y: [0, 2, 0], // Slight bounce down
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
   * Controls both left and right arrowhead tips
   */
  const headVariants = {
    initial: { 
      scale: 0,
      opacity: 0,
      pathLength: 0,
      y: -5
    },
    animate: { 
      scale: 1,
      opacity: 1,
      pathLength: 1,
      y: 0,
      transition: {
        duration: 0.6,
        delay: 0.4, // Start after shaft begins
        ease: [0.34, 1.56, 0.64, 1] as [number, number, number, number],
        pathLength: { duration: 0.7, ease: "easeInOut" as const }
      }
    },
    hover: {
      scale: 1.2,
      y: [0, 3, 0], // Bounce down with arrowhead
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
      rotate: -180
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
      className="icon icon-tabler icons-tabler-outline icon-tabler-arrow-narrow-down"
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
        d="M12 5l0 14" 
        variants={bodyVariants}
        fill="none"
        stroke={color}
        strokeWidth={isOutline ? strokeWidth : 0}
        style={{ originX: 0.5, originY: 0.5 }}
      />
      
      {/* Right arrowhead */}
      <motion.path 
        d="M16 15l-4 4" 
        variants={headVariants}
        fill="none"
        stroke={color}
        strokeWidth={isOutline ? strokeWidth : 0}
        style={{ originX: 0.5, originY: 0.5 }}
      />
      
      {/* Left arrowhead */}
      <motion.path 
        d="M8 15l4 4" 
        variants={headVariants}
        fill="none"
        stroke={color}
        strokeWidth={isOutline ? strokeWidth : 0}
        style={{ originX: 0.5, originY: 0.5 }}
      />
    </motion.svg>
  );
}