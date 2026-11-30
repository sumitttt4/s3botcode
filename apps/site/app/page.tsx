import {
  PRODUCT_HOMEPAGE,
  PRODUCT_HOSTED_APP_URL,
  PRODUCT_RELEASES_URL,
} from "@t3tools/shared/branding";

import { BotFace, type IconName, PixelIcon } from "./Pixels";
import { Texture, type TextureKind } from "./Texture";

const CREW = [
  ["Hatch", "makes bots"],
  ["Atlas", "researches"],
  ["Echo", "reviews code"],
  ["Pip", "writes tests"],
  ["Nova", "ships releases"],
  ["Rook", "watches CI"],
] as const;

const FEATURES: ReadonlyArray<readonly [IconName, string, string]> = [
  [
    "spark",
    "Describe a bot",
    "Tell Hatch what you need. It drafts the bot and waits for your approval before anything is saved.",
  ],
  ["clock", "Routines", "Run a bot on an interval, at a set time, once, or from a webhook."],
  [
    "play",
    "Playbooks",
    "Write the steps, or show a bot once in its browser and replay it with you watching. Typed values are never saved.",
  ],
  [
    "hand",
    "Handoffs",
    "Mention another bot with @. The work opens as a thread nested under the first, so you can follow it.",
  ],
  [
    "check",
    "Asks first",
    "New threads ask before they act. Every request is a card with Allow and Deny.",
  ],
  [
    "lock",
    "Private by default",
    "No usage data, no crash reports. Your bots and settings live in a folder on your computer.",
  ],
];

const PROVIDERS = [
  ["Claude Code", "Anthropic"],
  ["Codex", "OpenAI"],
  ["Antigravity", "Google"],
  ["OpenCode", "Open source"],
] as const;

const LOOKS: ReadonlyArray<readonly [TextureKind, string]> = [
  ["paper", "Paper"],
  ["dither", "Dither"],
  ["dots", "Dots"],
  ["grain", "Grain"],
];

function Download({ ghost = false }: { ghost?: boolean }) {
  return (
    <a className={ghost ? "btn ghost" : "btn primary"} href={PRODUCT_RELEASES_URL}>
      <PixelIcon name="download" className="btn-icon" />
      Download for Windows
    </a>
  );
}

export default function Home() {
  return (
    <>
      <nav className="nav gutter">
        <div className="wrap nav-row">
          <a className="brand" href="#top">
            <PixelIcon name="mark" className="brand-mark" />
            S3botcode <span className="tag">Beta</span>
          </a>
          <div className="links">
            <a className="optional" href="#features">
              Features
            </a>
            <a className="optional" href="#providers">
              Providers
            </a>
            <a href={PRODUCT_HOMEPAGE}>GitHub</a>
          </div>
        </div>
      </nav>

      <header className="hero band" id="top">
        <Texture kind="dither" className="hero-texture" />
        <div className="wrap hero-grid">
          <div>
            <h1>Bots and coding agents, side by side.</h1>
            <p className="lede">
              S3botcode is a desktop app where named bots and your coding agents share one quiet
              workspace. Bring the AI tools you already use. Your chats and bots stay on your
              computer.
            </p>
            <div className="cta">
              <Download />
              <a className="btn ghost" href={PRODUCT_HOSTED_APP_URL}>
                Open the web app
              </a>
            </div>
            <p className="fine">
              Windows 10 and 11, x64. Free and open source. The web app pairs with S3botcode running
              on your computer.
            </p>
          </div>
          <div className="crew" aria-label="A few bots">
            {CREW.map(([name, role]) => (
              <div className="bot" key={name}>
                <BotFace name={name} className="bot-face" />
                <b>{name}</b>
                <span>{role}</span>
              </div>
            ))}
          </div>
        </div>
      </header>

      <section className="band shot-band">
        <div className="wrap">
          <picture>
            <source media="(prefers-color-scheme: dark)" srcSet="/images/screenshot-dark.webp" />
            <img
              className="shot"
              src="/images/screenshot-light.webp"
              width={1600}
              height={1000}
              alt="S3botcode: a bot's page, with the list of bots and coding threads on the left"
            />
          </picture>
        </div>
      </section>

      <section className="band" id="features">
        <div className="wrap">
          <h2>A crew that works the way you do.</h2>
          <p className="intro">
            A full coding workspace (threads, projects, diffs, terminal) with bots on top. Each bot
            has its own instructions, memory, projects and model, and a face drawn from its name.
          </p>
          <div className="features">
            {FEATURES.map(([icon, title, body]) => (
              <div className="feature" key={title}>
                <PixelIcon name={icon} className="feature-icon" />
                <h3>{title}</h3>
                <p>{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="band rule" id="providers">
        <div className="wrap split">
          <div>
            <h2>Use the AI tools you already have.</h2>
            <p className="intro flush">
              S3botcode runs the coding tools installed and signed in on your computer. It never
              reads or stores their login tokens. Each provider&apos;s own terms decide how it may
              be used from another app, and the model picker tells you what they allow.
            </p>
          </div>
          <div className="providers">
            {PROVIDERS.map(([name, maker]) => (
              <div className="provider" key={name}>
                <b>{name}</b>
                <span>{maker}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="band rule">
        <div className="wrap">
          <h2>Quiet on purpose.</h2>
          <p className="intro">
            Pure black at night, pure white by day. Pick a still texture behind your chats. It draws
            once and stops, so it never keeps your graphics card busy.
          </p>
          <div className="looks">
            {LOOKS.map(([kind, label]) => (
              <div className="look" key={kind}>
                <Texture kind={kind} className="look-texture" />
                <b>{label}</b>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="band rule final">
        <Texture kind="paper" className="final-texture" />
        <div className="wrap final-inner">
          <h2>Give your agents a crew.</h2>
          <p className="intro">
            Free, open source and in beta. The installer is not code-signed yet, so Windows asks you
            to confirm: choose More info, then Run anyway.
          </p>
          <div className="cta centred">
            <Download />
            <a className="btn ghost" href={PRODUCT_HOMEPAGE}>
              View the source
            </a>
          </div>
        </div>
      </section>

      <footer className="band rule footer">
        <div className="wrap footer-row">
          <p>
            S3botcode is an unofficial fork based on the T3 Code source code, with the bots layer
            from R3 Code. Not affiliated with, endorsed by, or maintained by T3 Tools, Inc.
          </p>
          <p>
            <a href={`${PRODUCT_HOMEPAGE}/blob/main/LICENSE`}>MIT licence</a>
            {" · "}
            <a href={`${PRODUCT_HOMEPAGE}/blob/main/NOTICE.md`}>Notices</a>
          </p>
        </div>
      </footer>
    </>
  );
}
