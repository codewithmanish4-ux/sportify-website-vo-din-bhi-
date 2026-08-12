import { NextResponse } from "next/server";
import { buildAuthorizeUrl, isSpotifyConfigured } from "@/lib/spotify";

export async function GET() {
  if (!isSpotifyConfigured()) {
    return NextResponse.json(
      { error: "Spotify is not configured on this server yet." },
      { status: 503 }
    );
  }

  const state = crypto.randomUUID();
  const url = buildAuthorizeUrl(state);

  const res = NextResponse.redirect(url);
  res.cookies.set("spotify_auth_state", state, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    maxAge: 60 * 10,
    path: "/",
  });
  return res;
}
