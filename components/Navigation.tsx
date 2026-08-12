"use client";

interface NavigationProps {
  onMemories: () => void;
  onRadio: () => void;
  onAbout: () => void;
}

export default function Navigation({ onMemories, onRadio, onAbout }: NavigationProps) {
  return (
    <nav className="fixed inset-x-0 top-0 z-40 flex items-center justify-between px-5 py-4 sm:px-8 sm:py-6">
      <span className="font-display text-sm font-semibold tracking-[0.15em] text-cream/85 sm:text-base">
        O DIDI KYA DIN THE
      </span>
      <div className="flex items-center gap-4 text-xs tracking-[0.15em] text-cream/70 sm:gap-6 sm:text-sm">
        <button onClick={onMemories} className="transition hover:text-mutedyellow">
          MEMORIES
        </button>
        <button onClick={onRadio} className="transition hover:text-mutedyellow">
          RADIO
        </button>
        <button onClick={onAbout} className="transition hover:text-mutedyellow">
          ABOUT
        </button>
      </div>
    </nav>
  );
}
