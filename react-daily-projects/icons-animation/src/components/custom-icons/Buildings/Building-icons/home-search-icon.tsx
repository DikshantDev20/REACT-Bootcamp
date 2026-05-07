"use client";

import {
  IconProps,
  outlineVariants,
  svgVariants,
} from "../../custom-icon-variants";
import { motion } from "motion/react";

export default function HomeSearchIcon({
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
          d="M21 12l-9 -9l-9 9h2v7a2 2 0 0 0 2 2h4.7"
        />
        <motion.path
          variants={outlineVariants(0.1)}
          d="M9 21v-6a2 2 0 0 1 2 -2h2"
        />
        <motion.path
          variants={outlineVariants(0.1)}
          d="M15 18a3 3 0 1 0 6 0a3 3 0 1 0 -6 0"
        />
        <motion.path variants={outlineVariants(0.1)} d="M20.2 20.2l1.8 1.8" />
      </motion.svg>
    </>
  );
}
