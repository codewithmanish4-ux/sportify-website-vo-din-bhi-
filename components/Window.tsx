"use client";

import { motion } from "framer-motion";

interface WindowProps {
  bright: boolean;
  onToggle: () => void;
}

export default function Window({ bright, onToggle }: WindowProps) {
  return (
    <button
      onClick={onToggle}
      aria-label="Toggle the window light"
      aria-pressed={bright}
      className="absolute right-[8%] top-[8%] h-40 w-28 overflow-hidden rounded-sm border-[6px] border-darkwood shadow-lg sm:h-48 sm:w-32"
    >
      <motion.div
        className="h-full w-full"
        animate={{
          background: bright
            ? "linear-gradient(to bottom, #F6D98A 0%, #E7B96A 60%, #C97B4A 100%)"
            : "linear-gradient(to bottom, #7A5A3A 0%, #4A2E1D 70%, #2B1B10 100%)",
        }}
        transition={{ duration: 1.4 }}
      />
      <div className="absolute inset-0 grid grid-cols-2 grid-rows-2">
        <div className="border border-darkwood/70" />
        <div className="border border-darkwood/70" />
        <div className="border border-darkwood/70" />
        <div className="border border-darkwood/70" />
      </div>
      {/* curtains */}
      <div className="pointer-events-none absolute inset-y-0 left-0 w-4 bg-redaccent/70 shadow-md sm:w-5" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-4 bg-redaccent/70 shadow-md sm:w-5" />
    </button>
  );
}
