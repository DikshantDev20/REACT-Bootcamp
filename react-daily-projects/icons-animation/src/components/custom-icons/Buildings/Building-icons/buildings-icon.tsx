"use client";

import {
  IconProps,
  outlineVariants,
  svgVariants,
} from "../../custom-icon-variants";
import { motion } from "motion/react";

export default function BuildingsIcon({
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
          d="M4 21v-15c0 -1 1 -2 2 -2h5c1 0 2 1 2 2v15"
        />
        <motion.path
          variants={outlineVariants(0.1)}
          d="M16 8h2c1 0 2 1 2 2v11"
        />
        <motion.path variants={outlineVariants(0.1)} d="M3 21h18" />
        <motion.path variants={outlineVariants(0.1)} d="M10 12v.01" />
        <motion.path variants={outlineVariants(0.1)} d="M10 16v.01" />
        <motion.path variants={outlineVariants(0.1)} d="M10 8v.01" />
        <motion.path variants={outlineVariants(0.1)} d="M7 12v.01" />
        <motion.path variants={outlineVariants(0.1)} d="M7 16v.01" />
        <motion.path variants={outlineVariants(0.1)} d="M7 8v.01" />
        <motion.path variants={outlineVariants(0.1)} d="M17 12v.01" />
        <motion.path variants={outlineVariants(0.1)} d="M17 16v.01" />
        <motion.path variants={outlineVariants(0.1)} d="M17 8v.01" />
      </motion.svg>
    </>
  );
}
