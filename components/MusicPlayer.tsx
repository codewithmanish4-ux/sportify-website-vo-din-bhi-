"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Play, Pause, SkipBack, SkipForward, Volume2, VolumeX, X, ExternalLink } from "lucide-react";

declare global {
  interface Window {
    Spotify?: any;
    onSpotifyWebPlaybackSDKReady?: () => void;
  }
}

interface MusicPlayerProps {
  open: boolean;
  onClose: () => void;
  onPlayingChange: (playing: boolean) => void;
  spotifyConnected?: boolean;
}

type SpotifyState = {
  paused: boolean;
  position: number;
  duration: number;
  track: {
    name: string;
    artists: { name: string }[];
    album: { images: { url: string }[] };
    uri: string;
  } | null;
};

export default function MusicPlayer({
  open,
  onClose,
  onPlayingChange,
}: MusicPlayerProps) {
  const playerRef = useRef<any>(null);
  const deviceIdRef = useRef<string | null>(null);
  const rafRef = useRef<number | null>(null);

  const [connected, setConnected] = useState(false);
  const [sdkReady, setSdkReady] = useState(false);
  const [state, setState] = useState<SpotifyState | null>(null);
  const [position, setPosition] = useState(0);
  const [volume, setVolume] = useState(0.7);
  const [muted, setMuted] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function getToken() {
    const res = await fetch("/api/spotify/token", { cache: "no-store" });
    if (!res.ok) {
      throw new Error("Spotify is not connected.");
    }
    const data = await res.json();
    return data.access_token as string;
  }

  async function spotifyApi(path: string, options: RequestInit = {}) {
    const token = await getToken();
    const res = await fetch(`https://api.spotify.com/v1${path}`, {
      ...options,
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
        ...(options.headers || {}),
      },
    });
    if (!res.ok && res.status !== 204) {
      throw new Error(`Spotify request failed (${res.status}).`);
    }
    return res;
  }

  async function transferPlayback(deviceId: string) {
    try {
      await spotifyApi("/me/player", {
        method: "PUT",
        body: JSON.stringify({
          device_ids: [deviceId],
          play: false,
        }),
      });
    } catch {
      // The device can still appear in Spotify even if there is no active player.
    }
  }

  useEffect(() => {
    if (!open) return;

    let cancelled = false;

    async function checkConnection() {
      try {
        await getToken();
        if (!cancelled) setConnected(true);
      } catch {
        if (!cancelled) setConnected(false);
      }
    }

    checkConnection();
    return () => {
      cancelled = true;
    };
  }, [open]);

  useEffect(() => {
    if (!open || !connected) return;

    let cancelled = false;

    const setup = async () => {
      try {
        await getToken();

        if (!window.Spotify) {
          const existing = document.querySelector(
            'script[src="https://sdk.scdn.co/spotify-player.js"]'
          );

          if (!existing) {
            const script = document.createElement("script");
            script.src = "https://sdk.scdn.co/spotify-player.js";
            script.async = true;
            document.body.appendChild(script);
          }
        }

        window.onSpotifyWebPlaybackSDKReady = () => {
          if (cancelled || playerRef.current || !window.Spotify) return;

          const player = new window.Spotify.Player({
            name: "O Didi Kya Din The",
            getOAuthToken: async (cb: (token: string) => void) => {
              try {
                cb(await getToken());
              } catch {
                setConnected(false);
                setError("Spotify session expired. Connect Spotify again.");
              }
            },
            volume,
          });

          player.addListener("ready", async ({ device_id }: { device_id: string }) => {
            deviceIdRef.current = device_id;
            setSdkReady(true);
            setError(null);
            await transferPlayback(device_id);
          });

          player.addListener("not_ready", () => {
            setSdkReady(false);
          });

          player.addListener("initialization_error", ({ message }: { message: string }) => {
            setError(message);
          });

          player.addListener("authentication_error", ({ message }: { message: string }) => {
            setConnected(false);
            setError(message);
          });

          player.addListener("account_error", ({ message }: { message: string }) => {
            setError("Spotify Premium is required for web playback.");
            console.error(message);
          });

          player.addListener("playback_error", ({ message }: { message: string }) => {
            setError(message);
          });

          player.addListener("player_state_changed", (nextState: SpotifyState | null) => {
            if (!nextState) return;
            setState(nextState);
            setPosition(nextState.position);
            onPlayingChange(!nextState.paused);
            setError(null);
          });

          player.connect();
          playerRef.current = player;
        };

        if (window.Spotify && !playerRef.current) {
          window.onSpotifyWebPlaybackSDKReady?.();
        }
      } catch (e) {
        if (!cancelled) {
          setError(e instanceof Error ? e.message : "Could not connect to Spotify.");
        }
      }
    };

    setup();

    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, connected]);

  useEffect(() => {
    if (!state || state.paused) return;

    const tick = () => {
      setPosition((p) => Math.min(p + 250, state.duration));
      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [state]);

  useEffect(() => {
    playerRef.current?.setVolume(muted ? 0 : volume);
  }, [volume, muted]);

  useEffect(() => {
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      playerRef.current?.disconnect();
      playerRef.current = null;
    };
  }, []);

  function connectSpotify() {
    window.location.href = "/api/spotify/login";
  }

  async function togglePlay() {
    if (!playerRef.current) return;
    try {
      await playerRef.current.togglePlay();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Unable to play Spotify.");
    }
  }

  async function nextTrack() {
    try {
      await playerRef.current?.nextTrack();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Unable to skip.");
    }
  }

  async function previousTrack() {
    try {
      await playerRef.current?.previousTrack();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Unable to go back.");
    }
  }

  async function seek(value: number) {
    setPosition(value);
    try {
      await playerRef.current?.seek(value);
    } catch {
      // Ignore seek errors while Spotify is changing devices/tracks.
    }
  }

  function formatTime(ms: number) {
    const total = Math.floor(ms / 1000);
    const min = Math.floor(total / 60);
    const sec = total % 60;
    return `${min}:${String(sec).padStart(2, "0")}`;
  }

  const track = state?.track;
  const artwork = track?.album?.images?.[0]?.url;
  const progressMax = state?.duration || 1;
  const isPlaying = Boolean(state && !state.paused);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-50 flex items-end justify-center bg-black/75 backdrop-blur-sm px-0 sm:items-center sm:px-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label="Spotify music player"
        >
          <motion.div
            initial={{ y: 60, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 40, opacity: 0 }}
            transition={{ type: "spring", damping: 24, stiffness: 220 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-md rounded-t-3xl border border-white/10 bg-[#121212] p-5 text-white shadow-2xl sm:rounded-3xl sm:p-6"
          >
            <button
              onClick={onClose}
              className="absolute right-4 top-4 text-white/50 transition hover:text-white"
              aria-label="Close player"
            >
              <X size={20} />
            </button>

            <div className="mb-5 flex items-center gap-3 pr-8">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#1DB954]">
                <svg viewBox="0 0 24 24" className="h-6 w-6 fill-black" aria-label="Spotify">
                  <path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm4.59 14.43a.75.75 0 0 1-1.03.25c-2.82-1.72-6.37-2.11-10.55-1.15a.75.75 0 1 1-.34-1.46c4.58-1.05 8.5-.6 11.67 1.34.35.21.46.67.25 1.02Zm1.37-3.05a.94.94 0 0 1-1.29.31c-3.23-1.98-8.15-2.55-11.97-1.4a.94.94 0 1 1-.54-1.8c4.36-1.32 9.78-.68 13.49 1.59.43.26.57.83.31 1.3Zm.12-3.17C14.2 7.86 8.13 7.66 4.58 8.73a1.13 1.13 0 1 1-.65-2.16c4.08-1.23 10.87-.99 15.01 1.47a1.13 1.13 0 0 1-.86 2.17Z"/>
                </svg>
              </div>
              <div>
                <p className="text-lg font-semibold">Spotify</p>
                <p className="text-xs text-white/45">O Didi Kya Din The</p>
              </div>
            </div>

            {!connected ? (
              <div className="rounded-2xl border border-white/10 bg-white/5 p-6 text-center">
                <p className="mb-2 text-base font-semibold">Connect Spotify</p>
                <p className="mb-5 text-sm text-white/50">
                  Sign in with Spotify to play your music here.
                </p>
                <button
                  onClick={connectSpotify}
                  className="mx-auto flex items-center gap-2 rounded-full bg-[#1DB954] px-5 py-3 text-sm font-bold text-black transition hover:scale-[1.02] hover:bg-[#1ed760]"
                >
                  <span className="text-lg">●</span>
                  Connect Spotify
                </button>
              </div>
            ) : (
              <>
                <div className="mb-5 overflow-hidden rounded-2xl bg-[#181818]">
                  <div className="flex items-center gap-4 p-4">
                    {artwork ? (
                      <img
                        src={artwork}
                        alt=""
                        className="h-20 w-20 rounded-xl object-cover shadow-lg"
                      />
                    ) : (
                      <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-xl bg-[#282828] text-[#1DB954]">
                        <span className="text-3xl">♪</span>
                      </div>
                    )}
                    <div className="min-w-0">
                      <p className="truncate text-base font-bold">
                        {track?.name || "Open Spotify and choose a song"}
                      </p>
                      <p className="truncate text-sm text-white/50">
                        {track?.artists?.map((a) => a.name).join(", ") || "No song playing"}
                      </p>
                    </div>
                  </div>

                  <div className="px-4 pb-4">
                    <input
                      type="range"
                      min={0}
                      max={progressMax}
                      step={250}
                      value={Math.min(position, progressMax)}
                      onChange={(e) => seek(Number(e.target.value))}
                      className="w-full accent-[#1DB954]"
                      aria-label="Song progress"
                    />
                    <div className="mt-1 flex justify-between text-[10px] text-white/40">
                      <span>{formatTime(position)}</span>
                      <span>{formatTime(progressMax)}</span>
                    </div>
                  </div>
                </div>

                <div className="mb-4 flex items-center justify-center gap-7">
                  <button
                    onClick={previousTrack}
                    className="text-white/70 transition hover:scale-110 hover:text-white"
                    aria-label="Previous song"
                  >
                    <SkipBack size={22} fill="currentColor" />
                  </button>

                  <button
                    onClick={togglePlay}
                    disabled={!sdkReady}
                    className="flex h-14 w-14 items-center justify-center rounded-full bg-[#1DB954] text-black shadow-lg transition hover:scale-105 disabled:cursor-not-allowed disabled:opacity-40"
                    aria-label={isPlaying ? "Pause" : "Play"}
                  >
                    {isPlaying ? (
                      <Pause size={23} fill="currentColor" />
                    ) : (
                      <Play size={23} fill="currentColor" className="ml-1" />
                    )}
                  </button>

                  <button
                    onClick={nextTrack}
                    className="text-white/70 transition hover:scale-110 hover:text-white"
                    aria-label="Next song"
                  >
                    <SkipForward size={22} fill="currentColor" />
                  </button>
                </div>

                <div className="flex items-center gap-3">
                  <button
                    onClick={() => setMuted((m) => !m)}
                    className="text-white/55 hover:text-white"
                    aria-label={muted ? "Unmute" : "Mute"}
                  >
                    {muted ? <VolumeX size={17} /> : <Volume2 size={17} />}
                  </button>
                  <input
                    type="range"
                    min={0}
                    max={1}
                    step={0.01}
                    value={muted ? 0 : volume}
                    onChange={(e) => {
                      setVolume(Number(e.target.value));
                      setMuted(false);
                    }}
                    className="w-full accent-[#1DB954]"
                    aria-label="Volume"
                  />
                  <a
                    href="https://open.spotify.com"
                    target="_blank"
                    rel="noreferrer"
                    className="text-white/45 transition hover:text-[#1DB954]"
                    aria-label="Open Spotify"
                  >
                    <ExternalLink size={16} />
                  </a>
                </div>

                {error && (
                  <p className="mt-4 rounded-xl bg-red-500/10 px-3 py-2 text-center text-xs text-red-300">
                    {error}
                  </p>
                )}

                {!sdkReady && !error && (
                  <p className="mt-4 text-center text-xs text-white/40">
                    Starting Spotify player…
                  </p>
                )}
              </>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
