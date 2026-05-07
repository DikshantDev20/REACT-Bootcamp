"use client";

import {
  IconProps,
  outlineVariants,
  svgVariants,
} from "../../custom-icon-variants";
import { motion } from "motion/react";

export default function BuildingIcon({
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
        <motion.path variants={outlineVariants(0.1)} d="M9 8l1 0" />
        <motion.path variants={outlineVariants(0.1)} d="M9 12l1 0" />
        <motion.path variants={outlineVariants(0.1)} d="M9 16l1 0" />
        <motion.path variants={outlineVariants(0.1)} d="M14 8l1 0" />
        <motion.path variants={outlineVariants(0.1)} d="M14 12l1 0" />
        <motion.path variants={outlineVariants(0.1)} d="M14 16l1 0" />
        <motion.path
          variants={outlineVariants(0.1)}
          d="M5 21v-16a2 2 0 0 1 2 -2h10a2 2 0 0 1 2 2v16"
        />
      </motion.svg>
    </>
  );
}
