/**
 * AMBIENCE LIBRARY
 * ----------------
 * Extremely subtle looping background sounds. Each can be individually
 * enabled/disabled. Add your own royalty-free .mp3/.ogg files under
 * /public/sounds/ambience/ — nothing plays until the user presses
 * "ENTER THE MEMORY" (browsers block autoplay audio anyway).
 */

export interface AmbienceSound {
  id: string;
  label: string;
  src: string;
  /** 0–1, kept low on purpose */
  defaultVolume: number;
  enabledByDefault: boolean;
}

export const ambienceLibrary: AmbienceSound[] = [
  {
    id: "room-tone",
    label: "Room ambience",
    src: "/sounds/ambience/room-tone.mp3",
    defaultVolume: 0.12,
    enabledByDefault: true,
  },
  {
    id: "ceiling-fan",
    label: "Ceiling fan",
    src: "/sounds/ambience/ceiling-fan.mp3",
    defaultVolume: 0.08,
    enabledByDefault: true,
  },
  {
    id: "clock-tick",
    label: "Clock ticking",
    src: "/sounds/ambience/clock-tick.mp3",
    defaultVolume: 0.06,
    enabledByDefault: false,
  },
  {
    id: "street",
    label: "Distant street noise",
    src: "/sounds/ambience/street.mp3",
    defaultVolume: 0.05,
    enabledByDefault: false,
  },
  {
    id: "birds",
    label: "Birds",
    src: "/sounds/ambience/birds.mp3",
    defaultVolume: 0.05,
    enabledByDefault: false,
  },
  {
    id: "radio-static",
    label: "Radio static",
    src: "/sounds/ambience/radio-static.mp3",
    defaultVolume: 0.1,
    enabledByDefault: false,
  },
  {
    id: "rain",
    label: "Rain",
    src: "/sounds/ambience/rain.mp3",
    defaultVolume: 0.07,
    enabledByDefault: false,
  },
];
