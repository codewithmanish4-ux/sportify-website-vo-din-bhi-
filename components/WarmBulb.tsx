"use client";

import { motion } from "framer-motion";

interface WarmBulbProps {
  on: boolean;
  onToggle: () => void;
}

export default function WarmBulb({ on, onToggle }: WarmBulbProps) {
  return (
    <div className="absolute left-1/2 top-0 -translate-x-1/2 flex flex-col items-center z-30">
      <div className="h-16 w-px bg-darkwood/70" />
      <button
        onClick={onToggle}
        aria-label={on ? "Turn the bulb off" : "Turn the bulb on"}
        aria-pressed={on}
        className="group relative flex h-6 w-6 items-center justify-center rounded-full"
      >
        <motion.span
          className={`block h-4 w-4 rounded-full ${on ? "bg-bulb animate-flicker" : "bg-darkwood"}`}
          animate={
            on
              ? { boxShadow: "0 0 40px 18px rgba(255,201,120,0.45)" }
              : { boxShadow: "0 0 0px 0px rgba(255,201,120,0)" }
          }
          transition={{ duration: 1.2 }}
        />
      </button>
      {on && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.5 }}
          className="pointer-events-none absolute top-6 h-[70vh] w-[80vw] max-w-3xl"
          style={{
            background:
              "radial-gradient(ellipse at top, rgba(255,201,120,0.14) 0%, transparent 60%)",
          }}
        />
      )}
    </div>
  );
}
