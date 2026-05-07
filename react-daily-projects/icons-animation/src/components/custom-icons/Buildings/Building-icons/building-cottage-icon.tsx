"use client";

import {
  IconProps,
  outlineVariants,
  svgVariants,
} from "../../custom-icon-variants";
import { motion } from "motion/react";

export default function BuildingCottageIcon({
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
          d="M4 21v-11l2.5 -4.5l5.5 -2.5l5.5 2.5l2.5 4.5v11"
        />
        <motion.path
          variants={outlineVariants(0.1)}
          d="M10 9a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"
        />
        <motion.path
          variants={outlineVariants(0.1)}
          d="M9 21v-5a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v5"
        />
      </motion.svg>
    </>
  );
}
