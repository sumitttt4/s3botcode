# Known limits

What this build does not do, does not do yet, or was not tested. Updated 2026-11-30 for the build on
branch `ccr-3df6d420-sff8be`.

## Tested and how

| Area                                                                   | How it was checked                                                                                                                                                                                                   |
| ---------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Windows installer                                                      | GitHub Actions Windows runner, every push: build the NSIS installer, install silently, launch, check install folder, uninstall entry, port 3775, data folder, terminal (ConPTY), no T3 traces, uninstall. 22 checks. |
| App and bots                                                           | Linux dev build in a browser, with the built-in **Replay (dev)** provider, which plays recorded agent turns and calls no outside service.                                                                            |
| Routine fires on schedule, restart keeps data, approval stops and asks | Seen in the running app with Replay.                                                                                                                                                                                 |
| Recorded browser playbook: record, save, replay                        | Seen in the running app on a local test page; the typed values were not found in the server log or the saved playbook afterwards.                                                                                    |
| Nested thread when a bot hands off                                     | Automated test only. Replay cannot make a bot call the handoff tool.                                                                                                                                                 |
| Terms gate (routines blocked on unconfirmed providers)                 | Automated tests for Claude subscription, Claude API key, a missing provider and Replay.                                                                                                                              |

## Not tested

- **No real AI provider.** Codex, Claude Code, Antigravity and OpenCode were not used for a real
  thread or a bot run: none was configured for this app by its owner. Every feature that depends on a
  model was tested with Replay only. This includes Hatch actually designing a bot.
- **The installed app's window on Windows.** CI checks the installed app headless (it starts, its
  server answers, it quits). Nobody clicked through the UI of the installed build in CI.
- **Mac, Linux and mobile builds.** Not built. Windows x64 only.
- **Accessibility.** No contrast audit or keyboard-focus audit was run on the new look.

## Provider terms (summary; details in [PROVIDER_TERMS.md](PROVIDER_TERMS.md))

- **Claude Code on a Free, Pro, Max or Ultra plan** and **Antigravity with a Google account**: the
  providers' terms do not allow these sign-ins in other apps. The app shows the terms and lets you
  continue at your own risk in threads you start yourself.
- **Routines, schedules and webhooks** run only on a provider whose terms confirm unattended use.
  Today none of the real providers' terms confirm it, so **bot routines run only on Replay**. A
  blocked run is recorded as "Not run" and nothing else is used in its place.
- **OpenCode free models**: some keep your data or use it to improve the model; the model picker says
  so.

## Product limits

- **Unsigned installer.** Windows SmartScreen warns on first run.
- **No auto-update.** New builds are installed by hand.
- **Closing the window keeps S3botcode running** in the Windows notification area (tray), so bots
  and routines carry on; choose Quit from the tray icon to stop it. The PC is kept awake only while
  a bot or agent is working, so a routine due while the PC sleeps runs once it wakes.
- **Usage limits.** When a thread hits a provider's usage limit, S3botcode notifies you when the
  limit resets so you can continue. It continues on its own only if you turn on auto-resume for that
  thread, or in Settings → Usage limits.
- **Recorded playbooks replay step by step with you watching.** They are not a reliable unattended
  replayer: a page that changes its layout can break a step, and sign-in, two-factor and payment
  steps are left for you to do by hand. Typed values are never stored; you give them at each replay.
- **Connected apps** (Gmail, Slack and others) come from R3 and are off by default. Not tested.
- **Usage and limits** show only what each provider reports (Usage page and `/usage-limits`); pure
  API-key accounts generally report no subscription limits.

## Leftovers from T3 Code

- The command-line tool is still named `t3`, and its data and settings keys still use `t3code`
  names. Server, CLI and log text say S3botcode.
- SSH remote and the CLI download `t3` from this app's own releases page, which has no command-line
  releases yet, so setting up a remote machine over SSH fails until one is published. It never
  downloads T3 Code's in its place.
- The user guides in `docs/user/` are T3 Code's own, adapted only where this app differs; they still
  name T3 Code, T3 Connect and the T3 mobile app.
- In the development build, the sidebar banner and send button are blue (T3's development marker);
  the installed app does not show them.
