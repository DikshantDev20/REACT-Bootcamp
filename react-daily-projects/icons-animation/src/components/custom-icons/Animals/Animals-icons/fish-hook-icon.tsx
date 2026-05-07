"use client";

import {
  IconProps,
  outlineVariants,
  svgVariants,
} from "../../custom-icon-variants";
import { motion } from "motion/react";

export default function FishHookIcon({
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
          d="M16 9v6a5 5 0 0 1 -10 0v-4l3 3"
        />
        <motion.path
          variants={outlineVariants(0.1)}
          d="M14 7a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"
        />
        <motion.path variants={outlineVariants(0.1)} d="M16 5v-2" />
      </motion.svg>
    </>
  );
}
