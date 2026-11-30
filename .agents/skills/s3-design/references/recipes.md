# Recipes

## App screen

- Lead with the object of the work (the bot, the thread, the routine), not chrome.
- Density: compact lists, comfortable reading width for messages.
- Bot-specific UI (Manage panel: Activity, Routines, Playbooks, Memory, Browser, Access) keeps the panel pattern; new bot features add a tab or a card in an existing tab before inventing a page.
- Every new string goes through i18n (`apps/web/src/i18n/translations`, `vp run i18n:generate`).
- Check: light and dark, desktop and narrow window, keyboard path, empty/error states. Use `test-t3-app` for a real render.

## Landing section (apps/site)

- Structure in use: Nav → hero ("S3botcode" + one-line sub, real screenshot on a still texture, "Works with" logos) → interactive crew demo → numbered chapters (Describe, Routines, Memory, Handoffs), each with a working demo and one texture → steps → FAQ → final CTA → footer.
- Each chapter: one heading, one grey `.sub` line, one interactive demo that changes visibly when tapped.
- Copy: short, plain, ours. Headings ≤ 6 words.
- Motion via `app/Motion.tsx` (`Reveal`, `Sequence`, `Step`); shaders via `app/Texture.tsx` at speed 0.
- Check at 320px, 768px, 1280px; no horizontal scroll; tap every demo.

## Screenshots (README, store, site)

- Stage the real app with fictional data (project `mugshot`, machine `Workstation`, bots Scout, Relay, Patch, Pulse, Ledger, Quill, Tally, Nova). Never the owner's threads, names or paths.
- Capture at deviceScaleFactor 2, 1440×900. Dismiss one-time notices first.
- Light and dark versions; light must be pure white.

## Launch video

Use the `launch-video` skill for staging and rendering, with this house style (built for the v0.1.13 video):

- 1600×900 story canvas → 1920×1080, 30 fps, 30–40 s, 120 BPM grid (cuts on 0.5s beats).
- Pure black with a faint top glow and still grain. Manrope 800 headlines at the top, grey second line.
- Show the real UI as **large flat cards cropped from 2× screenshots** (readable on a phone), not tilted full windows; one idea per scene; highlight rings, a click ripple, clip-path reveals for streaming text.
- Each scene fades out before the next fades in (no overlapping headlines); soft white flash on hard cuts.
- One animation per property per element (key everything on one timeline).
- Sound: original, synthesised (kick on the beat, hats, soft bass/pad, whoosh on cuts, pop on cards, click on cursor, chime on highlights, riser into the outro, impact on the logo). Loudness -14 LUFS, true peak ≤ -1 dBTP. Never reuse a reference video's audio.
- Outro: brand mark, "S3botcode", "Bots and coding agents, side by side.", "Download for Windows", site URL.

## Artifact, deck or doc about S3botcode

- Same palette and Manrope; screenshots over illustrations; one idea per slide or section.
- Use Glaze components (Normal finish) when building an interactive page.
