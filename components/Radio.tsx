"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import RadioGlow from "./RadioGlow";

interface RadioProps {
  playing: boolean;
  onOpen: () => void;
}

export default function Radio({ playing, onOpen }: RadioProps) {
  const [hovered, setHovered] = useState(false);

  return (
    <div className="absolute bottom-[18%] left-1/2 -translate-x-1/2 sm:left-[46%]">
      <motion.button
        onClick={onOpen}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onFocus={() => setHovered(true)}
        onBlur={() => setHovered(false)}
        aria-label="Open the radio and play OG Yaaden"
        className="group relative block"
        animate={playing ? { rotate: [0, -0.6, 0, 0.6, 0] } : { rotate: 0 }}
        transition={{ duration: 1.4, repeat: playing ? Infinity : 0, ease: "easeInOut" }}
      >
        <svg width="118" height="86" viewBox="0 0 118 86" role="presentation">
          <rect x="2" y="10" width="114" height="66" rx="10" fill="#4A2E1D" stroke="#2B1B10" strokeWidth="2" />
          <circle cx="34" cy="43" r="20" fill="#2B1B10" />
          {Array.from({ length: 5 }).map((_, i) => (
            <circle key={i} cx="34" cy="43" r={4 + i * 3.2} fill="none" stroke="#5A3A26" strokeWidth="1" opacity={0.5} />
          ))}
          <rect x="66" y="20" width="40" height="8" rx="3" fill="#3B2417" />
          <circle cx="100" cy="52" r="8" fill="#3B2417" stroke="#2B1B10" strokeWidth="1.5" />
          <rect x="66" y="58" width="24" height="4" rx="2" fill="#2B1B10" />
        </svg>
        <div className="absolute right-[13px] top-[22px]">
          <RadioGlow active={playing} />
        </div>
      </motion.button>

      <motion.div
        initial={false}
        animate={{ opacity: hovered ? 1 : 0, y: hovered ? 0 : 6 }}
        transition={{ duration: 0.25 }}
        className="pointer-events-none absolute -top-14 left-1/2 w-max -translate-x-1/2 rounded-md border border-cream/15 bg-charcoal/85 px-3 py-2 text-center backdrop-blur-sm"
      >
        <p className="font-display text-sm tracking-wide text-mutedyellow">RADIO</p>
        <p className="text-[11px] text-cream/70">Tonight&rsquo;s memory&hellip;</p>
      </motion.div>
    </div>
  );
}
