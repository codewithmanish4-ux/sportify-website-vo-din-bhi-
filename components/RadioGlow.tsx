"use client";

import { motion } from "framer-motion";

export default function RadioGlow({ active }: { active: boolean }) {
  return (
    <motion.span
      className="block h-2 w-2 rounded-full bg-dustyorange"
      animate={
        active
          ? { opacity: [0.5, 1, 0.5], boxShadow: ["0 0 4px 1px rgba(201,123,74,0.5)", "0 0 10px 4px rgba(201,123,74,0.8)", "0 0 4px 1px rgba(201,123,74,0.5)"] }
          : { opacity: 0.25, boxShadow: "0 0 0px 0px rgba(201,123,74,0)" }
      }
      transition={{ duration: 1.6, repeat: active ? Infinity : 0, ease: "easeInOut" }}
      aria-hidden="true"
    />
  );
}
