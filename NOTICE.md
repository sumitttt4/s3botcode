# Notice

S3botcode is an unofficial fork based on the T3 Code source code. Not affiliated with, endorsed by, or maintained by T3 Tools, Inc.

## Upstream sources

- **T3 Code**: https://github.com/pingdotgg/t3code, Copyright (c) 2026 T3 Tools Inc. MIT License (see [LICENSE](LICENSE)).
- **R3 Code** (bots layer): https://github.com/rohit3a/t3code, branch `feat/bots-v1`, commit `b25613c2e954b50cb1ed3f2e7ae4110b6dc57193`, by rohit3a. An unofficial fork of T3 Code that adds Bots. Distributed under the same MIT License; its contributing guide states that contributions are released under that license. This repository keeps that fork's full commit history.

Every copyright and license notice in the upstream files is kept as it was. Third-party dependency notices are listed under [third-party-licenses](third-party-licenses) and in the app's About settings.

## Trademarks

"T3 Code", "T3 Connect", "T3 Tools", the T3 wordmark, logos and icons are trademarks of T3 Tools, Inc. (see [TRADEMARK.md](TRADEMARK.md)). This app does not use them as its name or branding: its name, icons, install folder, data folder, URL scheme and port are its own (see `packages/shared/src/branding.ts`). Where the UI names T3 Code, it does so only as plain-text factual attribution or to refer to T3 Code itself.

This app does not use T3 Tools' hosted services: T3 Connect is not configured, product analytics are switched off (nothing is sent to T3 Tools' ingest endpoint), and there is no update feed.

## Design references

The visual direction draws on ideas from public screenshots of DuskBot (https://github.com/DuskBotAI/duskbot, PolyForm Noncommercial 1.0.0). No DuskBot source, styles, components, images, icons, sounds or text are included in this repository. The OpenMausBot and MausBot names and mascot are not used.

## App icon

The app icon in `assets/product/` (a pixel bot on a black square) is original artwork drawn from a grid in code by `scripts/product/make-placeholder-icons.py`.

## Backgrounds and bot faces

The optional backgrounds (Settings → Appearance → Background) are drawn with **Paper Shaders** (`@paper-design/shaders` and `@paper-design/shaders-react`, Apache License 2.0), rendered as one still frame. Its NOTICE reads: "Paper Shaders. Copyright 2026 Paper. Powered by Paper Shaders: https://shaders.paper.design". The pixel bot faces are generated from a seed by `packages/shared/src/r3/pixelBot.ts`; no artwork from DuskBot or any other project is used.

## Fonts

The interface font is **Manrope** (Copyright 2018 The Manrope Project Authors), bundled through `@fontsource-variable/manrope` and licensed under the SIL Open Font License 1.1; the license text ships in that package and is listed in the app's third-party notices.

The landing page (`apps/site`) uses **Apfel Grotezk Mittel** (Copyright 2023 Collletttivo), licensed under the SIL Open Font License 1.1; the license text is in `apps/site/app/fonts/ApfelGrotezk-LICENSE.txt`.
