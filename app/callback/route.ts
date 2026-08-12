import { NextRequest, NextResponse } from "next/server";
import { exchangeCodeForToken } from "@/lib/spotify";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const code = searchParams.get("code");
  const state = searchParams.get("state");
  const error = searchParams.get("error");
  const savedState = req.cookies.get("spotify_auth_state")?.value;

  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || req.nextUrl.origin;

  if (error) return NextResponse.redirect(`${baseUrl}/?spotify=denied`);
  if (!code || !state || state !== savedState) {
    return NextResponse.redirect(`${baseUrl}/?spotify=state_mismatch`);
  }

  try {
    const tokens = await exchangeCodeForToken(code);
    const res = NextResponse.redirect(`${baseUrl}/?spotify=connected`);

    const secure = req.nextUrl.protocol === "https:";

    res.cookies.set("spotify_access_token", tokens.access_token, {
      httpOnly: true,
      sameSite: "lax",
      secure,
      maxAge: tokens.expires_in,
      path: "/",
    });

    if (tokens.refresh_token) {
      res.cookies.set("spotify_refresh_token", tokens.refresh_token, {
        httpOnly: true,
        sameSite: "lax",
        secure,
        maxAge: 60 * 60 * 24 * 30,
        path: "/",
      });
    }

    res.cookies.delete("spotify_auth_state");
    return res;
  } catch {
    return NextResponse.redirect(`${baseUrl}/?spotify=error`);
  }
}
