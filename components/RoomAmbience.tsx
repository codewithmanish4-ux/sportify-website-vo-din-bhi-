"use client";

import { useEffect, useRef, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";
import { ambienceLibrary } from "@/config/ambience";
import { getManagedAudio, ManagedAudio } from "@/lib/audio";
import { readLocalStorage, writeLocalStorage } from "@/lib/utils";

interface RoomAmbienceProps {
  /** Only starts once the user has interacted (ENTER THE MEMORY) */
  active: boolean;
}

export default function RoomAmbience({ active }: RoomAmbienceProps) {
  const [muted, setMuted] = useState<boolean>(() => readLocalStorage("odidi.ambienceMuted", false));
  const players = useRef<Map<string, ManagedAudio>>(new Map());

  useEffect(() => {
    if (!active) return;
    const enabled = ambienceLibrary.filter((s) => s.enabledByDefault);
    enabled.forEach((sound) => {
      const player = getManagedAudio(sound.src, true);
      players.current.set(sound.id, player);
      if (!muted) player.play(sound.defaultVolume);
    });
    return () => {
      players.current.forEach((p) => p.pause());
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active]);

  useEffect(() => {
    writeLocalStorage("odidi.ambienceMuted", muted);
    players.current.forEach((p, id) => {
      const cfg = ambienceLibrary.find((s) => s.id === id);
      if (!cfg) return;
      if (muted) p.pause();
      else p.play(cfg.defaultVolume);
    });
  }, [muted]);

  if (!active) return null;

  return (
    <button
      onClick={() => setMuted((m) => !m)}
      aria-label={muted ? "Unmute room ambience" : "Mute room ambience"}
      aria-pressed={muted}
      className="fixed bottom-5 left-5 z-40 flex h-10 w-10 items-center justify-center rounded-full border border-cream/20 bg-charcoal/60 text-cream/80 backdrop-blur-sm transition hover:bg-charcoal/80 hover:text-cream"
    >
      {muted ? <VolumeX size={17} /> : <Volume2 size={17} />}
    </button>
  );
}
