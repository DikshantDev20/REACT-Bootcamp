"use client";

import {
  IconProps,
  outlineVariants,
  svgVariants,
} from "../../custom-icon-variants";
import { motion } from "motion/react";

export default function SpiderIcon({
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
        <motion.path variants={outlineVariants(0)} d="M5 4v2l5 5" />
        <motion.path variants={outlineVariants(0.1)} d="M2.5 9.5l1.5 1.5h6" />
        <motion.path variants={outlineVariants(0.1)} d="M4 19v-2l6 -6" />
        <motion.path variants={outlineVariants(0.1)} d="M19 4v2l-5 5" />
        <motion.path
          variants={outlineVariants(0.1)}
          d="M21.5 9.5l-1.5 1.5h-6"
        />
        <motion.path variants={outlineVariants(0.1)} d="M20 19v-2l-6 -6" />
        <motion.path
          variants={outlineVariants(0.1)}
          d="M8 15a4 4 0 1 0 8 0a4 4 0 1 0 -8 0"
        />
        <motion.path
          variants={outlineVariants(0.1)}
          d="M10 9a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"
        />
      </motion.svg>
    </>
  );
}
