"use client";

import {
  IconProps,
  outlineVariants,
  svgVariants,
} from "../../custom-icon-variants";
import { motion } from "motion/react";

export default function BuildingBroadcastTowerIcon({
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
        d="M11 12a1 1 0 1 0 2 0a1 1 0 1 0 -2 0" />
        <motion.path
        variants={outlineVariants(0.1)}
        d="M16.616 13.924a5 5 0 1 0 -9.23 0" />
        <motion.path
        variants={outlineVariants(0.1)}
        d="M20.307 15.469a9 9 0 1 0 -16.615 0" />
        <motion.path
        variants={outlineVariants(0.1)}
        d="M9 21l3 -9l3 9" />
        <motion.path
        variants={outlineVariants(0.1)}
        d="M10 19h4" />
      </motion.svg>
    </>
  );
}
