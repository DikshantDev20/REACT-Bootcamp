"use client";

import {
  IconProps,
  outlineVariants,
  svgVariants,
} from "../../custom-icon-variants";
import { motion } from "motion/react";

export default function BuildingBankIcon({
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
        <motion.path variants={outlineVariants(0.1)} d="M3 10l18 0" />
        <motion.path variants={outlineVariants(0.1)} d="M5 6l7 -3l7 3" />
        <motion.path variants={outlineVariants(0.1)} d="M4 10l0 11" />
        <motion.path variants={outlineVariants(0.1)} d="M20 10l0 11" />
        <motion.path variants={outlineVariants(0.1)} d="M8 14l0 3" />
        <motion.path variants={outlineVariants(0.1)} d="M12 14l0 3" />
        <motion.path variants={outlineVariants(0.1)} d="M16 14l0 3" />
      </motion.svg>
    </>
  );
}
