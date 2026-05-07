"use client";

import {
  IconProps,
  outlineVariants,
  svgVariants,
} from "../../custom-icon-variants";
import { motion } from "motion/react";

export default function DeerIcon({
  size = 24,
  color = "currentColor",
  fill = "none",
  className,
}: IconProps) {
  return (
    <>
      <motion.svg
        xmlns="http://www.w3.org/2000/svg"
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill={fill}
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={className}
        variants={svgVariants}
        initial="initial"
        animate="animate"
        whileHover="hover"
        whileTap="tap"
        style={{ cursor: "pointer" }}
      >
        <path stroke="none" d="M0 0h24v24H0z" fill="none" />
        <motion.path
          variants={outlineVariants(0)}
          d="M3 3c0 2 1 3 4 3c2 0 3 1 3 3"
        />
        <motion.path
          variants={outlineVariants(0.1)}
          d="M21 3c0 2 -1 3 -4 3c-2 0 -3 .333 -3 3"
        />
        <motion.path
          variants={outlineVariants(0.1)}
          d="M12 18c-1 0 -4 -3 -4 -6c0 -2 1.333 -3 4 -3s4 1 4 3c0 3 -3 6 -4 6"
        />
        <motion.path
          variants={outlineVariants(0.1)}
          d="M15.185 14.889l.095 -.18a4 4 0 1 1 -6.56 0"
        />
        <motion.path
          variants={outlineVariants(0.1)}
          d="M17 3c0 1.333 -.333 2.333 -1 3"
        />
        <motion.path
          variants={outlineVariants(0.1)}
          d="M7 3c0 1.333 .333 2.333 1 3"
        />
        <motion.path
          variants={outlineVariants(0.1)}
          d="M7 6c-2.667 .667 -4.333 1.667 -5 3"
        />
        <motion.path
          variants={outlineVariants(0.1)}
          d="M17 6c2.667 .667 4.333 1.667 5 3"
        />
        <motion.path variants={outlineVariants(0.1)} d="M8.5 10l-1.5 -1" />
        <motion.path variants={outlineVariants(0.1)} d="M15.5 10l1.5 -1" />
        <motion.path variants={outlineVariants(0.1)} d="M12 15h.01" />
      </motion.svg>
    </>
  );
}
