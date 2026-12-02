<p align="center">
  <img src="assets/product/icon-192x192.png" width="72" height="72" alt="" />
</p>

<h1 align="center">S3botcode</h1>

<p align="center">
  A desktop app where coding agents and bots work side by side.<br />
  Windows 10 and 11, x64.
</p>

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="apps/site/public/images/screenshot-dark.webp" />
    <img src="apps/site/public/images/screenshot-light.webp" alt="S3botcode: a bot's chat, with the list of bots and coding threads on the left" />
  </picture>
</p>

S3botcode pairs a full coding workspace (threads, projects, diffs, terminal, subagents) with
**bots**: named helpers that each have their own instructions, memory, projects, playbooks and
routines. Bots start coding threads, hand work to each other, and ask before they act.

It drives the AI coding tools you already have installed and signed in to, such as Claude Code,
Codex, Antigravity and OpenCode. It never handles their login tokens.

> An unofficial fork based on the T3 Code source code. Not affiliated with, endorsed by, or
> maintained by T3 Tools, Inc. The bots layer comes from R3 Code by rohit3a. See
> [NOTICE.md](NOTICE.md).

## Features

- **Bots.** Create one yourself, or describe it and let **Hatch**, the built-in bot designer, draft
  it for your approval. Each bot gets a role, a memory switch and notes, its projects, a model and a
  pixel face.
- **Routines.** Run a bot on an interval, at a set time, once, or from a webhook.
- **Playbooks.** Write the steps, or show a bot once in its browser and replay it later with you
  watching. Typed values are never saved; you give them each time.
- **Handoffs.** Mention another bot with `@`, or let a bot hand work on. The work opens as a thread
  nested under the first.
- **Asks first.** New threads ask before acting, and each request shows as a card with **Allow** and
  **Deny**.
- **Quiet look.** Dark by default (pure black), with a pure white light mode and optional still
  backgrounds (Paper, Dither, Dots, Grain) under Settings → Appearance.

## Install

1. [**Download the installer**](https://github.com/sumitttt4/s3botcode/releases/latest/download/S3botcode-Setup-x64.exe)
   (always the newest release; every version is on [Releases](https://github.com/sumitttt4/s3botcode/releases)).
2. Run `S3botcode-Setup-x64.exe`. It is not code-signed yet, so Windows SmartScreen warns:
   choose **More info → Run anyway**.
3. It installs for your user only and does not touch T3 Code or R3 Code if you have them:

   |             | S3botcode                           |
   | ----------- | ----------------------------------- |
   | Program     | `%LOCALAPPDATA%\Programs\s3botcode` |
   | Your data   | `%USERPROFILE%\.s3botcode`          |
   | Local port  | 3775 and up                         |
   | Link scheme | `s3botcode://`                      |

Closing the window keeps S3botcode running in the tray so bots and routines carry on; quit from
the tray icon. There is no auto-update yet. To uninstall, use Windows Settings → Apps; your data folder is kept.

## Connect an AI provider

Install and sign in to at least one coding tool, then open **Settings → Providers**. Each provider
shows as a tile with its live state (Connected, Ready, Not signed in, Off, Not working).

| Provider    | Setup guide                                                    |
| ----------- | -------------------------------------------------------------- |
| Claude Code | [providers-claude.md](docs/user/providers-claude.md)           |
| Codex       | [providers-codex.md](docs/user/providers-codex.md)             |
| Antigravity | [providers-antigravity.md](docs/user/providers-antigravity.md) |
| OpenCode    | [providers-opencode.md](docs/user/providers-opencode.md)       |

**Provider terms.** Each provider's own terms decide how it may be used from another app, and the
model picker says what they allow. In short: Claude Code on a Free, Pro, Max or Ultra plan and
Antigravity with a Google account are not allowed in other apps by their providers (the app warns
and lets you choose). Routines, schedules and webhooks only run on providers whose terms confirm
unattended use. An API key avoids most of this. Details and quotes:
[PROVIDER_TERMS.md](docs/product/PROVIDER_TERMS.md).

Usage and subscription limits show what each provider reports: **Usage** in the sidebar, or
`/usage-limits` in a thread.

## Privacy

S3botcode sends no usage data or crash reports to anyone. Your chats, bots and settings stay in
your data folder. What you send in a thread goes to the AI provider that thread uses, under that
provider's terms.

## Website and web app

Two Cloudflare Workers, both static, deployed from this repository:

| Worker          | Address                                  | Serves                                                               |
| --------------- | ---------------------------------------- | -------------------------------------------------------------------- |
| `s3botcode`     | https://s3botcode.sumit4.workers.dev     | The landing page, a Next.js static export ([`apps/site`](apps/site)) |
| `s3botcode-app` | https://s3botcode-app.sumit4.workers.dev | The web interface, which pairs with S3botcode on your computer       |

In the `s3botcode` Worker's build settings, use **Build command** `pnpm run build` and **Deploy
command** `pnpm run deploy:cloudflare`. It deploys the landing page, then the web interface to the
`s3botcode-app` Worker. Cloudflare's build points every deploy at the connected Worker, so the
script clears that override for the second deploy, and it cannot create Workers, so `s3botcode-app`
must exist (create it once in the dashboard). `pnpm run deploy:cloudflare:app` deploys only the web
interface.
The app itself always runs
on your computer, because it drives the coding tools installed there. If the web interface moves to
another address, change `PRODUCT_HOSTED_APP_URL` in
[`packages/shared/src/branding.ts`](packages/shared/src/branding.ts) to match.

## Build from source

Needs Node.js 26.13.1, pnpm 12.14.0 and Git.

```powershell
pnpm install
pnpm typecheck
node scripts/product/windows-build-and-smoke.ts --version 0.1.0 --output-dir release-win
```

The last command builds the Windows installer into `release-win/`, installs it silently, launches
it, checks it and uninstalls it. The same run happens on every push in GitHub Actions.

## Status

Early. Tested end to end on Windows (install, launch, uninstall) and, in a browser, with a built-in
recorded test provider. Not yet tested with a real AI provider. See
[KNOWN_LIMITS.md](docs/product/KNOWN_LIMITS.md) before relying on it.

## Licence

Source code: [MIT](LICENSE), with every upstream copyright notice kept. Built on T3 Code (Copyright
T3 Tools Inc.) and R3 Code's bots layer (rohit3a). T3 Code's names and branding belong to T3 Tools,
Inc. ([TRADEMARK.md](TRADEMARK.md)) and are not used as this app's name. Third-party notices,
including Manrope (SIL OFL 1.1) and Paper Shaders (Apache 2.0), are in [NOTICE.md](NOTICE.md).
