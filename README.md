# O Didi Kya Din The

> Woh din bhi kya din the…

An interactive, cinematic nostalgia experience — an old Indian room,
early 2000s, an elderly man listening to the radio. Built with
Next.js 15, TypeScript, Tailwind CSS, and Framer Motion.

---

## 1. Running it locally

This repo was written in a sandboxed environment without internet
access, so the install/build was **not** run or verified here — do
that on your machine:

```bash
npm install
npm run dev
```

Then open http://127.0.0.1:3000.

To build for production:

```bash
npm run build
npm run start
```

Requires Node.js 18.17+.

---

## 2. Environment variables

Copy `.env.example` to `.env.local` and fill in what you have:

```
SPOTIFY_CLIENT_ID=
SPOTIFY_CLIENT_SECRET=
NEXT_PUBLIC_SPOTIFY_CLIENT_ID=
NEXT_PUBLIC_BASE_URL=http://127.0.0.1:3000
```

**The site works fully without any of these set.** Spotify is
optional — with no credentials, the radio just uses the built-in
"Memory Radio" fallback player.

---

## 3. Connecting Spotify

1. Create an app at the [Spotify Developer Dashboard](https://developer.spotify.com/dashboard).
2. Add a Redirect URI matching `NEXT_PUBLIC_BASE_URL` + `/api/spotify/callback`
   (e.g. `http://127.0.0.1:3000/api/spotify/callback`).
3. Copy the Client ID and Client Secret into `.env.local`.
4. Visit `/api/spotify/login` to start the OAuth flow. Tokens are
   stored in httpOnly cookies — the client secret never reaches the
   browser.
5. `/api/spotify/now-playing` returns your current Spotify track
   metadata (title, artist, artwork) once connected.

Note: actually **playing** audio through Spotify in-browser requires
the Spotify Web Playback SDK and a Premium account. This repo wires
up the OAuth + metadata layer; if the SDK isn't wired up in your
deployment, the UI shows "Spotify playback is unavailable right now"
and falls back to Memory Radio automatically — the app is never
blocked by Spotify being unavailable.

---

## 4. Adding songs

Edit `config/music.ts`. Each track takes:

```ts
{
  id: "track-09",
  title: "Your Song",
  artist: "Artist Name",
  spotifyId: "3n3Ppam7vgaVa1iaRUc9Lp", // optional, real Spotify track ID
  audioSrc: "/sounds/demo/track-09.mp3", // optional, your own hosted file
  cover: "/images/cover-09.webp",
  duration: 200,
}
```

Drop actual audio files into `public/sounds/demo/`. **Never commit
copyrighted audio** — use your own recordings, royalty-free tracks,
or licensed files you have rights to host.

---

## 5. Ambience sounds

Edit `config/ambience.ts` to enable/disable and retune the looping
background sounds (ceiling fan, clock tick, distant street, birds,
radio static, rain). Add files to `public/sounds/ambience/`. Nothing
autoplays before the user clicks "ENTER THE MEMORY."

---

## 6. Replacing room / character art

The whole scene — walls, floor, old man, radio, TV, furniture — is
drawn with SVG and CSS directly in the components (no image files
required to run):

- `components/OldMan.tsx`
- `components/Radio.tsx`
- `components/CRTTV.tsx`
- `components/NostalgiaRoom.tsx` (walls, floor, layout)
- `components/Window.tsx`, `WallClock.tsx`, `PhotoFrame.tsx`,
  `Cassette.tsx`, `Newspaper.tsx`, `Diary.tsx`

To swap in real illustrations or generated artwork instead, drop
files into `public/images/` (see the README there for suggested
names) and render them with `next/image` inside the matching
component.

---

## 7. Changing colors

All palette values live in `tailwind.config.ts` under
`theme.extend.colors` (`cream`, `paper`, `dustyorange`, `mutedyellow`,
`woodbrown`, `darkwood`, `charcoal`, `redaccent`, `bulb`). Change a
hex value there and it updates everywhere those Tailwind classes are
used.

---

## 8. Changing nostalgia messages

- **Memories grid**: `MEMORIES` array in `components/MemoryModal.tsx`
- **Diary entry**: text inside `components/Diary.tsx`
- **CRT TV messages**: `MESSAGES` array in `components/CRTTV.tsx`
- **Newspaper copy**: inside `components/Newspaper.tsx`
- **Hero / about / final screen copy**: `components/IntroScreen.tsx`,
  `components/AboutSection.tsx`, `components/FinalScreen.tsx`

---

## 9. Project structure

```
app/
  page.tsx                 — orchestrates intro → room → modals
  layout.tsx                — fonts + metadata
  globals.css
  api/spotify/login/route.ts
  api/spotify/callback/route.ts
  api/spotify/now-playing/route.ts

components/
  IntroScreen.tsx  NostalgiaRoom.tsx  OldMan.tsx  Radio.tsx
  MusicPlayer.tsx  CRTTV.tsx  WallClock.tsx  PhotoFrame.tsx
  Cassette.tsx  Newspaper.tsx  Diary.tsx  Window.tsx  WarmBulb.tsx
  FilmGrain.tsx  DustParticles.tsx  LightLeak.tsx  CRTOverlay.tsx
  Vignette.tsx  RadioGlow.tsx  RoomAmbience.tsx  ParallaxLayer.tsx
  MemoryModal.tsx  Navigation.tsx  AboutSection.tsx  FinalScreen.tsx

config/
  music.ts        — the playlist ("OG YAADEN")
  ambience.ts      — background sound library

lib/
  spotify.ts       — server-only OAuth + API helpers
  audio.ts         — HTML5 Audio wrapper, fails gracefully
  utils.ts

public/
  images/  sounds/demo/  sounds/ambience/  textures/

.env.example
```

---

## 10. Deploying to Vercel

1. Push this repo to GitHub/GitLab/Bitbucket.
2. Import it at [vercel.com/new](https://vercel.com/new).
3. In Project Settings → Environment Variables, add
   `SPOTIFY_CLIENT_ID`, `SPOTIFY_CLIENT_SECRET`,
   `NEXT_PUBLIC_SPOTIFY_CLIENT_ID`, and `NEXT_PUBLIC_BASE_URL`
   (your production URL, e.g. `https://your-app.vercel.app`).
4. Add that same production URL + `/api/spotify/callback` as a
   Redirect URI in your Spotify Dashboard app.
5. Deploy. Vercel runs `npm install` and `npm run build`
   automatically.

---

## Accessibility & performance notes

- Respects `prefers-reduced-motion` globally (see `globals.css`).
- All interactive room objects are real `<button>` elements with
  `aria-label`s and visible focus rings.
- Mouse parallax is disabled on touch devices and under reduced
  motion.
- Particle/effect layers are CSS/SVG-based, not canvas loops, to
  keep the room lightweight on mobile.
