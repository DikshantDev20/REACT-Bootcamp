"use client";

import {
  IconProps,
  outlineVariants,
  svgVariants,
} from "../../custom-icon-variants";
import { motion } from "motion/react";

export default function BuildingEstateIcon({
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
        d="M3 21h18" />
        <motion.path
        variants={outlineVariants(0.1)}
        d="M19 21v-4" />
        <motion.path
        variants={outlineVariants(0.1)}
        d="M19 17a2 2 0 0 0 2 -2v-2a2 2 0 1 0 -4 0v2a2 2 0 0 0 2 2" />
        <motion.path
        variants={outlineVariants(0.1)}
        d="M14 21v-14a3 3 0 0 0 -3 -3h-4a3 3 0 0 0 -3 3v14" />
        <motion.path
        variants={outlineVariants(0.1)}
        d="M9 17v4" />
        <motion.path
        variants={outlineVariants(0.1)}
        d="M8 13h2" />
        <motion.path
        variants={outlineVariants(0.1)}
        d="M8 9h2" />
      </motion.svg>
    </>
  );
}
