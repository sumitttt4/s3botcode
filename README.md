# S3botcode

A Windows desktop app where coding agents and bots live together. It is the T3 Code coding
workspace (threads, projects, diffs, terminal, subagents) with a bots layer built in: named bots,
each with its own instructions, memory, projects, playbooks and routines. Bots start coding threads,
hand work to each other, and ask before acting.

An unofficial fork based on the T3 Code source code. Not affiliated with, endorsed by, or maintained
by T3 Tools, Inc. The bots layer comes from R3 Code by rohit3a. See [NOTICE.md](NOTICE.md).

## What's in it

- **Bots.** Create one yourself, or describe it and let Hatch, the built-in bot designer, draft it
  for your approval. Each bot has a role, a memory folder, assigned projects, a model and a pixel
  face.
- **Routines.** Run a bot on an interval, at a set time, once, or from a webhook (see the provider
  terms below).
- **Playbooks.** Written steps, or recorded once in the bot's browser ("Show me") and replayed step
  by step with you watching. Typed values are never saved; you give them at each replay.
- **Handoffs.** A bot can hand work to another; the work opens as a thread nested under the first.
- **Asks before acting.** New threads start in "ask before acting" mode.
- **Look.** Ink on paper in light mode, pure black in dark mode, and an optional still background
  (Paper, Dither, Dots or Grain) under Settings → Appearance → Background.

## Install on Windows

Windows 10 or 11, x64.

1. Download the installer (`.exe`) from this repository's GitHub Actions run of
   **Windows build** (artifact `S3botcode-windows-x64`), or from its releases once there are any.
2. Run it. The installer is **unsigned**, so Windows SmartScreen warns: choose **More info → Run
   anyway**.
3. It installs for your user only, into `%LOCALAPPDATA%\Programs\s3botcode`, and keeps its data in
   `%USERPROFILE%\.s3botcode`. It runs beside T3 Code and R3 Code without touching them:

|                               | This app                            | T3 Code     | R3 Code      |
| ----------------------------- | ----------------------------------- | ----------- | ------------ |
| Data folder                   | `~/.s3botcode`                      | `~/.t3`     | `~/.r3-code` |
| Backend port (scan starts at) | 3775                                | 3773        | 3774         |
| Install folder (Windows)      | `%LOCALAPPDATA%\Programs\s3botcode` | `…\t3code`  | `…\r3code`   |
| URL scheme                    | `s3botcode://`                      | `t3code://` | `r3code://`  |

There is no auto-update. Uninstall from Windows Settings → Apps; your data folder is kept.

## Set up a provider

The app drives coding-agent CLIs that are installed and signed in on your computer, the way T3 Code
does. It never reads, stores or forwards a provider's login token. Install and sign in to at least
one, then open Settings → Providers:

- Claude Code: [docs/user/providers-claude.md](docs/user/providers-claude.md)
- Codex: [docs/user/providers-codex.md](docs/user/providers-codex.md)
- Antigravity: [docs/user/providers-antigravity.md](docs/user/providers-antigravity.md)
- OpenCode, including its free models: [docs/user/providers-opencode.md](docs/user/providers-opencode.md)

**Provider terms.** Each provider's terms decide how it may be used from this app. The model picker
says what they allow. In short: Claude Code on a Free, Pro, Max or Ultra plan and Antigravity with a
Google account are not allowed in other apps by their providers (the app warns and lets you choose);
routines and webhooks run only on providers whose terms confirm unattended use, which today is none
of the real ones. An API key avoids most of this. Details and quotes:
[docs/product/PROVIDER_TERMS.md](docs/product/PROVIDER_TERMS.md).

Usage and subscription limits show what each provider reports (Usage in the sidebar, or
`/usage-limits` in a thread): [docs/user/usage.md](docs/user/usage.md).

## Privacy

This app sends no usage data or crash reports, to us, to T3 Tools or to anyone else; product
analytics are switched off in the build. Your chats, bots and settings stay in your data folder
(`~/.s3botcode`). What you send in a thread goes to the AI provider that thread uses, under that
provider's own terms. Recorded browser playbooks keep no typed values.

## Known limits

Read [docs/product/KNOWN_LIMITS.md](docs/product/KNOWN_LIMITS.md) before relying on it. The short
version: early work; Windows x64 only; tested with a built-in recorded test provider, not with a
real AI provider; unsigned; no auto-update; some T3 Code text and links remain.

## Host the web interface on Cloudflare (optional)

The web interface can be hosted on Cloudflare Pages, so people can open it in a browser and pair it
with an S3botcode server they run. The server itself stays on your computer: it runs the AI
command-line tools installed there, which Cloudflare cannot do.

`.github/workflows/cloudflare-pages.yml` builds `apps/web` and uploads it on every push to `main`.
To turn it on, add two repository secrets under Settings → Secrets and variables → Actions:
`CLOUDFLARE_API_TOKEN` (a token with **Cloudflare Pages: Edit**) and `CLOUDFLARE_ACCOUNT_ID`.
The site appears at `https://s3botcode.pages.dev`; set the variable `CLOUDFLARE_PAGES_PROJECT` to
use another project name. Without the secrets the workflow builds and skips the upload.

## Build from source

Requirements: Node.js 26.13.1, pnpm 12.14.0, Git. On Windows:

```powershell
pnpm install
pnpm typecheck
node scripts/product/windows-build-and-smoke.ts --version 0.1.0 --output-dir release-win
```

The last command builds the NSIS installer into `release-win/`, then installs it silently, launches
it with a throwaway profile, checks it, quits and uninstalls it. The same steps run in CI on a Windows
runner (`.github/workflows/product-windows.yml`).

## Licence and attribution

Source code: MIT ([LICENSE](LICENSE)), with every upstream copyright notice kept. Based on T3 Code
(Copyright T3 Tools Inc.) and R3 Code's bots layer (rohit3a). The names and branding of T3 Code
belong to T3 Tools, Inc. ([TRADEMARK.md](TRADEMARK.md)); this app does not use them as its name.
Third-party notices, including Manrope (SIL OFL 1.1) and Paper Shaders (Apache 2.0), are in
[NOTICE.md](NOTICE.md) and [third-party-licenses](third-party-licenses).
