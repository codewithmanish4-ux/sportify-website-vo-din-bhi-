"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { randomFrom } from "@/lib/utils";

const MEMORIES = [
  "School se ghar aate hi TV on karna.",
  "Papa ka radio subah-subah bajna.",
  "₹5 wali orange ice candy.",
  "Gali mein cricket, aur ek hi ball sabke paas.",
  "Landline phone ke paas baithna, wrong number ka wait.",
  "Cassette ko pencil se rewind karna.",
  "Summer vacation ka mahino pehle se wait karna.",
  "Cartoon Network ke saamne baithna, khana thanda hote hue.",
  "Ration ki dukaan se paise udhaar maangna.",
  "Neighbour ke ghar Sunday movie dekhna, kyunki unke paas cable tha.",
];

export default function MemoryModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [memory, setMemory] = useState(MEMORIES[0]);

  function openNew() {
    setMemory(randomFrom(MEMORIES));
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center bg-charcoal/80 px-4 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label="Memories"
        >
          <motion.div
            initial={{ scale: 0.94, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.96, opacity: 0 }}
            onClick={(e) => e.stopPropagation()}
            className="paper-texture w-full max-w-sm rounded-lg border border-woodbrown/30 p-7 text-center shadow-2xl"
          >
            <p className="text-xs uppercase tracking-[0.3em] text-woodbrown/50">Memories</p>
            <p className="mt-4 min-h-[4.5rem] font-hand text-2xl leading-snug text-darkwood">
              {memory}
            </p>
            <div className="mt-6 flex justify-center gap-3">
              <button
                onClick={openNew}
                className="rounded border border-woodbrown/40 px-4 py-2 text-sm text-woodbrown transition hover:bg-woodbrown/10"
              >
                Open a memory
              </button>
              <button
                onClick={onClose}
                className="rounded bg-woodbrown px-4 py-2 text-sm text-cream transition hover:bg-darkwood"
              >
                Close
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
