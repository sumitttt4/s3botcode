# Phase 0 — Inspection report

Date: 2026-11-29. Work done in a Linux x64 cloud container (Node 26.13.1, pnpm 12.14.0); Windows
checks run on GitHub's `windows-latest` runner through `.github/workflows/product-windows.yml`.

## Sources read

| Source                      | Ref                                           | Notes                                                                                                   |
| --------------------------- | --------------------------------------------- | ------------------------------------------------------------------------------------------------------- |
| R3 Code `rohit3a/t3code`    | `feat/bots-v1` @ `b25613c2e954` (29 Nov 2026) | Branch head has since moved one commit (`2c1f0c62`, README only). Full history fetched: 14,567 commits. |
| T3 Code `pingdotgg/t3code`  | `main` @ `344833bc` (29 Nov 2026)             | Upstream.                                                                                               |
| DuskBot `DuskBotAI/duskbot` | `main`                                        | Read only, as a design reference. Nothing copied.                                                       |

## Licence evidence (R3 bots code)

- `LICENSE`: MIT, "Copyright (c) 2026 T3 Tools Inc." No separate licence line for the bots code.
- `.github/CONTRIBUTING.md` (R3's own): "The source is MIT-licensed … By contributing, you agree your contribution is released under the same license."
- All 49 commits that `git log` shows on the R3 side carry one author, `rohit3a`.
- A repo-wide search for restrictive terms (noncommercial, proprietary, all rights reserved, PolyForm) outside vendored third-party code found nothing applying to the bots code.
- **Verdict: consistent.** No stop condition. (A LICENSE file is evidence, not proof of every contributor's rights.)

## Typecheck and bots tests (Linux)

| Command                                                                               | Result                                 |
| ------------------------------------------------------------------------------------- | -------------------------------------- |
| `pnpm install --frozen-lockfile`                                                      | OK                                     |
| `pnpm typecheck` (R3)                                                                 | 44/44 packages pass (suggestions only) |
| `apps/server: vp test run src/bots src/ws/botsRpcHandlers.test.ts src/scheduledTasks` | 20 files, 198/198 pass                 |
| `packages/client-runtime: vp test run src/state/bots.test.ts`                         | 3/3 pass                               |
| `apps/web: vp test run src/components/bots` (non-browser)                             | 9 files, 64/64 pass                    |

R3's own Windows test workflow says "nothing in the suite passes on Windows yet"; R3 has, however, a
Windows x64 installer smoke test (`scripts/r3-release/windows.ts`) that installs silently, launches,
checks port and data folder, opens a ConPTY through node-pty, quits and uninstalls.

## Diff: R3 against its T3 base

Base = upstream nightly `f513ffe6` (27 Nov 2026), the last upstream merge in R3.

- 303 files changed (excluding vendored `.repos/`), +42,626 / −405 lines.
- 151 files are bots-only and purely additive (+38,742 lines).
- 152 files are outside bots folders: desktop identity/state (36), server wiring (31), web mounts (30), contracts (15), shared (6), build scripts and R3 icons.
- Conclusion: a clean seam that keeps upstream merges tractable.

## Dev-mode run with the internal Replay provider (Linux)

`node scripts/dev-runner.ts dev --home-dir <tmp>`, web on :5733, server on :13773, providers: the
free `Replay (dev)` recordings only. No real provider was used.

| Step                                       | Result                                                                                                                                                                                                                                                                           |
| ------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Pair and open the app                      | Works. Title "ProductName (Dev)"; sidebar shows the coin and name; no T3/R3 text on screen.                                                                                                                                                                                      |
| Missing provider (Codex CLI not installed) | Shown plainly as "Unavailable" with the reason.                                                                                                                                                                                                                                  |
| Create a bot (New bot dialog)              | Works. Atlas `@atlas` appears in the sidebar with a monogram coin.                                                                                                                                                                                                               |
| Bot turn on Replay "Showcase"              | Works; reply streams, cost-free.                                                                                                                                                                                                                                                 |
| `@echo` mention from Atlas's thread        | Mention chip resolves; Echo gets an inbox item (badge "1"). A user mention does **not** start a nested thread; nested threads come from the handoff service (a bot's handoff tool or the Handoff dialog).                                                                        |
| Schedules tab                              | Present (interval, set time, once, webhook). Built on T3's `ScheduledTaskService`, not a second scheduler. Not fired yet: the bot's default model is the workspace default (Claude), which would launch a real provider; firing is tested in Phase 2 with bots pinned to Replay. |

Found while running (carried into Phase 2/3):

1. **Bot composer defaults to "Full access".** The brief requires ask-before-acting by default.
2. **Connected apps shows "GitHub: Connected"** while the server log says GitHub is not authenticated. To trace: what "Connected" is derived from.
3. Server console and CLI help text still say "T3 Code" (not UI; the build-time rename covers web and desktop UI only).
4. Manage tabs are Threads, Memory, Browser, Playbooks, Schedules, Apps; the brief's design asks for Activity, Routines, Memory, Access (+ Browser).

## R3 trailer features vs source

The trailer (x.com) could not be played from this environment; the comparison uses the frames the brief describes.

| Trailer frame                                                     | In source                                                                                                                                                                                    |
| ----------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Bot list with coin avatars and role lines                         | Coins yes; role lines in the sidebar: not in the collapsed list seen here.                                                                                                                   |
| "Harbor, Needs approval" in amber                                 | `BotStatusDot.tsx` has a "Needs approval" state.                                                                                                                                             |
| "New bot: Describe it and Hatch will design it" + "Ask Hatch"     | **Absent as shown.** Hatch exists as a built-in bot template (`BotHatch.ts`, `BotEditorDialog.tsx`) that can create bots; there is no "Describe it … Ask Hatch" entry in the New bot dialog. |
| Playbook editor: Title, Description, numbered Steps               | `BotPlaybooksTab.tsx` (to verify in Phase 2).                                                                                                                                                |
| Bot panel tabs Activity, Routines, Memory, Access                 | Different names (see above).                                                                                                                                                                 |
| Connected apps: Gmail, Slack, "Read-only" badges, per-bot toggles | `BotEcosystemTab.tsx`, Apps tab; exists.                                                                                                                                                     |
| Browser tab: "Ready to record", "Start recording"                 | `BotBrowserTab.tsx`; exists.                                                                                                                                                                 |

## Browser-recorded playbooks: traced path

- Capture: `apps/server/src/r3/BrowserWorkflowRecorder.ts` (641 lines) injects a script into the server-side browser (`playwright-core` with a downloaded `chrome-headless-shell`, which has a `win64` build) and records click, input, submit and navigate steps.
- UI: `BotBrowserTab.tsx`: start/stop, review with editable title, steps typed Click/Type/Submit/Go to, saved as a markdown playbook.
- Replay: the saved markdown tells the agent to run each step with `preview_act` / `preview_navigate`. Agent-driven, not a deterministic replayer.
- Secrets: **guess-based.** Values are redacted only when the field looks sensitive (password type, `autocomplete` one-time-code/cc-number/cc-csc, or names matching password|otp|secret|token|api key|cvv…). Every other typed value (cardholder name, billing address, email) is stored verbatim.
- **Classification: adapt.** The brief requires every typed value to become a run-time placeholder unless the user marks the field safe, plus tests that record a login form and a payment form and prove no value reaches the playbook, logs or memory.

## Base decision

**Use R3 `feat/bots-v1` @ `b25613c2` as the base.** It typechecks, its bots tests pass, the licence
evidence is consistent, its bots code is an additive seam, and it already carries Windows install
identity work and a Windows smoke test. Windows itself could not be run in this Linux container, so
Windows verification moved to a Windows CI runner (Phase 1).

One R3 change is reversed: its last commit re-enabled **T3 Connect** with T3 Tools' Clerk and relay
identifiers. This app does not use T3's hosted services or the T3 Connect name.
