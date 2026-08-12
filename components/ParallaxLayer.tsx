"use client";

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ReactNode, useEffect } from "react";
import { cn } from "@/lib/utils";

interface ParallaxLayerProps {
  children: ReactNode;
  /** How strongly this layer reacts to mouse movement. Furniture ~1, particles ~3 */
  depth?: number;
  className?: string;
}

/**
 * Wraps a scene layer and gently shifts it based on mouse position.
 * Disabled automatically on touch devices and when the user prefers
 * reduced motion.
 */
export default function ParallaxLayer({ children, depth = 1, className }: ParallaxLayerProps) {
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const springX = useSpring(mx, { stiffness: 60, damping: 20 });
  const springY = useSpring(my, { stiffness: 60, damping: 20 });

  const x = useTransform(springX, (v) => v * depth);
  const y = useTransform(springY, (v) => v * depth);

  useEffect(() => {
    const isTouch = window.matchMedia("(pointer: coarse)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (isTouch || reduced) return;

    function handleMove(e: MouseEvent) {
      const nx = (e.clientX / window.innerWidth - 0.5) * 2;
      const ny = (e.clientY / window.innerHeight - 0.5) * 2;
      mx.set(nx * 6);
      my.set(ny * 4);
    }
    window.addEventListener("mousemove", handleMove);
    return () => window.removeEventListener("mousemove", handleMove);
  }, [mx, my]);

  return (
    <motion.div style={{ x, y }} className={cn("absolute inset-0", className)}>
      {children}
    </motion.div>
  );
}
