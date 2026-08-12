# Images

The room, the old man, the radio, and the furniture are currently
drawn entirely with SVG/CSS inside the components (no image files
required) — see `components/OldMan.tsx`, `components/Radio.tsx`,
`components/CRTTV.tsx`, etc.

If you'd like to swap in real illustrations or generated art, add
files here (e.g. `room.webp`, `old-man.webp`, `radio.webp`,
`tv.webp`, `window.webp`, `photo-1.webp`, `photo-2.webp`,
`cassette.webp`) and reference them from the matching component with
next/image. Track cover art referenced in `config/music.ts`
(`cover-01.webp` etc.) also belongs here.
