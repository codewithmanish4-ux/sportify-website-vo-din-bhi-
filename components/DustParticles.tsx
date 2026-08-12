"use client";

import { useMemo } from "react";
import { motion } from "framer-motion";

interface DustParticlesProps {
  count?: number;
  visible?: boolean;
}

/**
 * Lightweight dust motes drifting through the room light.
 * Pure CSS/Framer transforms — no canvas, cheap to render.
 */
export default function DustParticles({ count = 26, visible = true }: DustParticlesProps) {
  const particles = useMemo(
    () =>
      Array.from({ length: count }).map((_, i) => ({
        id: i,
        left: Math.random() * 100,
        top: Math.random() * 100,
        size: 1 + Math.random() * 2.2,
        duration: 10 + Math.random() * 12,
        delay: Math.random() * 6,
        opacity: 0.15 + Math.random() * 0.35,
      })),
    [count]
  );

  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden transition-opacity duration-[2000ms]"
      style={{ opacity: visible ? 1 : 0 }}
      aria-hidden="true"
    >
      {particles.map((p) => (
        <motion.span
          key={p.id}
          className="absolute rounded-full bg-mutedyellow"
          style={{
            left: `${p.left}%`,
            top: `${p.top}%`,
            width: p.size,
            height: p.size,
            opacity: p.opacity,
            filter: "blur(0.5px)",
          }}
          animate={{
            y: [0, -18, 0, 14, 0],
            x: [0, 8, -6, 4, 0],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}
