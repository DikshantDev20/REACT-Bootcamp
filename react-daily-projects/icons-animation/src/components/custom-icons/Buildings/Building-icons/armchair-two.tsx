"use client";

import {
  IconProps,
  outlineVariants,
  svgVariants,
} from "../../custom-icon-variants";
import { motion } from "motion/react";

export default function ArmchairTwoIcon({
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
          d="M5 10v-4a3 3 0 0 1 3 -3h8a3 3 0 0 1 3 3v4"
        />
        <motion.path
          variants={outlineVariants(0.1)}
          d="M16 15v-2a3 3 0 1 1 3 3v3h-14v-3a3 3 0 1 1 3 -3v2"
        />
        <motion.path variants={outlineVariants(0.1)} d="M8 12h8" />
        <motion.path variants={outlineVariants(0.1)} d="M7 19v2" />
        <motion.path variants={outlineVariants(0.1)} d="M17 19v2" />
      </motion.svg>
    </>
  );
}
