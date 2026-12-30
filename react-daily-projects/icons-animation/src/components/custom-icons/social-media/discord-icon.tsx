"use client";

import {
  motion,
  useAnimation,
  type Variants,
} from "motion/react";
import {
  forwardRef,
  useCallback,
  useEffect,
  useImperativeHandle,
  useRef,
  type HTMLAttributes,
  type MouseEvent,
} from "react";

export interface DiscordIconHandle {
  startAnimation: () => void;
  stopAnimation: () => void;
}

interface DiscordIconProps extends HTMLAttributes<HTMLDivElement> {
  size?: number;
  color?: string;
  strokeWidth?: number;
}

const SVG_VARIANTS: Variants = {
  normal: {
    scale: 1,
    rotate: 0,
    transition: { duration: 0.2, ease: "easeOut" },
  },
  draw: {
    scale: 1,
    rotate: 0,
  },
  animate: {
    scale: 1.1,
    rotate: [0, -5, 5, 0],
    transition: {
      scale: { duration: 0.5, ease: "easeInOut" },
      rotate: { duration: 0.5, ease: "easeInOut" },
    },
  },
  tap: {
    scale: 0.95,
    transition: { duration: 0.1 },
  },
};

const createOutlineVariants = (delay = 0): Variants => ({
  normal: {
    pathLength: 1,
    opacity: 1,
    transition: { duration: 0.2, ease: "easeOut" },
  },
  draw: {
    pathLength: 1,
    opacity: 1,
    transition: {
      delay,
      duration: 1,
      ease: "easeInOut",
    },
  },
  animate: {
    pathLength: [0, 1],
    opacity: 1,
    transition: {
      duration: 0.6,
      ease: "easeInOut",
    },
  },
});

const PATH_VARIANTS = [
  createOutlineVariants(0),
  createOutlineVariants(0.1),
  createOutlineVariants(0.2),
  createOutlineVariants(0.3),
] as const;

const PATHS = [
  "M8 12a1 1 0 1 0 2 0a1 1 0 0 0 -2 0",
  "M14 12a1 1 0 1 0 2 0a1 1 0 0 0 -2 0",
  "M15.5 17c0 1 1.5 3 2 3c1.5 0 2.833 -1.667 3.5 -3c.667 -1.667 .5 -5.833 -1.5 -11.5c-1.457 -1.015 -3 -1.34 -4.5 -1.5l-.972 1.923a11.913 11.913 0 0 0 -4.053 0l-.975 -1.923c-1.5 .16 -3.043 .485 -4.5 1.5c-2 5.667 -2.167 9.833 -1.5 11.5c.667 1.333 2 3 3.5 3c.5 0 2 -2 2 -3",
  "M7 16.5c3.5 1 6.5 1 10 0",
] as const;

const DiscordIcon = forwardRef<DiscordIconHandle, DiscordIconProps>(
  (
    {
      onMouseEnter,
      onMouseLeave,
      className,
      size = 28,
      color = "currentColor",
      strokeWidth = 2,
      ...props
    },
    ref
  ) => {
    const svgControls = useAnimation();
    const pathControls = useAnimation();
    const isControlledRef = useRef(false);
    const hasDrawnRef = useRef(false);

    const resetToNormal = useCallback(() => {
      svgControls.stop();
      pathControls.stop();

      Promise.all([
        svgControls.start("normal"),
        pathControls.start("normal"),
      ]).catch(() => {
        // ignore when interrupted by a new animation
      });
    }, [svgControls, pathControls]);

    const playDrawAnimation = useCallback(async () => {
      if (hasDrawnRef.current) return;

      await Promise.all([
        svgControls.start("draw"),
        pathControls.start("draw"),
      ]);

      hasDrawnRef.current = true;
      await resetToNormal();
    }, [svgControls, pathControls, resetToNormal]);

    const startHoverAnimation = useCallback(() => {
      svgControls.start("animate");
      pathControls.start("animate");
    }, [svgControls, pathControls]);

    useImperativeHandle(ref, () => {
      isControlledRef.current = ref != null;
      return {
        startAnimation: () => {
          if (!hasDrawnRef.current) {
            playDrawAnimation().then(() => startHoverAnimation());
            return;
          }
          startHoverAnimation();
        },
        stopAnimation: () => resetToNormal(),
      };
    }, [ref, playDrawAnimation, startHoverAnimation, resetToNormal]);

    useEffect(() => {
      playDrawAnimation();
    }, [playDrawAnimation]);

    const handleMouseEnter = useCallback(
      (e: MouseEvent<HTMLDivElement>) => {
        if (isControlledRef.current) {
          onMouseEnter?.(e);
          return;
        }
        startHoverAnimation();
      },
      [onMouseEnter, startHoverAnimation]
    );

    const handleMouseLeave = useCallback(
      (e: MouseEvent<HTMLDivElement>) => {
        if (isControlledRef.current) {
          onMouseLeave?.(e);
          return;
        }
        resetToNormal();
      },
      [onMouseLeave, resetToNormal]
    );

    return (
      <div
        className={className}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        {...props}
      >
        <motion.svg
          xmlns="http://www.w3.org/2000/svg"
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          stroke={color}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeLinejoin="round"
          style={{ overflow: "visible", cursor: "pointer" }}
          animate={svgControls}
          initial="draw"
          whileTap="tap"
          variants={SVG_VARIANTS}
        >
          <path stroke="none" d="M0 0h24v24H0z" fill="none" />

          {PATHS.map((d, index) => (
            <motion.path
              key={d}
              d={d}
              animate={pathControls}
              initial="draw"
              variants={PATH_VARIANTS[index]}
            />
          ))}
        </motion.svg>
      </div>
    );
  }
);

DiscordIcon.displayName = "DiscordIcon";

export { DiscordIcon };
export default DiscordIcon;
