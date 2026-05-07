"use client";

import {
  IconProps,
  outlineVariants,
  svgVariants,
} from "../../custom-icon-variants";
import { motion } from "motion/react";

export default function WallIcon({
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
          d="M4 6a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v12a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2l0 -12"
        />
        <motion.path variants={outlineVariants(0.1)} d="M4 8h16" />
        <motion.path variants={outlineVariants(0.1)} d="M20 12h-16" />
        <motion.path variants={outlineVariants(0.1)} d="M4 16h16" />
        <motion.path variants={outlineVariants(0.1)} d="M9 4v4" />
        <motion.path variants={outlineVariants(0.1)} d="M14 8v4" />
        <motion.path variants={outlineVariants(0.1)} d="M8 12v4" />
        <motion.path variants={outlineVariants(0.1)} d="M16 12v4" />
        <motion.path variants={outlineVariants(0.1)} d="M11 16v4" />
      </motion.svg>
    </>
  );
}
