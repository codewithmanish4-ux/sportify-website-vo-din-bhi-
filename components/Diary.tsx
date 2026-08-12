"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Diary() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        aria-label="Open the old diary"
        className="absolute bottom-[24%] left-[52%] h-7 w-10 rounded-sm bg-redaccent/80 shadow-sm transition hover:-translate-y-0.5 sm:left-[54%]"
      >
        <div className="mx-1 mt-3.5 h-[2px] w-6 bg-cream/40" />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-charcoal/80 px-4 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
            role="dialog"
            aria-modal="true"
            aria-label="Diary entry"
          >
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 10, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="paper-texture max-w-xs rounded-sm border border-woodbrown/30 p-6 shadow-2xl"
            >
              <p className="font-hand text-2xl leading-relaxed text-darkwood">
                &ldquo;आज फिर वही गाना रेडियो पर आया&hellip;&rdquo;
              </p>
              <p className="mt-3 font-hand text-lg text-woodbrown/70">
                &ldquo;और मैं वहीं, उसी दोपहर में, वापस पहुँच गया।&rdquo;
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
