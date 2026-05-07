"use client";

import {
  IconProps,
  outlineVariants,
  svgVariants,
} from "../../custom-icon-variants";
import { motion } from "motion/react";

export default function BuildingChurchIcon({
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
        d="M3 21l18 0" />
        <motion.path
        variants={outlineVariants(0.1)}
        d="M10 21v-4a2 2 0 0 1 4 0v4" />
        <motion.path
        variants={outlineVariants(0.1)}
        d="M10 5l4 0" />
        <motion.path
        variants={outlineVariants(0.1)}
        d="M12 3l0 5" />
        <motion.path
        variants={outlineVariants(0.1)}
        d="M6 21v-7m-2 2l8 -8l8 8m-2 -2v7" />
      </motion.svg>
    </>
  );
}
