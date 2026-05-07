"use client";

import {
  IconProps,
  outlineVariants,
  svgVariants,
} from "../../custom-icon-variants";
import { motion } from "motion/react";

export default function BuildingFactoryTwoIcon({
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
        d="M3 21h18" />
        <motion.path
        variants={outlineVariants(0.1)}
        d="M5 21v-12l5 4v-4l5 4h4" />
        <motion.path
        variants={outlineVariants(0.1)}
        d="M19 21v-8l-1.436 -9.574a.5 .5 0 0 0 -.495 -.426h-1.145a.5 .5 0 0 0 -.494 .418l-1.43 8.582" />
        <motion.path
        variants={outlineVariants(0.1)}
        d="M9 17h1" />
        <motion.path
        variants={outlineVariants(0.1)}
        d="M14 17h1" />
      </motion.svg>
    </>
  );
}
