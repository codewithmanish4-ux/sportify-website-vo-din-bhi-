"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Newspaper() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        aria-label="Open the newspaper"
        className="absolute bottom-[15%] left-[24%] h-9 w-16 -rotate-2 rounded-sm bg-paper shadow-sm transition hover:-translate-y-0.5 sm:left-[26%]"
      >
        <div className="mx-1.5 mt-1.5 h-1 w-8 bg-charcoal/50" />
        <div className="mx-1.5 mt-1 h-[3px] w-10 bg-charcoal/25" />
        <div className="mx-1.5 mt-1 h-[3px] w-9 bg-charcoal/25" />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-charcoal/80 px-4 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
            role="dialog"
            aria-modal="true"
            aria-label="Old newspaper"
          >
            <motion.div
              initial={{ rotate: -2, scale: 0.95, opacity: 0 }}
              animate={{ rotate: -1, scale: 1, opacity: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              onClick={(e) => e.stopPropagation()}
              className="paper-texture max-w-md rounded-sm border border-woodbrown/30 p-6 shadow-2xl"
            >
              <p className="text-center text-[10px] uppercase tracking-[0.3em] text-woodbrown/60">
                The Daily Memory — 14 August 2003
              </p>
              <h2 className="mt-2 text-center font-display text-3xl font-bold text-darkwood">
                Woh Din Bhi Kya Din The
              </h2>
              <div className="mt-4 space-y-3 text-sm leading-relaxed text-woodbrown/80">
                <p>
                  In every mohalla, evenings arrived the same way — a kettle
                  on the stove, a radio humming through static, and someone
                  calling everyone in for dinner before the songs ended.
                </p>
                <p>
                  Children counted days until summer vacation, cricket
                  scores were shouted from rooftops, and a five-rupee
                  orange ice candy was the finest thing money could buy.
                </p>
              </div>
              <button
                onClick={() => setOpen(false)}
                className="mt-5 w-full rounded border border-woodbrown/40 py-2 text-sm text-woodbrown hover:bg-woodbrown/10"
              >
                Fold it away
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
