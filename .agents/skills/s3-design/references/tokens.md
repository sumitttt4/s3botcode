# Tokens

The source of truth is the code. If this page and the code disagree, the code wins; fix this page.

- App: `apps/web/src/r3/appearance/paper.css` (light and dark overrides on the shared theme).
- Site: `apps/site/app/globals.css` (`light-dark()` tokens at the top).

## Colour

| Role              | Light                                   | Dark                              |
| ----------------- | --------------------------------------- | --------------------------------- |
| Background        | `#ffffff`                               | `#000000`                         |
| Foreground / ink  | `#0a0a0a`                               | `#f2f2f0` (app), `#f5f5f5` (site) |
| Card / panel      | `#fafafa` / `#f4f4f4`                   | `#0b0b0b` / `#0c0c0c`             |
| Raised surface    | `#f6f6f6`                               | `#121212`–`#1a1a1a`               |
| Muted text        | `#6b6b6b`                               | `#8f8f8f`                         |
| Hairline / border | `#e6e6e6`–`#ebebeb`                     | `#1c1c1c`–`#262626`               |
| Input border      | `#d6d6d6`                               | white at ~12%                     |
| Primary button    | ink on paper: `#0a0a0a` bg, `#fff` text | `#f5f5f5` bg, `#000` text         |

Rules:

- No accent hue. Selection, focus and primary actions use ink.
- Semantic colour only with a word or icon beside it: success green, danger red, warning amber (the provider-terms notice). Never colour alone.
- Provider marks keep their own colours (Claude's `#d97757`); nothing else borrows them.
- Grey second lines (`.sub` on the site, `#6f6f6f`–`#8d8d8d` in video) carry the "muted" voice.

## Type

- Family: **Manrope** (variable). Mono only for code, ports and versions.
- Site scale: h1 `clamp(30px, 3.4vw, 40px)` / -0.025em; h2 `clamp(24px, 2.6vw, 30px)` / -0.02em; h3 `clamp(20px, 2vw, 24px)`; body 16px; small 13–14px; micro 12px.
- App: follows the shared theme sizes; do not enlarge app type.
- Video/social: headlines 84–136px weight 800, tracking -0.045em; subs 30–36px weight 500 grey.
- Weight does the work: 500 for body emphasis, 600–700 for headings in UI, 800 only for video/poster headlines.

## Space, radius, depth

- Gutter: `max(4vw, 16px)` on the site; 16px minimum side gutter on phones.
- Radius: controls 8–10px, cards 12–18px, pills 999px, bot tiles ~22% of size.
- Borders over shadows in UI: 1px hairlines. Shadows only to lift a floating card off a texture (deep, soft, black).
- Textures (Paper, Dither, Dots, Grain) sit behind content at low opacity; text and cards stay solid on top.

## Motion values

- Ease-out (enter, respond): `cubic-bezier(0.23, 1, 0.32, 1)`
- Ease-in-out (move on screen): `cubic-bezier(0.77, 0, 0.175, 1)`
- Drawer: `cubic-bezier(0.32, 0.72, 0, 1)`
- Durations: press 100–160ms, tooltip 125–200ms, dropdown 150–250ms, modal/drawer 200–300ms (marketing may run longer).
- Press: `scale(0.97)`. Enter: from `scale(0.95)` + `opacity: 0`, never `scale(0)`.
