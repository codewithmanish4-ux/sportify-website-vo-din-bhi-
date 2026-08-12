import { NextRequest, NextResponse } from "next/server";
import { refreshAccessToken } from "@/lib/spotify";

export async function GET(req: NextRequest) {
  let accessToken = req.cookies.get("spotify_access_token")?.value;
  const refreshToken = req.cookies.get("spotify_refresh_token")?.value;

  if (!accessToken && refreshToken) {
    try {
      const tokens = await refreshAccessToken(refreshToken);
      accessToken = tokens.access_token;

      const res = NextResponse.json({ access_token: accessToken });
      res.cookies.set("spotify_access_token", accessToken, {
        httpOnly: true,
        sameSite: "lax",
        secure: req.nextUrl.protocol === "https:",
        maxAge: tokens.expires_in,
        path: "/",
      });
      return res;
    } catch {
      return NextResponse.json({ error: "Spotify session expired" }, { status: 401 });
    }
  }

  if (!accessToken) {
    return NextResponse.json({ error: "Spotify is not connected" }, { status: 401 });
  }

  return NextResponse.json({ access_token: accessToken });
}
