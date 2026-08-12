/**
 * MUSIC LIBRARY
 * -------------
 * This is the single place to configure the "OG YAADEN" playlist.
 *
 * Every track can work in one of two ways:
 *  1. `spotifyId` — a real Spotify track ID. If Spotify is connected, the
 *     player will show live metadata/artwork for it and can hand off to
 *     the Spotify Web Playback SDK (Premium accounts only).
 *  2. `audioSrc` — a path under /public/sounds to a legally-hosted or
 *     self-owned audio file, used by the fallback "Memory Radio" player.
 *
 * You can set both, either, or neither (neither still renders fine — the
 * player shows the track card with a "no audio available" state).
 *
 * IMPORTANT: do not commit copyrighted audio files to this repo. Replace
 * the placeholders below with your own legally-hosted files or real
 * Spotify track IDs.
 */

export interface Track {
  id: string;
  title: string;
  artist: string;
  /** Real Spotify track ID, e.g. "3n3Ppam7vgaVa1iaRUc9Lp" */
  spotifyId?: string;
  /** Optional direct Spotify share URL, shown as a "listen on Spotify" link */
  spotifyUrl?: string;
  /** Path under /public/sounds for the fallback demo player */
  audioSrc?: string;
  /** Path under /public/images for cover art; falls back to a generated one */
  cover?: string;
  /** Track length in seconds, used before real metadata loads */
  duration?: number;
}

export const playlist: Track[] = [
  {
    id: "track-01",
    title: "Woh Din",
    artist: "OG Yaaden",
    audioSrc: "/sounds/demo/track-01.mp3",
    cover: "/images/cover-01.webp",
    duration: 214,
  },
  {
    id: "track-02",
    title: "Purani Yaadein",
    artist: "OG Yaaden",
    audioSrc: "/sounds/demo/track-02.mp3",
    cover: "/images/cover-02.webp",
    duration: 198,
  },
  {
    id: "track-03",
    title: "School Ke Din",
    artist: "OG Yaaden",
    audioSrc: "/sounds/demo/track-03.mp3",
    cover: "/images/cover-03.webp",
    duration: 231,
  },
  {
    id: "track-04",
    title: "Shaam Ka Radio",
    artist: "OG Yaaden",
    audioSrc: "/sounds/demo/track-04.mp3",
    cover: "/images/cover-04.webp",
    duration: 205,
  },
  {
    id: "track-05",
    title: "Pehli Baarish",
    artist: "OG Yaaden",
    audioSrc: "/sounds/demo/track-05.mp3",
    cover: "/images/cover-05.webp",
    duration: 220,
  },
  {
    id: "track-06",
    title: "Gali Ke Din",
    artist: "OG Yaaden",
    audioSrc: "/sounds/demo/track-06.mp3",
    cover: "/images/cover-06.webp",
    duration: 189,
  },
  {
    id: "track-07",
    title: "Bachpan",
    artist: "OG Yaaden",
    audioSrc: "/sounds/demo/track-07.mp3",
    cover: "/images/cover-07.webp",
    duration: 243,
  },
  {
    id: "track-08",
    title: "2003",
    artist: "OG Yaaden",
    audioSrc: "/sounds/demo/track-08.mp3",
    cover: "/images/cover-08.webp",
    duration: 211,
  },
];

export const PLAYLIST_NAME = "OG YAADEN";
