"use client";

import {
  IconProps,
  outlineVariants,
  svgVariants,
} from "../../custom-icon-variants";
import { motion } from "motion/react";

export default function CarGarageIcon({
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
        d="M5 20a2 2 0 1 0 4 0a2 2 0 0 0 -4 0" />
        <motion.path
        variants={outlineVariants(0.1)}
        d="M15 20a2 2 0 1 0 4 0a2 2 0 0 0 -4 0" />
        <motion.path
        variants={outlineVariants(0.1)}
        d="M5 20h-2v-6l2 -5h9l4 5h1a2 2 0 0 1 2 2v4h-2m-4 0h-6m-6 -6h15m-6 0v-5" />
        <motion.path
        variants={outlineVariants(0.1)}
        d="M3 6l9 -4l9 4" />
      </motion.svg>
    </>
  );
}
