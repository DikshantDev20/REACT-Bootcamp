"use client";

import {
  IconProps,
  outlineVariants,
  svgVariants,
} from "../../custom-icon-variants";
import { motion } from "motion/react";

export default function DogIcon({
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
        <motion.path variants={outlineVariants(0)} d="M11 5h2" />
        <motion.path
          variants={outlineVariants(0.1)}
          d="M19 12c-.667 5.333 -2.333 8 -5 8h-4c-2.667 0 -4.333 -2.667 -5 -8"
        />
        <motion.path
          variants={outlineVariants(0.1)}
          d="M11 16c0 .667 .333 1 1 1s1 -.333 1 -1h-2"
        />
        <motion.path variants={outlineVariants(0.1)} d="M12 18v2" />
        <motion.path variants={outlineVariants(0.1)} d="M10 11v.01" />
        <motion.path variants={outlineVariants(0.2)} d="M14 11v.01" />
        <motion.path
          variants={outlineVariants(0.2)}
          d="M5 4l6 .97l-6.238 6.688a1.021 1.021 0 0 1 -1.41 .111a.953 .953 0 0 1 -.327 -.954l1.975 -6.815"
        />
        <motion.path
          variants={outlineVariants(0.2)}
          d="M19 4l-6 .97l6.238 6.688c.358 .408 .989 .458 1.41 .111a.953 .953 0 0 0 .327 -.954l-1.975 -6.815"
        />
      </motion.svg>
    </>
  );
}
