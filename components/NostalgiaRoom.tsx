"use client";

import { useState } from "react";
import ParallaxLayer from "./ParallaxLayer";
import DustParticles from "./DustParticles";
import LightLeak from "./LightLeak";
import FilmGrain from "./FilmGrain";
import Vignette from "./Vignette";
import WarmBulb from "./WarmBulb";
import Window from "./Window";
import OldMan from "./OldMan";
import Radio from "./Radio";
import CRTTV from "./CRTTV";
import WallClock from "./WallClock";
import PhotoFrame from "./PhotoFrame";
import Cassette from "./Cassette";
import Newspaper from "./Newspaper";
import Diary from "./Diary";
import CalendarWall from "./CalendarWall";
import { readLocalStorage, writeLocalStorage } from "@/lib/utils";

interface NostalgiaRoomProps {
  onOpenRadio: () => void;
  radioPlaying: boolean;
}

export default function NostalgiaRoom({ onOpenRadio, radioPlaying }: NostalgiaRoomProps) {
  const [bulbOn, setBulbOn] = useState<boolean>(() => readLocalStorage("odidi.bulbOn", true));
  const [windowBright, setWindowBright] = useState<boolean>(() => readLocalStorage("odidi.windowBright", true));

  function toggleBulb() {
    setBulbOn((v) => {
      writeLocalStorage("odidi.bulbOn", !v);
      return !v;
    });
  }
  function toggleWindow() {
    setWindowBright((v) => {
      writeLocalStorage("odidi.windowBright", !v);
      return !v;
    });
  }

  return (
    <div className="relative h-[100dvh] w-full overflow-hidden">
      {/* back wall — worn teal plaster, matched to the reference room */}
      <ParallaxLayer depth={0.4}>
        <div
          className="absolute inset-0"
          style={{
            background: bulbOn
              ? "linear-gradient(to bottom, #3E6E5E 0%, #2C5045 55%, #1A342C 100%)"
              : "linear-gradient(to bottom, #274A3F 0%, #1A342C 60%, #10201A 100%)",
          }}
        />
        {/* patchy plaster wear */}
        <div
          className="absolute inset-0 opacity-[0.14] mix-blend-multiply"
          style={{
            backgroundImage:
              "radial-gradient(circle at 15% 25%, rgba(0,0,0,0.35) 0, transparent 18%), radial-gradient(circle at 70% 55%, rgba(0,0,0,0.3) 0, transparent 22%), radial-gradient(circle at 40% 80%, rgba(0,0,0,0.25) 0, transparent 16%), radial-gradient(circle at 88% 15%, rgba(255,255,255,0.08) 0, transparent 14%)",
          }}
        />
        <div
          className="absolute inset-0 opacity-[0.05]"
          style={{
            backgroundImage:
              "repeating-linear-gradient(90deg, rgba(0,0,0,0.4) 0px, transparent 2px, transparent 90px)",
          }}
        />
      </ParallaxLayer>

      {/* floor — grey stone/terrazzo */}
      <ParallaxLayer depth={0.6}>
        <div
          className="absolute inset-x-0 bottom-0 h-[30%]"
          style={{ background: "linear-gradient(to bottom, #8A9490 0%, #5C6663 100%)" }}
        />
        <div
          className="absolute inset-x-0 bottom-0 h-[30%] opacity-20 mix-blend-multiply"
          style={{
            backgroundImage:
              "radial-gradient(circle at 20% 30%, rgba(0,0,0,0.5) 0, transparent 3%), radial-gradient(circle at 55% 60%, rgba(0,0,0,0.4) 0, transparent 2.5%), radial-gradient(circle at 80% 40%, rgba(0,0,0,0.5) 0, transparent 3%), radial-gradient(circle at 35% 80%, rgba(0,0,0,0.4) 0, transparent 2.5%)",
            backgroundSize: "60px 60px",
          }}
        />
      </ParallaxLayer>

      {/* hanging string of small charms/cloth near the ceiling */}
      <ParallaxLayer depth={0.8}>
        <div className="absolute left-[2%] top-0 h-10 w-[30%] sm:w-[24%]" aria-hidden="true">
          <svg viewBox="0 0 200 40" className="h-full w-full" preserveAspectRatio="none">
            <path d="M0 2 Q50 22 100 8 T200 4" stroke="#C9A876" strokeWidth="1.5" fill="none" opacity="0.6" />
            {[20, 55, 90, 130, 165].map((x, i) => (
              <rect key={i} x={x} y={6 + (i % 2) * 3} width="6" height={10 + (i % 3) * 4} rx="1" fill={i % 2 ? "#8C3A2B" : "#D8A85B"} opacity="0.75" />
            ))}
          </svg>
        </div>
      </ParallaxLayer>

      {/* furniture layer: window, clock, calendars, photos */}
      <ParallaxLayer depth={1}>
        <Window bright={windowBright} onToggle={toggleWindow} />
        <CalendarWall />
        <WallClock />
        <PhotoFrame />
      </ParallaxLayer>

      {/* mid layer: old man, radio, TV, table objects */}
      <ParallaxLayer depth={1.4}>
        <OldMan listening={radioPlaying} />
        <Radio playing={radioPlaying} onOpen={onOpenRadio} />
        <CRTTV />
        <Cassette onOpenPlayer={onOpenRadio} />
        <Newspaper />
        <Diary />
      </ParallaxLayer>

      {/* light + bulb */}
      <WarmBulb on={bulbOn} onToggle={toggleBulb} />

      {/* foreground particles + effects */}
      <ParallaxLayer depth={2.4}>
        <DustParticles visible={bulbOn} />
      </ParallaxLayer>
      <LightLeak />
      <FilmGrain />
      <Vignette />
    </div>
  );
}
