"use client";
import { motion } from "motion/react";

type CursorMasterButtonProps = {
  cursorValue?: string;
};

export default function CursorMasterButton({ cursorValue = "pointer" }: CursorMasterButtonProps) {
  return (
    /* Full-size div owns the cursor — hovering anywhere in the square triggers it */
    <div
      style={{ cursor: cursorValue }}
      className="w-full h-full flex items-center justify-center"
    >
      <motion.button className="p-[3px] relative"
      style={{ cursor: cursorValue }}
      >
        <div className="absolute inset-0 bg-linear-to-r from-[#1e9df1] to-[#63c4ff] rounded-lg" />
        <div className="px-5 py-2 bg-black rounded-[6px] relative group transition duration-200 text-white hover:bg-transparent text-sm font-mono whitespace-nowrap">
          {cursorValue}
        </div>
      </motion.button>
    </div>
  );
}
