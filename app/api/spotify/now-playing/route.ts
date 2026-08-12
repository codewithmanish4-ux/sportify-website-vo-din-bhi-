import { NextRequest, NextResponse } from "next/server";
import { fetchNowPlaying, isSpotifyConfigured, refreshAccessToken } from "@/lib/spotify";

export async function GET(req: NextRequest) {
  if (!isSpotifyConfigured()) {
    return NextResponse.json({ connected: false, reason: "not_configured" });
  }

  let accessToken = req.cookies.get("spotify_access_token")?.value;
  const refreshToken = req.cookies.get("spotify_refresh_token")?.value;

  if (!accessToken && !refreshToken) {
    return NextResponse.json({ connected: false, reason: "not_authenticated" });
  }

  let refreshedCookie: { token: string; expiresIn: number } | null = null;

  if (!accessToken && refreshToken) {
    try {
      const tokens = await refreshAccessToken(refreshToken);
      accessToken = tokens.access_token;
      refreshedCookie = { token: tokens.access_token, expiresIn: tokens.expires_in };
    } catch {
      return NextResponse.json({ connected: false, reason: "refresh_failed" });
    }
  }

  try {
    const nowPlaying = await fetchNowPlaying(accessToken!);
    const res = NextResponse.json({ connected: true, ...nowPlaying });
    if (refreshedCookie) {
      res.cookies.set("spotify_access_token", refreshedCookie.token, {
        httpOnly: true,
        sameSite: "lax",
        secure: true,
        maxAge: refreshedCookie.expiresIn,
        path: "/",
      });
    }
    return res;
  } catch {
    return NextResponse.json({ connected: false, reason: "fetch_failed" });
  }
}
