"use client";

import {
  IconProps,
  outlineVariants,
  svgVariants,
} from "../../custom-icon-variants";
import { motion } from "motion/react";

export default function HomeShieldIcon({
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
          d="M5 12h-2l9 -9l7.636 7.636"
        />
        <motion.path
          variants={outlineVariants(0.1)}
          d="M5 12v7a2 2 0 0 0 2 2h5"
        />
        <motion.path
          variants={outlineVariants(0.1)}
          d="M9 21v-6a2 2 0 0 1 2 -2h1.5"
        />
        <motion.path
          variants={outlineVariants(0.1)}
          d="M22 16c0 4 -2.5 6 -3.5 6s-3.5 -2 -3.5 -6c1 0 2.5 -.5 3.5 -1.5c1 1 2.5 1.5 3.5 1.5"
        />
      </motion.svg>
    </>
  );
}
