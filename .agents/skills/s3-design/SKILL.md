---
name: s3-design
description: S3botcode's design system and the owner's design thinking. Use before any visual or interaction work on S3botcode — the desktop/web app UI, the landing site (apps/site), README or store screenshots, social posts, launch videos, artifacts or decks about S3botcode — and when reviewing any of it. Layers the house look (pure black/white, Manrope, pixel bot faces, still textures), real tokens, components, motion rules and a review checklist on top of the general design-skill workflow.
---

# S3botcode design

This is how S3botcode looks, moves and speaks, written so no session has to guess. It sits on top of two general skills:

- **[design-skill](../design-skill/SKILL.md)** — the owner's own Design Skill (designskill.site, `sumitttt4/Glyph-Skill`). Use its workflow (understand → choose → compose → express → build → interact → verify) and load its references as needed. Where it offers a choice of direction, S3botcode's direction is already chosen: the one below.
- **Emil Kowalski's design-engineering principles** — the motion and component-feel rules, summarised for this product in [motion](references/motion.md).

Components come from the owner's **Glaze UI** (glazeui.xyz, `sumitttt4/glazeui`) where a surface can use it; see [components](references/components.md).

The product's existing direction is decided. Preserve it; do not offer redesigns unless asked.

## The owner's taste, in their words and decisions

- **Monochrome.** Pure white light mode, pure black dark mode. "There is too much color now, narrow down." No accent colour; state is shown with weight, words and the occasional semantic colour (success green, danger red) only where meaning needs it.
- **One typeface: Manrope**, everywhere. Headings medium–bold with tight tracking, never shouty. "Fonts look too big": keep sizes modest; contrast comes from weight and grey, not from size.
- **Our own words.** Write fresh copy in plain language. Never borrow another product's lines, layout or art, even from references the owner likes. References inform principles only.
- **Calm, Polar-like layouts.** Generous space, thin hairlines, quiet cards, real product screenshots over illustrations.
- **Things should respond.** "If we tap it should work and show there": interactive demos over static pictures; every button does something visible.
- **Bot identity is pixel art drawn from a seed** (`@t3tools/shared/pixelBot`): 9×9, mirrored, white on black or black on white. Never a mascot, never borrowed pixel art.
- **Texture holds still.** Paper, Dither, Dots and Grain are shaders run at speed 0: one frame, no GPU cost. Never a continuously repainting background (AGENTS.md: no continuous animations).
- **Honest UI.** Show real product states, real warnings (provider terms, routine blocks) and fictional demo data. Never fake a capability in marketing.

## Workflow for S3botcode work

1. **Read the real thing first.** The app UI (`apps/web/src/components`, `apps/web/src/r3`), the site (`apps/site/app`), and [tokens](references/tokens.md). Match what ships.
2. **Pick the surface recipe** in [recipes](references/recipes.md): app screen, landing section, screenshot, launch video, artifact/deck.
3. **Write the copy** (short, plain, our own) before layout.
4. **Build with the tokens and components.** In the app, use `apps/web/src/components/ui` primitives (they own their look; `shadcn/no-restyle` enforces it). Outside the app, use Glaze or the site's classes.
5. **Add motion only where it explains or confirms** ([motion](references/motion.md)).
6. **Verify a real render** at desktop and phone width, light and dark, then run the [review checklist](references/review.md). Report what you checked.

## References

| Need                                                                      | File                                   |
| ------------------------------------------------------------------------- | -------------------------------------- |
| Colours, type scale, radius, spacing, shadows, easing values              | [tokens](references/tokens.md)         |
| Which component to use where; Glaze map; bot faces; cards, chips, buttons | [components](references/components.md) |
| When and how to animate; easing, durations, press feedback                | [motion](references/motion.md)         |
| App screens, landing sections, screenshots, launch videos, artifacts      | [recipes](references/recipes.md)       |
| Pre-handoff checklist                                                     | [review](references/review.md)         |
