"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function WallClock() {
  const [open, setOpen] = useState(false);

  return (
    <div className="absolute right-[16%] top-[10%] sm:right-[20%]">
      <button
        onClick={() => setOpen((o) => !o)}
        aria-label="Look at the wall clock"
        className="relative flex h-14 w-14 items-center justify-center rounded-full border-4 border-darkwood bg-paper shadow-md sm:h-16 sm:w-16"
      >
        <motion.div
          className="absolute h-4 w-[2px] origin-bottom rounded-full bg-charcoal"
          style={{ bottom: "50%" }}
          animate={{ rotate: 360 }}
          transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
        />
        <motion.div
          className="absolute h-5 w-[1.5px] origin-bottom rounded-full bg-charcoal/70"
          style={{ bottom: "50%" }}
          animate={{ rotate: 360 }}
          transition={{ duration: 480, repeat: Infinity, ease: "linear" }}
        />
        <span className="h-1.5 w-1.5 rounded-full bg-redaccent" />
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            className="absolute right-0 top-full mt-2 w-max rounded-md border border-cream/15 bg-charcoal/85 px-3 py-2 backdrop-blur-sm"
          >
            <p className="font-display text-sm text-mutedyellow">Time machine: 2003</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
