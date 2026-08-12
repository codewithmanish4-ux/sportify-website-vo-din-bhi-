"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const photos = [
  { caption: "Family gathering, 2001" },
  { caption: "Diwali evening" },
  { caption: "The old house courtyard" },
];

export default function PhotoFrame() {
  const [viewerOpen, setViewerOpen] = useState(false);
  const [active, setActive] = useState(0);

  return (
    <>
      <div className="absolute right-[4%] top-[30%] flex flex-col items-end gap-3 sm:right-[6%] sm:top-[28%]">
        <div className="flex gap-2">
          {[0, 1].map((i) => (
            <button
              key={i}
              onClick={() => {
                setActive(i);
                setViewerOpen(true);
              }}
              aria-label={`Open photograph ${i + 1}`}
              className="h-14 w-11 -rotate-3 rounded-sm border-4 border-paper bg-woodbrown/40 shadow-md transition hover:-rotate-1 hover:scale-105 sm:h-16 sm:w-12"
              style={{ transform: i === 1 ? "rotate(4deg)" : undefined }}
            >
              <div className="h-full w-full bg-gradient-to-br from-woodbrown/60 to-charcoal/70" />
            </button>
          ))}
        </div>
        {/* small hanging mesh/net bag, tucked in the corner */}
        <div
          aria-hidden="true"
          className="h-8 w-7 rounded-b-full border border-cream/25 opacity-60"
          style={{
            backgroundImage:
              "repeating-linear-gradient(45deg, transparent 0 3px, rgba(239,227,200,0.15) 3px 4px), repeating-linear-gradient(-45deg, transparent 0 3px, rgba(239,227,200,0.15) 3px 4px)",
          }}
        />
      </div>

      <AnimatePresence>
        {viewerOpen && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-charcoal/80 px-4 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setViewerOpen(false)}
            role="dialog"
            aria-modal="true"
            aria-label="Photograph viewer"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="paper-texture max-w-sm rounded-lg border border-woodbrown/30 p-4 shadow-2xl"
            >
              <div className="mb-3 aspect-[4/3] w-full rounded bg-gradient-to-br from-woodbrown/50 via-dustyorange/30 to-charcoal/60" />
              <p className="font-hand text-xl text-darkwood">{photos[active].caption}</p>
              <div className="mt-3 flex justify-between">
                <button
                  onClick={() => setActive((a) => (a - 1 + photos.length) % photos.length)}
                  className="text-sm text-woodbrown hover:text-darkwood"
                >
                  ← Previous
                </button>
                <button
                  onClick={() => setViewerOpen(false)}
                  className="text-sm text-woodbrown hover:text-darkwood"
                >
                  Close
                </button>
                <button
                  onClick={() => setActive((a) => (a + 1) % photos.length)}
                  className="text-sm text-woodbrown hover:text-darkwood"
                >
                  Next →
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
