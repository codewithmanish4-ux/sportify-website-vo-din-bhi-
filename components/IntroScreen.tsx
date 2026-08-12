"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import DustParticles from "./DustParticles";
import FilmGrain from "./FilmGrain";

export default function IntroScreen({ onEnter }: { onEnter: () => void }) {
  const [bulbOn, setBulbOn] = useState(false);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const t1 = setTimeout(() => setBulbOn(true), 700);
    const t2 = setTimeout(() => setRevealed(true), 1600);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);

  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-charcoal"
      exit={{ opacity: 0, scale: 1.04 }}
      transition={{ duration: 1.1, ease: "easeInOut" }}
    >
      <motion.div
        className="absolute inset-0"
        style={{
          background: "radial-gradient(ellipse at 50% 30%, rgba(255,201,120,0.16) 0%, rgba(20,14,9,0.9) 55%, #100b06 100%)",
        }}
        animate={{ opacity: bulbOn ? 1 : 0 }}
        transition={{ duration: 1.4 }}
      />
      <DustParticles visible={bulbOn} count={18} />
      <FilmGrain />

      <AnimatePresence>
        {revealed && (
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 1.4, ease: "easeOut" }}
            className="relative z-10 mx-6 max-w-lg text-center"
          >
            <p className="text-xs uppercase tracking-[0.4em] text-mutedyellow/70">A memory, waiting</p>
            <h1 className="mt-4 font-display text-4xl font-bold text-cream text-shadow-warm sm:text-6xl">
              O Didi Kya Din The
            </h1>
            <p className="mt-4 font-hand text-2xl text-mutedyellow sm:text-3xl">
              Woh din bhi kya din the&hellip;
            </p>
            <motion.button
              onClick={onEnter}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              className="mt-10 rounded-full border border-mutedyellow/50 bg-charcoal/40 px-8 py-3 font-body text-sm tracking-[0.2em] text-cream backdrop-blur-sm transition hover:bg-mutedyellow/10"
            >
              ENTER THE MEMORY →
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
