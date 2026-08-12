"use client";

import { motion, AnimatePresence } from "framer-motion";
import FilmGrain from "./FilmGrain";

export default function FinalScreen({ open, onPlayAgain }: { open: boolean; onPlayAgain: () => void }) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-charcoal px-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1 }}
        >
          <FilmGrain />
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 1.2 }}
            className="relative z-10 max-w-md text-center"
          >
            <p className="font-display text-2xl text-cream/90 sm:text-3xl">
              Some songs don&rsquo;t just play&hellip;
            </p>
            <p className="mt-2 font-display text-2xl text-mutedyellow sm:text-3xl">
              &hellip;they take you somewhere.
            </p>
            <p className="mt-8 font-hand text-2xl text-cream/70">O Didi Kya Din The</p>
            <p className="mt-1 text-sm text-cream/45">Come back whenever you miss those days.</p>
            <button
              onClick={onPlayAgain}
              className="mt-9 rounded-full border border-mutedyellow/50 px-8 py-3 text-sm tracking-[0.2em] text-cream transition hover:bg-mutedyellow/10"
            >
              PLAY AGAIN
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
