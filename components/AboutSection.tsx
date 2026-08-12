"use client";

import { motion, AnimatePresence } from "framer-motion";

export default function AboutSection({ open, onClose }: { open: boolean; onClose: () => void }) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center bg-charcoal/85 px-6 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label="About"
        >
          <motion.div
            initial={{ y: 16, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 10, opacity: 0 }}
            onClick={(e) => e.stopPropagation()}
            className="max-w-lg text-center"
          >
            <p className="font-display text-2xl text-mutedyellow sm:text-3xl">
              Some memories don&rsquo;t need photographs.
            </p>
            <p className="mt-5 text-base leading-relaxed text-cream/75 sm:text-lg">
              Sometimes all it takes is an old song, a little radio static,
              a warm room, and suddenly you&rsquo;re back there.
            </p>
            <p className="mt-8 font-display text-xl font-semibold text-cream">
              O Didi Kya Din The
            </p>
            <p className="mt-1 text-sm text-cream/50">An interactive nostalgia experience.</p>
            <button
              onClick={onClose}
              className="mt-8 rounded border border-cream/25 px-5 py-2 text-sm text-cream/80 transition hover:bg-cream/10"
            >
              Close
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
