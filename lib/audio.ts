"use client";

/**
 * Small wrapper around the HTML5 Audio API used by the fallback
 * "Memory Radio" player and the ambience layer. Designed to fail
 * silently if a given file doesn't exist yet (e.g. before the user
 * has dropped real audio into /public/sounds) — the UI still works,
 * it just has nothing audible to play.
 */

export type AudioStatus = "idle" | "loading" | "playing" | "paused" | "error";

export class ManagedAudio {
  private audio: HTMLAudioElement | null = null;
  private _status: AudioStatus = "idle";
  private listeners = new Set<(status: AudioStatus) => void>();

  constructor(private src: string, private loop = false) {}

  private ensureElement() {
    if (typeof window === "undefined") return null;
    if (!this.audio) {
      const el = new Audio();
      el.src = this.src;
      el.loop = this.loop;
      el.preload = "auto";
      el.addEventListener("error", () => this.setStatus("error"));
      el.addEventListener("playing", () => this.setStatus("playing"));
      el.addEventListener("pause", () => this.setStatus("paused"));
      this.audio = el;
    }
    return this.audio;
  }

  private setStatus(s: AudioStatus) {
    this._status = s;
    this.listeners.forEach((l) => l(s));
  }

  get status() {
    return this._status;
  }

  onStatusChange(cb: (status: AudioStatus) => void) {
    this.listeners.add(cb);
    return () => this.listeners.delete(cb);
  }

  async play(volume = 1) {
    const el = this.ensureElement();
    if (!el) return;
    el.volume = volume;
    this.setStatus("loading");
    try {
      await el.play();
    } catch {
      // Autoplay was blocked, or the file is missing/unsupported —
      // fail quietly, the UI reflects "error"/"paused" state instead.
      this.setStatus("error");
    }
  }

  pause() {
    this.audio?.pause();
  }

  setVolume(volume: number) {
    if (this.audio) this.audio.volume = volume;
  }

  seek(seconds: number) {
    if (this.audio) this.audio.currentTime = seconds;
  }

  get currentTime() {
    return this.audio?.currentTime ?? 0;
  }

  get duration() {
    return this.audio?.duration ?? 0;
  }

  destroy() {
    this.audio?.pause();
    this.audio = null;
    this.listeners.clear();
  }
}

/** Lazily creates and caches one ManagedAudio instance per src. */
const cache = new Map<string, ManagedAudio>();
export function getManagedAudio(src: string, loop = false): ManagedAudio {
  const key = `${src}|${loop}`;
  if (!cache.has(key)) cache.set(key, new ManagedAudio(src, loop));
  return cache.get(key)!;
}
