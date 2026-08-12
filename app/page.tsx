"use client";

import { useEffect, useState } from "react";
import { AnimatePresence } from "framer-motion";
import IntroScreen from "@/components/IntroScreen";
import NostalgiaRoom from "@/components/NostalgiaRoom";
import Navigation from "@/components/Navigation";
import MusicPlayer from "@/components/MusicPlayer";
import MemoryModal from "@/components/MemoryModal";
import AboutSection from "@/components/AboutSection";
import RoomAmbience from "@/components/RoomAmbience";
import FinalScreen from "@/components/FinalScreen";

export default function Home() {
  const [entered, setEntered] = useState(false);
  const [playerOpen, setPlayerOpen] = useState(false);
  const [radioPlaying, setRadioPlaying] = useState(false);
  const [memoriesOpen, setMemoriesOpen] = useState(false);
  const [aboutOpen, setAboutOpen] = useState(false);
  const [finalOpen, setFinalOpen] = useState(false);
  const [spotifyConnected, setSpotifyConnected] = useState(false);
  const [spotifyNotice, setSpotifyNotice] = useState<string | null>(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const status = params.get("spotify");
    if (status === "connected") {
      setSpotifyNotice("Spotify connected.");
      setSpotifyConnected(true);
      window.history.replaceState({}, "", "/");
    } else if (status) {
      window.history.replaceState({}, "", "/");
    }
  }, []);

  function handleEnter() {
    setEntered(true);
  }

  return (
    <main className="relative h-[100dvh] w-full bg-charcoal">
      <AnimatePresence>{!entered && <IntroScreen onEnter={handleEnter} />}</AnimatePresence>

      {entered && (
        <>
          <Navigation
            onMemories={() => setMemoriesOpen(true)}
            onRadio={() => setPlayerOpen(true)}
            onAbout={() => setAboutOpen(true)}
          />
          <NostalgiaRoom onOpenRadio={() => setPlayerOpen(true)} radioPlaying={radioPlaying} />
          <RoomAmbience active={entered} />

          <button
            onClick={() => setFinalOpen(true)}
            className="fixed bottom-5 right-5 z-40 text-xs tracking-wide text-cream/40 underline-offset-2 transition hover:text-cream/70 hover:underline"
          >
            leave the memory
          </button>

          {spotifyNotice && (
            <div className="fixed left-1/2 top-16 z-40 -translate-x-1/2 rounded-full border border-cream/15 bg-charcoal/80 px-4 py-2 text-xs text-cream/70 backdrop-blur-sm">
              {spotifyNotice}{" "}
              <button
                onClick={() => setSpotifyNotice(null)}
                className="ml-2 underline underline-offset-2 hover:text-cream"
              >
                Continue with Memory Radio
              </button>
            </div>
          )}

          <MusicPlayer
            open={playerOpen}
            onClose={() => setPlayerOpen(false)}
            onPlayingChange={setRadioPlaying}
            spotifyConnected={spotifyConnected}
          />
          <MemoryModal open={memoriesOpen} onClose={() => setMemoriesOpen(false)} />
          <AboutSection open={aboutOpen} onClose={() => setAboutOpen(false)} />
          <FinalScreen
            open={finalOpen}
            onPlayAgain={() => {
              setFinalOpen(false);
              setPlayerOpen(false);
              setRadioPlaying(false);
              setEntered(false);
            }}
          />
        </>
      )}
    </main>
  );
}
