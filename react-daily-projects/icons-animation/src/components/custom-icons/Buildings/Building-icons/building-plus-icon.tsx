"use client";

import {
  IconProps,
  outlineVariants,
  svgVariants,
} from "../../custom-icon-variants";
import { motion } from "motion/react";

export default function BuildingPlusIcon({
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
        <motion.path variants={outlineVariants(0)} d="M3 21h9" />
        <motion.path variants={outlineVariants(0.1)} d="M9 8h1" />
        <motion.path variants={outlineVariants(0.1)} d="M9 12h1" />
        <motion.path variants={outlineVariants(0.1)} d="M9 16h1" />
        <motion.path variants={outlineVariants(0.1)} d="M14 8h1" />
        <motion.path variants={outlineVariants(0.1)} d="M14 12h1" />
        <motion.path
          variants={outlineVariants(0.1)}
          d="M5 21v-16c0 -.53 .211 -1.039 .586 -1.414c.375 -.375 .884 -.586 1.414 -.586h10c.53 0 1.039 .211 1.414 .586c.375 .375 .586 .884 .586 1.414v7"
        />
        <motion.path variants={outlineVariants(0.1)} d="M16 19h6" />
        <motion.path variants={outlineVariants(0.1)} d="M19 16v6" />
      </motion.svg>
    </>
  );
}
