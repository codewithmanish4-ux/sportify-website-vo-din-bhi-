"use client";

import { motion } from "framer-motion";

interface OldManProps {
  /** true while a track is actively playing on the radio */
  listening: boolean;
}

/**
 * The old man is built from simple layered shapes (SVG groups) rather
 * than a static illustration, so his "breathing", head-turn, and
 * shoulder sway can be animated cheaply with Framer Motion instead of
 * requiring frame-by-frame character art or 3D.
 */
export default function OldMan({ listening }: OldManProps) {
  return (
    <div className="absolute bottom-0 left-[34%] sm:left-[38%] h-[58%] w-[40%] max-w-[420px]">
      <motion.div
        className="relative h-full w-full origin-bottom"
        animate={{ scaleY: [1, 1.006, 1], y: [0, -1, 0] }}
        transition={{ duration: 4.4, repeat: Infinity, ease: "easeInOut" }}
      >
        <svg
          viewBox="0 0 300 420"
          className="h-full w-full"
          role="img"
          aria-label="An elderly man sitting cross-legged on a woven charpai, listening to the radio"
        >
          {/* charpai (woven cot) */}
          <g>
            {/* wooden frame legs */}
            <rect x="34" y="330" width="14" height="70" rx="3" fill="#3B2417" />
            <rect x="252" y="330" width="14" height="70" rx="3" fill="#3B2417" />
            {/* frame rails */}
            <rect x="26" y="298" width="248" height="18" rx="5" fill="#5A3A26" />
            <rect x="26" y="298" width="248" height="18" rx="5" fill="#5A3A26" opacity="0.001" />
            {/* woven rope pattern */}
            <g stroke="#C9A876" strokeWidth="3" opacity="0.85">
              {Array.from({ length: 9 }).map((_, i) => (
                <line key={`v${i}`} x1={40 + i * 26} y1="300" x2={40 + i * 26} y2="316" />
              ))}
              {Array.from({ length: 22 }).map((_, i) => (
                <line key={`d${i}`} x1={30 + i * 11} y1="300" x2={30 + i * 11 + 16} y2="316" strokeWidth="1.6" opacity="0.6" />
              ))}
            </g>
          </g>

          {/* crossed legs, sitting low on the charpai */}
          <motion.g
            animate={listening ? { rotate: [0, 0.6, 0] } : { rotate: 0 }}
            transition={{ duration: 3.6, repeat: Infinity, ease: "easeInOut" }}
            style={{ transformOrigin: "150px 300px" }}
          >
            <ellipse cx="150" cy="292" rx="72" ry="20" fill="#D8CBAA" />
            <ellipse cx="150" cy="286" rx="60" ry="14" fill="#E7D8B4" />
          </motion.g>

          {/* torso / kurta */}
          <motion.g
            animate={{ rotate: listening ? [0, 0.8, 0, -0.5, 0] : [0, 0.3, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            style={{ transformOrigin: "150px 260px" }}
          >
            <path d="M100 170 Q150 150 200 170 L210 290 Q150 310 90 290 Z" fill="#D8CBAA" />
            <path d="M100 170 Q150 150 200 170 L205 200 Q150 220 95 200 Z" fill="#C9BB98" />
          </motion.g>

          {/* right arm reaching slightly toward radio */}
          <motion.g
            style={{ transformOrigin: "205px 195px" }}
            animate={listening ? { rotate: [-6, -14, -6] } : { rotate: -6 }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          >
            <rect x="196" y="190" width="20" height="80" rx="10" fill="#D8CBAA" />
            <circle cx="206" cy="272" r="11" fill="#C69A73" />
          </motion.g>

          {/* left arm resting */}
          <rect x="84" y="195" width="20" height="78" rx="10" fill="#D8CBAA" />
          <circle cx="94" cy="275" r="11" fill="#C69A73" />

          {/* neck + head, subtle head-turn toward the radio */}
          <motion.g
            style={{ transformOrigin: "150px 150px" }}
            animate={{ rotate: listening ? [4, 10, 4] : [4, 6, 4] }}
            transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
          >
            <rect x="140" y="140" width="20" height="24" fill="#C69A73" />
            <circle cx="150" cy="115" r="34" fill="#CFA37B" />
            {/* grey hair */}
            <path
              d="M118 108 Q120 78 150 76 Q182 78 184 108 Q182 92 150 90 Q120 92 118 108 Z"
              fill="#D9D3C6"
            />
            <path d="M118 104 Q116 118 122 128" stroke="#D9D3C6" strokeWidth="6" fill="none" strokeLinecap="round" />
            <path d="M182 104 Q184 118 178 128" stroke="#D9D3C6" strokeWidth="6" fill="none" strokeLinecap="round" />
            {/* simple face */}
            <circle cx="139" cy="112" r="2.4" fill="#3B2417" />
            <circle cx="161" cy="112" r="2.4" fill="#3B2417" />
            <path d="M138 130 Q150 136 162 130" stroke="#8C5A3A" strokeWidth="2.4" fill="none" strokeLinecap="round" />
          </motion.g>
        </svg>
      </motion.div>
    </div>
  );
}
