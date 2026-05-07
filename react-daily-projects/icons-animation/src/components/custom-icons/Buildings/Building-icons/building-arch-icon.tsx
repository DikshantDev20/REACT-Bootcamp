"use client";

import {
  IconProps,
  outlineVariants,
  svgVariants,
} from "../../custom-icon-variants";
import { motion } from "motion/react";

export default function BuildingArchIcon({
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
        <motion.path variants={outlineVariants(0)} d="M3 21l18 0" />
        <motion.path
          variants={outlineVariants(0.1)}
          d="M4 21v-15a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v15"
        />
        <motion.path
          variants={outlineVariants(0.1)}
          d="M9 21v-8a3 3 0 0 1 6 0v8"
        />
      </motion.svg>
    </>
  );
}
