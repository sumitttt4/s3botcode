# ProductName

> Working name. The product is not named yet; the name lives in `packages/shared/src/branding.ts`.

A Windows desktop app where coding agents and bots live together: the T3 Code coding workspace (threads, projects, diffs, terminal, subagents) with a bots layer built in (named bots with their own instructions, memory, projects, playbooks and routines).

An unofficial fork based on the T3 Code source code. Not affiliated with, endorsed by, or maintained by T3 Tools, Inc. The bots layer comes from R3 Code by rohit3a. See [NOTICE.md](NOTICE.md).

## Status

Early work in progress. Windows x64 is the first target. The installer is **unsigned**, so Windows SmartScreen will warn when you run it ("Windows protected your PC" → More info → Run anyway). There is no auto-update: download new builds from this repository's releases.

## Build on Windows

Requirements: Windows 10/11 x64, Node.js 26.13.1, pnpm 12.14.0, Git.

```powershell
pnpm install
pnpm typecheck
node scripts/product/windows-build-and-smoke.ts --version 0.1.0 --output-dir release-win
```

The last command builds the NSIS installer into `release-win/` and then installs it silently, launches it with a throwaway profile, checks its install folder, uninstall entry, port, data folder and terminal (ConPTY), quits and uninstalls it. The same steps run in CI on a Windows runner (`.github/workflows/product-windows.yml`).

## Runs beside T3 Code and R3 Code

|                               | This app                              | T3 Code     | R3 Code      |
| ----------------------------- | ------------------------------------- | ----------- | ------------ |
| Data folder                   | `~/.productname`                      | `~/.t3`     | `~/.r3-code` |
| Backend port (scan starts at) | 3775                                  | 3773        | 3774         |
| Install folder (Windows)      | `%LOCALAPPDATA%\Programs\productname` | `…\t3code`  | `…\r3code`   |
| URL scheme                    | `productname://`                      | `t3code://` | `r3code://`  |

## Providers

The app drives agent CLIs that are installed and signed in on your computer, the way T3 Code does. It never reads, stores or forwards a provider's login token. Provider setup guides: [docs/user/install.md](docs/user/install.md).

## License

Source code: MIT ([LICENSE](LICENSE)), with upstream copyright notices kept. Names and branding of T3 Code belong to T3 Tools, Inc. ([TRADEMARK.md](TRADEMARK.md)).
