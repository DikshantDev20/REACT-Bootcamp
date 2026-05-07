"use client";

import {
  IconProps,
  outlineVariants,
  svgVariants,
} from "../../custom-icon-variants";
import { motion } from "motion/react";

export default function FishOffIcon({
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
          d="M16.69 7.44a6.973 6.973 0 0 0 -1.63 3.635"
        />
        <motion.path
          variants={outlineVariants(0.1)}
          d="M2 9.504c5.307 5.948 10.293 8.57 14.597 7.1m2.583 -1.449c.988 -.788 1.93 -1.836 2.82 -3.153c-3 -4.443 -6.596 -5.812 -10.564 -4.548m-2.764 1.266c-2.145 1.266 -4.378 3.215 -6.672 5.786"
        />
        <motion.path variants={outlineVariants(0.1)} d="M18 11v.01" />
        <motion.path
          variants={outlineVariants(0.1)}
          d="M11.153 11.169c-.287 .777 -.171 1.554 .347 2.331"
        />
        <motion.path variants={outlineVariants(0.1)} d="M3 3l18 18" />
      </motion.svg>
    </>
  );
}
