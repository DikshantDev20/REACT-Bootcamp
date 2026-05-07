// IconGrid.tsx
'use client'

import { motion } from "framer-motion";

import { cn } from "@/lib/utils";
import { ICON_ACTIONS } from "../icons/icon-config";
import { IconTile } from "./icon-title";

const container = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.06,
    },
  },
};

const item = {
  hidden: { opacity: 0, scale: 0.8 },
  show: { opacity: 1, scale: 1 },
};

interface IconGridProps {
  onIconClick?: (action: typeof ICON_ACTIONS[0]) => void;
}

export const IconGrid = ({ onIconClick }: IconGridProps) => {
  return (
    <section className="w-full px-4 sm:px-6 lg:px-8 py-8 sm:py-12 md:py-16">
      <div className="max-w-7xl mx-auto">
        {/* Background container */}
        <div
          className={cn(
            "relative rounded-3xl p-6 sm:p-8 md:p-12",
            "bg-secondary",
            "border border-border shadow-lg"
          )}
        >
          {/* Grid container - 8 icons per row, fully responsive */}
          <motion.div
            variants={container}
            initial="hidden"
            animate="show"
            className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-3 sm:gap-4 md:gap-5 lg:gap-6 justify-items-center"
          >
            {ICON_ACTIONS.map((action) => (
              <motion.div key={action.id} variants={item}>
                <IconTile
                  {...action} 
                  onClick={() => onIconClick?.(action)}
                />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};
