"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import CRTOverlay from "./CRTOverlay";

const MESSAGES = [
  "कुछ चीज़ें पुरानी होकर भी अच्छी लगती हैं…",
  "Signal weak. Memory strong.",
  "Rewind. Just for a minute.",
];

export default function CRTTV() {
  const [on, setOn] = useState(false);
  const [stage, setStage] = useState<"off" | "static" | "boot" | "message">("off");
  const [message, setMessage] = useState(MESSAGES[0]);

  useEffect(() => {
    if (!on) {
      setStage("off");
      return;
    }
    setStage("static");
    const t1 = setTimeout(() => setStage("boot"), 900);
    const t2 = setTimeout(() => {
      setMessage(MESSAGES[Math.floor(Math.random() * MESSAGES.length)]);
      setStage("message");
    }, 2000);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [on]);

  return (
    <div className="absolute bottom-[18%] left-[4%] -rotate-2 sm:left-[6%]">
      <button
        onClick={() => setOn((o) => !o)}
        aria-label={on ? "Turn the TV off" : "Turn the TV on"}
        aria-pressed={on}
        className="group block"
      >
        <div className="relative h-[86px] w-[104px] rounded-[10px] border-4 border-darkwood bg-charcoal shadow-inner sm:h-[104px] sm:w-[126px]">
          <div className="absolute inset-1.5 overflow-hidden rounded-[6px] bg-[#0b0906]">
            <AnimatePresence mode="wait">
              {stage === "off" && (
                <motion.div key="off" className="h-full w-full bg-[#0b0906]" exit={{ opacity: 0 }} />
              )}
              {stage === "static" && (
                <motion.div
                  key="static"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="h-full w-full"
                  style={{
                    backgroundImage:
                      "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='60' height='60'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='2'/></filter><rect width='100%25' height='100%25' filter='url(%23n)'/></svg>\")",
                    backgroundSize: "cover",
                  }}
                />
              )}
              {(stage === "boot" || stage === "message") && (
                <motion.div
                  key="content"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex h-full w-full flex-col items-center justify-center gap-1 bg-[#100b06] px-1.5 text-center"
                >
                  {stage === "boot" ? (
                    <>
                      <p className="font-display text-[9px] font-bold tracking-widest text-mutedyellow sm:text-[11px]">
                        O DIDI KYA DIN THE
                      </p>
                      <p className="text-[7px] text-cream/50 sm:text-[8px]">Memory Loading&hellip;</p>
                    </>
                  ) : (
                    <p className="font-devanagari text-[8px] leading-tight text-cream/85 sm:text-[9px]">
                      {message}
                    </p>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
            {on && <CRTOverlay withScanBeam={stage === "static"} />}
          </div>
          {/* knobs */}
          <div className="absolute -right-2.5 top-3 h-2.5 w-2.5 rounded-full bg-darkwood" />
          <div className="absolute -right-2.5 top-8 h-2.5 w-2.5 rounded-full bg-darkwood" />
        </div>

        {/* wooden console cabinet beneath the set */}
        <div className="relative mx-auto -mt-0.5 h-16 w-[118px] rounded-b-[4px] border-x-4 border-b-4 border-darkwood bg-woodbrown shadow-md sm:h-20 sm:w-[142px]">
          <div className="absolute inset-x-2 top-2 h-[2px] bg-darkwood/50" />
          <div className="absolute inset-x-2 top-2 bottom-2 grid grid-cols-2 gap-1.5 p-1.5">
            <div className="rounded-[2px] border border-darkwood/60 bg-darkwood/30" />
            <div className="rounded-[2px] border border-darkwood/60 bg-darkwood/30" />
          </div>
        </div>
      </button>
    </div>
  );
}
