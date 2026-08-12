"use client";

import { motion } from "framer-motion";

export default function CRTOverlay({ withScanBeam = true }: { withScanBeam?: boolean }) {
  return (
    <div className="pointer-events-none absolute inset-0 rounded-[6px] overflow-hidden" aria-hidden="true">
      <div className="crt-scanlines" />
      <div
        className="absolute inset-0"
        style={{
          background: "radial-gradient(ellipse at center, transparent 55%, rgba(0,0,0,0.45) 100%)",
        }}
      />
      {withScanBeam && (
        <motion.div
          className="absolute left-0 right-0 h-10"
          style={{
            background: "linear-gradient(to bottom, transparent, rgba(255,255,255,0.06), transparent)",
          }}
          animate={{ top: ["-10%", "110%"] }}
          transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
        />
      )}
    </div>
  );
}
