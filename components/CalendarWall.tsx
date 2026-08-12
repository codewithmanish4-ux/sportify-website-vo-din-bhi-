"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

/**
 * A stacked cluster of old wall calendars/posters, the kind that
 * accumulate year after year on an Indian household wall instead of
 * ever being taken down. Purely CSS/SVG shapes — no image assets.
 */
export default function CalendarWall() {
  const [open, setOpen] = useState(false);

  const posters = [
    { rotate: -6, hue: "#C9564B", left: "0%", top: "6%", w: 34, h: 46 },
    { rotate: 3, hue: "#3E6E9E", left: "22%", top: "0%", w: 38, h: 50 },
    { rotate: -2, hue: "#B98B3E", left: "46%", top: "8%", w: 32, h: 44 },
    { rotate: 5, hue: "#7A4F9E", left: "68%", top: "2%", w: 30, h: 42 },
  ];

  return (
    <div className="absolute left-[4%] top-0 h-24 w-[46%] sm:h-28 sm:w-[38%]">
      <button
        onClick={() => setOpen(true)}
        aria-label="Look at the wall calendars"
        className="relative block h-full w-full"
      >
        {posters.map((p, i) => (
          <span
            key={i}
            className="absolute rounded-[2px] border border-black/20 shadow-md"
            style={{
              left: p.left,
              top: p.top,
              width: p.w,
              height: p.h,
              transform: `rotate(${p.rotate}deg)`,
              background: `linear-gradient(to bottom, ${p.hue} 0%, ${p.hue}CC 38%, #EFE3C8 38%, #E7D8B4 100%)`,
            }}
          >
            <span className="absolute inset-x-1 top-[40%] block h-[1px] bg-black/15" />
          </span>
        ))}
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            className="absolute left-0 top-full mt-2 w-max max-w-[240px] rounded-md border border-cream/15 bg-charcoal/85 px-3 py-2 backdrop-blur-sm"
          >
            <p className="font-display text-sm text-mutedyellow">Calendar, 2003</p>
            <p className="font-devanagari text-xs text-cream/70">आज भी वही तारीख याद है।</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
