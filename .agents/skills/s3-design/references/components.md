# Components

## Where each kind of surface gets its components

| Surface                                              | Use                                                                                                 | Notes                                                                                                                                                                   |
| ---------------------------------------------------- | --------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| The app (`apps/web`, desktop, mobile web)            | Existing primitives in `apps/web/src/components/ui`                                                 | They own their look; don't restyle them per screen (`shadcn/no-restyle`). New primitives follow [10_web-ui.md](../../../../docs/internals/10_web-ui.md).                |
| The landing site (`apps/site`)                       | The site's own classes in `globals.css` + `app/Demos.tsx`, `Motion.tsx`, `Texture.tsx`, `Logos.tsx` | Static export; keep it light.                                                                                                                                           |
| New standalone React surfaces, artifacts, prototypes | **Glaze UI**                                                                                        | `npx shadcn@latest add sumitttt4/glazeui/<name>#main`; theme once with `.../glaze#main`; Manrope via `@fontsource-variable/manrope`. Finish: Normal (solid) by default. |

Do not install Glaze into the app wholesale without the owner asking: the app's primitives are upstream T3 code and wire into its i18n, permissions and tests. Glaze is the reference for how a component should _feel_, and the source when a new surface needs one.

## Glaze components that map to S3botcode ideas

Full list: https://glazeui.xyz/llms.txt. The ones S3botcode leans on:

| S3botcode need                                                             | Glaze component                                            |
| -------------------------------------------------------------------------- | ---------------------------------------------------------- |
| A bot asking the user to decide (approvals, Hatch's "approve this design") | `ask-card`                                                 |
| Message box                                                                | `composer`                                                 |
| Conversation                                                               | `bubble`, `chat-window`                                    |
| Tool calls folded into one line                                            | tool-run (the "run of tool calls collapsed into one line") |
| Background task finished (routine ran, handoff done)                       | task notice ("a status dot and a line saying what it was") |
| Model picker grouped by provider                                           | model switcher                                             |
| Context usage                                                              | `context-ring`                                             |
| Diffs                                                                      | `diff-view`                                                |
| Copyable commands (install, CLI)                                           | `copy-snippet`                                             |
| Command menu                                                               | `command`                                                  |
| Toasts                                                                     | Sonner-style toasts                                        |

Materials (Normal, Glass, Frost, Aurora) are a Glaze feature. S3botcode uses **Normal**; glass only on marketing surfaces over a still texture, never in the app.

## House components

**Bot face** — `pixelBot(seed)` from `@t3tools/shared/pixelBot`. Render with `shape-rendering="crispEdges"`, one colour (`currentColor`). In a tile: dark card `#0b0b0b`, 1.5px `#2a2a2a` border, radius ~22%, face at ~62% of the tile. Never add colour, outlines or expressions by hand.

**Brand mark** — the 9×9 robot with an antenna (sidebar, splash, icon). Same pixel rules.

**Card** — hairline border, radius 12–18px, no shadow in-app; on marketing textures, a deep soft shadow to lift it. A card holds one idea.

**Chip** — small rounded rectangle with a face or icon and a short label (e.g. "Scout → Relay"). Use to name who did something.

**Buttons** — primary is ink-filled (black in light, near-white in dark), secondary is outlined/ghost. One primary per view. Labels are verbs: "Download for Windows", "Ask Hatch", "Run now".

**Notices** — honest and specific: say what happened and what the user can do ("Schedules won't run on Claude… Choose a provider that allows it"). Amber only for real risk.

**Empty states** — one line saying what will appear and how to start ("Send a message to start the conversation."). No illustrations.

## States every component needs

Default, hover (pointer devices only), pressed, focus-visible, disabled, loading, empty, error, success. Don't simulate success that didn't persist.
