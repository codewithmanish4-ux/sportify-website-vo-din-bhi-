/**
 * Spotify integration helpers.
 *
 * All calls that need the client secret happen on the server
 * (see app/api/spotify/*). Nothing in this file that references
 * SPOTIFY_CLIENT_SECRET is ever imported into a "use client" component.
 */

const SPOTIFY_AUTH_URL = "https://accounts.spotify.com/authorize";
const SPOTIFY_TOKEN_URL = "https://accounts.spotify.com/api/token";
const SPOTIFY_API_BASE = "https://api.spotify.com/v1";

export const SPOTIFY_SCOPES = [
  "user-read-email",
  "user-read-playback-state",
  "user-modify-playback-state",
  "user-read-currently-playing",
  "streaming",
].join(" ");

export function getRedirectUri(): string {
  if (process.env.SPOTIFY_REDIRECT_URI) {
    return process.env.SPOTIFY_REDIRECT_URI;
  }
  const base = process.env.NEXT_PUBLIC_BASE_URL || "http://127.0.0.1:3000";
  return `${base.replace(/\/$/, "")}/callback`;
}

export function buildAuthorizeUrl(state: string): string {
  const clientId = process.env.SPOTIFY_CLIENT_ID || process.env.NEXT_PUBLIC_SPOTIFY_CLIENT_ID;
  if (!clientId) {
    throw new Error("Spotify client ID is not configured");
  }
  const params = new URLSearchParams({
    client_id: clientId,
    response_type: "code",
    redirect_uri: getRedirectUri(),
    scope: SPOTIFY_SCOPES,
    state,
  });
  return `${SPOTIFY_AUTH_URL}?${params.toString()}`;
}

export interface SpotifyTokenResponse {
  access_token: string;
  token_type: string;
  scope: string;
  expires_in: number;
  refresh_token?: string;
}

/** Exchanges an authorization code for tokens. Server-only (uses the secret). */
export async function exchangeCodeForToken(code: string): Promise<SpotifyTokenResponse> {
  const clientId = process.env.SPOTIFY_CLIENT_ID;
  const clientSecret = process.env.SPOTIFY_CLIENT_SECRET;
  if (!clientId || !clientSecret) {
    throw new Error("Spotify credentials are not configured on the server");
  }

  const basic = Buffer.from(`${clientId}:${clientSecret}`).toString("base64");
  const res = await fetch(SPOTIFY_TOKEN_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
      Authorization: `Basic ${basic}`,
    },
    body: new URLSearchParams({
      grant_type: "authorization_code",
      code,
      redirect_uri: getRedirectUri(),
    }),
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error(`Spotify token exchange failed: ${res.status}`);
  }
  return res.json();
}

/** Refreshes an access token. Server-only (uses the secret). */
export async function refreshAccessToken(refreshToken: string): Promise<SpotifyTokenResponse> {
  const clientId = process.env.SPOTIFY_CLIENT_ID;
  const clientSecret = process.env.SPOTIFY_CLIENT_SECRET;
  if (!clientId || !clientSecret) {
    throw new Error("Spotify credentials are not configured on the server");
  }

  const basic = Buffer.from(`${clientId}:${clientSecret}`).toString("base64");
  const res = await fetch(SPOTIFY_TOKEN_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
      Authorization: `Basic ${basic}`,
    },
    body: new URLSearchParams({
      grant_type: "refresh_token",
      refresh_token: refreshToken,
    }),
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error(`Spotify token refresh failed: ${res.status}`);
  }
  return res.json();
}

export interface NowPlaying {
  isPlaying: boolean;
  title?: string;
  artist?: string;
  albumArt?: string;
  trackId?: string;
  durationMs?: number;
  progressMs?: number;
}

/** Fetches the user's currently playing track. Server-only. */
export async function fetchNowPlaying(accessToken: string): Promise<NowPlaying> {
  const res = await fetch(`${SPOTIFY_API_BASE}/me/player/currently-playing`, {
    headers: { Authorization: `Bearer ${accessToken}` },
    cache: "no-store",
  });

  if (res.status === 204 || res.status === 202) {
    return { isPlaying: false };
  }
  if (!res.ok) {
    throw new Error(`Spotify now-playing request failed: ${res.status}`);
  }

  const data = await res.json();
  const item = data?.item;
  if (!item) return { isPlaying: false };

  return {
    isPlaying: Boolean(data.is_playing),
    title: item.name,
    artist: (item.artists || []).map((a: { name: string }) => a.name).join(", "),
    albumArt: item.album?.images?.[0]?.url,
    trackId: item.id,
    durationMs: item.duration_ms,
    progressMs: data.progress_ms,
  };
}

export function isSpotifyConfigured(): boolean {
  return Boolean(process.env.SPOTIFY_CLIENT_ID && process.env.SPOTIFY_CLIENT_SECRET);
}
