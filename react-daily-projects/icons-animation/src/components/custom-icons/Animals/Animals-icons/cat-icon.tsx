"use client";

import {
  IconProps,
  outlineVariants,
  svgVariants,
} from "../../custom-icon-variants";
import { motion } from "motion/react";

export default function CatIcon({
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
          d="M20 3v10a8 8 0 1 1 -16 0v-10l3.432 3.432a7.963 7.963 0 0 1 4.568 -1.432c1.769 0 3.403 .574 4.728 1.546l3.272 -3.546"
        />
        <motion.path variants={outlineVariants(0.1)} d="M2 16h5l-4 4" />
        <motion.path variants={outlineVariants(0.1)} d="M22 16h-5l4 4" />
        <motion.path
          variants={outlineVariants(0.1)}
          d="M11 16a1 1 0 1 0 2 0a1 1 0 1 0 -2 0"
        />
        <motion.path variants={outlineVariants(0.1)} d="M9 11v.01" />
        <motion.path variants={outlineVariants(0.1)} d="M15 11v.01" />
      </motion.svg>
    </>
  );
}
