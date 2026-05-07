"use client";

import { useEffect, useState } from "react";
import { LayoutGroup, motion } from "motion/react";
import { cursorValues } from "@/components/cursor-button/cursor-values-data";
import CursorMasterButton from "@/components/cursor-button/cursor-master-button";

export default function ShowcaseContainer() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    /*
     * Two nested rAF calls guarantee the browser has painted
     * Phase 1 (all buttons stacked at center) at least once
     * before we flip `ready` and let Framer Motion fly each
     * button out to its grid cell via layoutId.
     */
    let raf2: number;
    const raf1 = requestAnimationFrame(() => {
      raf2 = requestAnimationFrame(() => setReady(true));
    });
    return () => {
      cancelAnimationFrame(raf1);
      cancelAnimationFrame(raf2);
    };
  }, []);

  return (
    <LayoutGroup>
      <main className="relative min-h-screen bg-white flex items-center justify-center p-10">

        {/*
         * ── PHASE 1 ──────────────────────────────────────────────────────
         * Every button is fixed at the viewport center — they all stack on
         * top of each other at the exact same point.
         * Each motion.div carries a unique layoutId that Framer Motion will
         * use to track and animate to the grid position in Phase 2.
         */}
        {!ready &&
          cursorValues.map((cursor) => (
            <motion.div
              key={cursor.value}
              layoutId={`cursor-${cursor.value}`}
              style={{
                position: "fixed",
                top: "50vh",
                left: "50vw",
                zIndex: 50,
              }}
            >
              <CursorMasterButton cursorValue={cursor.value} />
            </motion.div>
          ))}

        {/*
         * ── PHASE 2 ──────────────────────────────────────────────────────
         * Grid renders as normal. Each cell holds a motion.div with the
         * matching layoutId. Framer Motion automatically animates the element
         * from its Phase-1 center position to this cell's position.
         * Staggered delay (idx × 25 ms) spreads the movement out so buttons
         * fan out from the center one by one instead of all at once.
         */}
        <div className="w-full max-w-6xl">
          <div className="overflow-hidden border-l border-r border-zinc-300">
            <div className="grid grid-cols-5">
              {cursorValues.map((cursor, idx) => {
                const col = idx % 5;
                const isLastCol = col === 4;
                const isLastRow =
                  idx >= cursorValues.length - (cursorValues.length % 5 || 5);

                return (
                  <div
                    key={cursor.value}
                    className={[
                      "h-[130px] bg-white",
                      !isLastCol ? "border-r border-zinc-300" : "",
                      !isLastRow ? "border-b border-zinc-300" : "",
                    ]
                      .filter(Boolean)
                      .join(" ")}
                  >
                    {ready && (
                      <motion.div
                        layoutId={`cursor-${cursor.value}`}
                        className="w-full h-full"
                        transition={{
                          type: "spring",
                          stiffness: 130,
                          damping: 18,
                          delay: idx * 0.025,
                        }}
                      >
                        <CursorMasterButton cursorValue={cursor.value} />
                      </motion.div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

      </main>
    </LayoutGroup>
  );
}
