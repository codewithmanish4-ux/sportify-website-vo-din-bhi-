"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Cassette({ onOpenPlayer }: { onOpenPlayer: () => void }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="absolute bottom-[26%] left-[38%] sm:left-[40%]">
      <button
        onClick={() => {
          setOpen(true);
          setTimeout(() => setOpen(false), 1600);
        }}
        onDoubleClick={onOpenPlayer}
        aria-label="Old cassette tape"
        className="block h-8 w-14 rounded-[3px] border border-darkwood/60 bg-woodbrown shadow-sm transition hover:-translate-y-0.5 sm:h-9 sm:w-16"
      >
        <div className="mx-auto mt-1.5 flex w-10 justify-between sm:w-11">
          <span className="h-3.5 w-3.5 rounded-full border-2 border-charcoal/70" />
          <span className="h-3.5 w-3.5 rounded-full border-2 border-charcoal/70" />
        </div>
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="pointer-events-none absolute -top-8 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md border border-cream/15 bg-charcoal/85 px-2 py-1 text-xs text-cream/90"
          >
            Press play.
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
