"use client";

import {
  IconProps,
  outlineVariants,
  svgVariants,
} from "../../custom-icon-variants";
import { motion } from "motion/react";

export default function BuildingFactoryIcon({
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
        d="M4 21c1.147 -4.02 1.983 -8.027 2 -12h6c.017 3.973 .853 7.98 2 12" />
        <motion.path
        variants={outlineVariants(0.1)}
        d="M12.5 13h4.5c.025 2.612 .894 5.296 2 8" />
        <motion.path
        variants={outlineVariants(0.1)}
        d="M9 5a2.4 2.4 0 0 1 2 -1a2.4 2.4 0 0 1 2 1a2.4 2.4 0 0 0 2 1a2.4 2.4 0 0 0 2 -1a2.4 2.4 0 0 1 2 -1a2.4 2.4 0 0 1 2 1" />
        <motion.path
        variants={outlineVariants(0.1)}
        d="M3 21l19 0" />
      </motion.svg>
    </>
  );
}
