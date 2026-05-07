"use client";

import {
  IconProps,
  outlineVariants,
  svgVariants,
} from "../../custom-icon-variants";
import { motion } from "motion/react";

export default function BuildingSkyscraperIcon({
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
        d="M5 21v-14l8 -4v18" />
        <motion.path
        variants={outlineVariants(0.1)}
        d="M19 21v-10l-6 -4" />
        <motion.path
        variants={outlineVariants(0.1)}
        d="M9 9l0 .01" />
        <motion.path
        variants={outlineVariants(0.1)}
        d="M9 12l0 .01" />
        <motion.path
        variants={outlineVariants(0.1)}
        d="M9 15l0 .01" />
        <motion.path
        variants={outlineVariants(0.1)}
        d="M9 18l0 .01" />
      </motion.svg>
    </>
  );
}
