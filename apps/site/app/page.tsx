import {
  PRODUCT_HOMEPAGE,
  PRODUCT_HOSTED_APP_URL,
  PRODUCT_DOWNLOAD_URL,
} from "@t3tools/shared/branding";
import type { ReactNode } from "react";

import { AntigravityLogo, ClaudeLogo, OpenAILogo, OpenCodeLogo } from "./Logos";
import { MotionRoot, Reveal, Sequence, Step, Switch } from "./Motion";
import { BotFace, PixelIcon } from "./Pixels";
import { Texture, type TextureKind } from "./Texture";

function Bot({ name, size = "md" }: { name: string; size?: "sm" | "md" }) {
  return (
    <span className={`bot-chip ${size}`}>
      <BotFace name={name} className="bot-chip-face" />
    </span>
  );
}

const PROVIDERS = [
  { name: "Claude Code", logo: <ClaudeLogo className="logo" /> },
  { name: "Codex", logo: <OpenAILogo className="logo" /> },
  { name: "Antigravity", logo: <AntigravityLogo className="logo" /> },
  { name: "OpenCode", logo: <OpenCodeLogo className="logo" /> },
];

const CREW = [
  ["Hatch", "Makes new bots from a description"],
  ["Atlas", "Reads the docs and sums them up"],
  ["Echo", "Reviews every new pull request"],
  ["Pip", "Writes and fixes tests"],
  ["Nova", "Drafts release notes"],
  ["Rook", "Watches CI on main"],
] as const;

function Window({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="window">
      <div className="window-bar">
        <span className="window-brand">
          <PixelIcon name="mark" className="window-mark" /> S3botcode
        </span>
        <span>{label}</span>
      </div>
      {children}
    </div>
  );
}

function Chapter({
  number,
  name,
  title,
  sub,
  body,
  texture,
  label,
  children,
}: {
  number: string;
  name: string;
  title: string;
  sub: string;
  body: string;
  texture: TextureKind;
  label: string;
  children: ReactNode;
}) {
  return (
    <section className="chapter gutter">
      <div className="wrap">
        <Reveal className="chapter-head">
          <p className="chapter-name">
            <span>{number}</span> {name}
          </p>
          <div>
            <h3>
              {title}
              <span className="sub">{sub}</span>
            </h3>
            <p className="chapter-body">{body}</p>
          </div>
        </Reveal>
        <Reveal className="panel" delay={0.1}>
          <Texture kind={texture} className="panel-texture" />
          <Window label={label}>{children}</Window>
        </Reveal>
      </div>
    </section>
  );
}

const STEPS = [
  [
    "Install it",
    "Run the Windows installer. It sets up for your user only and asks for no account.",
  ],
  [
    "Sign in to your AI tool",
    "Use the coding tool you already have. S3botcode starts it the normal way and never sees your login.",
  ],
  [
    "Describe a bot",
    "Tell Hatch what you need in plain words. You approve the draft before it is saved.",
  ],
  ["Hand it real work", "Give it the task you keep putting off. New threads ask before they act."],
] as const;

const QUESTIONS = [
  [
    "Do I need T3 Code installed?",
    "No. S3botcode is a complete app of its own. Install it and sign in to at least one AI coding tool, such as Claude Code or Codex.",
  ],
  [
    "Is S3botcode free?",
    "Yes. It is free and open source under the MIT licence, and runs on your own computer. You pay only for the AI tools you choose to use, under their own plans.",
  ],
  [
    "Which AI does it use?",
    "The coding tools installed and signed in on your computer: Claude Code, Codex, Antigravity or OpenCode. Each bot can use a different one.",
  ],
  [
    "Where does my data go?",
    "Your chats, bots and settings stay in a folder on your computer. What you send in a thread goes to the AI provider that thread uses. S3botcode sends no usage data or crash reports.",
  ],
  [
    "What is the web app for?",
    "It is the same interface in a browser, for reaching S3botcode on your computer from another device. It does nothing on its own.",
  ],
  [
    "Why does Windows warn me when I install it?",
    "The installer is not code-signed yet. Choose More info, then Run anyway. There is no auto-update yet, so new versions are installed by hand.",
  ],
  [
    "Is this T3 Code?",
    "No. S3botcode is an unofficial fork based on the T3 Code source code, with the bots layer from R3 Code. It is not affiliated with T3 Tools, Inc.",
  ],
] as const;

export default function Home() {
  return (
    <MotionRoot>
      <nav className="nav gutter">
        <div className="wrap nav-row">
          <a className="brand" href="#top">
            <PixelIcon name="mark" className="brand-mark" />
            S3botcode
          </a>
          <div className="links">
            <a className="optional" href="#features">
              Features
            </a>
            <a className="optional" href="#start">
              Get started
            </a>
            <a className="optional" href="#questions">
              Questions
            </a>
          </div>
          <a className="pill-btn" href={PRODUCT_DOWNLOAD_URL}>
            Download
          </a>
        </div>
      </nav>

      <header className="hero gutter" id="top">
        <div className="wrap">
          <Reveal>
            <h1>
              S3botcode
              <span className="sub">Bots and coding agents, side by side.</span>
            </h1>
            <div className="cta">
              <a className="btn primary" href={PRODUCT_DOWNLOAD_URL}>
                <PixelIcon name="download" className="btn-icon" /> Download for Windows
              </a>
              <a className="btn ghost" href={PRODUCT_HOSTED_APP_URL}>
                Open the web app
              </a>
            </div>
          </Reveal>
          <div className="hero-grid">
            <Reveal className="hero-panel" delay={0.1}>
              <Texture kind="grain" className="panel-texture" />
              <picture>
                <source
                  media="(prefers-color-scheme: dark)"
                  srcSet="/images/screenshot-dark.webp"
                />
                <img
                  className="shot"
                  src="/images/screenshot-light.webp"
                  width={1600}
                  height={1000}
                  alt="S3botcode: a bot's page, with the list of bots and coding threads on the left"
                />
              </picture>
            </Reveal>
            <Reveal className="hero-aside" delay={0.2}>
              <p className="aside-title">
                A quiet desktop workspace.
                <span className="sub">
                  Named bots and your coding agents share it. Your chats and bots stay on your
                  computer.
                </span>
              </p>
              <p className="aside-label">Features</p>
              <ul className="aside-list">
                <li>Bots with memory</li>
                <li>Routines and webhooks</li>
                <li>Recorded playbooks</li>
                <li>Handoffs between bots</li>
                <li>Asks before it acts</li>
              </ul>
            </Reveal>
          </div>
          <Reveal className="works-with" delay={0.25}>
            <span>Works with</span>
            {PROVIDERS.map((provider) => (
              <span className="works-item" key={provider.name}>
                {provider.logo}
                {provider.name}
              </span>
            ))}
          </Reveal>
        </div>
      </header>

      <section className="band gutter rule" id="features">
        <div className="wrap">
          <Reveal className="section-head">
            <h2>
              A crew that works the way you do.
              <span className="sub">Start with one bot. Add more as the work grows.</span>
            </h2>
          </Reveal>
          <Sequence className="crew">
            {CREW.map(([name, role]) => (
              <Step className="crew-cell" key={name}>
                <BotFace name={name} className="crew-face" />
                <b>{name}</b>
                <span>{role}</span>
              </Step>
            ))}
          </Sequence>
          <p className="footnote">Every bot gets a face drawn from its name. These are examples.</p>
        </div>
      </section>

      <Chapter
        number="01"
        name="Describe"
        title="Hatch designs your bots"
        sub="describe it, then approve it"
        body="Tell Hatch, the built-in bot designer, what you need. It drafts the bot's name, role, model and instructions, and nothing is saved until you say yes."
        texture="paper"
        label="New bot"
      >
        <Sequence className="mock">
          <Step className="bubble me">I need a bot that keeps our changelog tidy</Step>
          <Step className="bubble them">
            <Bot name="Hatch" size="sm" /> Here is a draft. Approve it to save.
          </Step>
          <Step className="draft">
            <Bot name="Quill" />
            <div>
              <b>Quill</b>
              <span>Writes changelog entries from merged pull requests</span>
            </div>
            <span className="approve">Approve</span>
          </Step>
        </Sequence>
      </Chapter>

      <Chapter
        number="02"
        name="Routines"
        title="Routines run on their own"
        sub="on a schedule, or when something happens"
        body="Run a bot on an interval, at a set time, once, or when a webhook arrives. Routines run only on providers whose terms allow unattended use."
        texture="dither"
        label="Routines"
      >
        <Sequence className="mock">
          {[
            ["Rook", "Check CI on main", "Every hour"],
            ["Echo", "Review new pull requests", "Weekdays at 9:00"],
            ["Nova", "Draft release notes", "Fridays at 16:00"],
          ].map(([name, job, when]) => (
            <Step className="row" key={name}>
              <Bot name={name!} size="sm" />
              <div>
                <b>{job}</b>
                <span>{when}</span>
              </div>
              <Switch />
            </Step>
          ))}
        </Sequence>
      </Chapter>

      <Chapter
        number="03"
        name="Memory"
        title="Every bot remembers"
        sub="and you can read every note"
        body="Bots keep notes on how you like things done. Read them, edit them, or switch memory off for a bot."
        texture="grain"
        label="Atlas · Memory"
      >
        <Sequence className="mock">
          <Step className="note-head">
            <Bot name="Atlas" size="sm" /> <b>Atlas</b> <span>3 notes</span>
          </Step>
          <Step className="note">Use pnpm, never npm.</Step>
          <Step className="note">Tests live next to the file they test.</Step>
          <Step className="note">Ask before touching the database.</Step>
        </Sequence>
      </Chapter>

      <Chapter
        number="04"
        name="Handoffs"
        title="Bots hand work to each other"
        sub="and ask before they act"
        body="Mention another bot with @. Its work opens as a thread nested under yours, and anything risky waits for your Allow."
        texture="dots"
        label="Thread"
      >
        <Sequence className="mock">
          <Step className="thread">
            <Bot name="Echo" size="sm" />
            <div>
              <b>Echo</b> found a flaky test. <span className="mention">@Pip</span> can you fix it?
            </div>
          </Step>
          <Step className="thread nested">
            <Bot name="Pip" size="sm" />
            <div>
              <b>Pip</b> fixed it. 42 tests pass.
            </div>
          </Step>
          <Step className="ask">
            <span>Pip wants to push to fix/flaky-test</span>
            <span className="ask-actions">
              <span className="deny">Deny</span>
              <span className="allow">Allow</span>
            </span>
          </Step>
        </Sequence>
      </Chapter>

      <section className="band gutter rule" id="start">
        <div className="wrap">
          <Reveal className="section-head">
            <h2>
              Up and running.
              <span className="sub">Four steps, a few minutes.</span>
            </h2>
          </Reveal>
          <Sequence className="steps">
            {STEPS.map(([title, body], index) => (
              <Step className="step" key={title}>
                <span className="step-number">0{index + 1}</span>
                <h3>{title}</h3>
                <p>{body}</p>
              </Step>
            ))}
          </Sequence>
        </div>
      </section>

      <section className="band gutter rule" id="questions">
        <div className="wrap faq">
          <Reveal>
            <h2>
              Questions
              <span className="sub">
                Something else? <a href={`${PRODUCT_HOMEPAGE}/issues`}>Open an issue</a>.
              </span>
            </h2>
          </Reveal>
          <Reveal className="faq-list" delay={0.1}>
            {QUESTIONS.map(([question, answer]) => (
              <details key={question}>
                <summary>{question}</summary>
                <p>{answer}</p>
              </details>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="final">
        <Texture kind="paper" className="final-texture" />
        <Reveal className="final-inner gutter">
          <h2 className="final-title">
            Give your agents a crew.
            <span className="sub">Free, open source and in beta.</span>
          </h2>
          <div className="cta">
            <a className="btn primary" href={PRODUCT_DOWNLOAD_URL}>
              <PixelIcon name="download" className="btn-icon" /> Download for Windows
            </a>
            <a className="btn ghost" href={PRODUCT_HOMEPAGE}>
              View the source
            </a>
          </div>
        </Reveal>
      </section>

      <footer className="footer gutter">
        <div className="wrap footer-grid">
          <div>
            <a className="brand" href="#top">
              <PixelIcon name="mark" className="brand-mark" /> S3botcode
            </a>
            <p className="muted">Bots and coding agents, side by side.</p>
          </div>
          <div>
            <h4>Product</h4>
            <a href={PRODUCT_DOWNLOAD_URL}>Download</a>
            <a href={PRODUCT_HOSTED_APP_URL}>Web app</a>
            <a href={PRODUCT_HOMEPAGE}>Source code</a>
          </div>
          <div>
            <h4>Learn</h4>
            <a href={`${PRODUCT_HOMEPAGE}#readme`}>Read me</a>
            <a href={`${PRODUCT_HOMEPAGE}/blob/main/docs/product/KNOWN_LIMITS.md`}>Known limits</a>
            <a href={`${PRODUCT_HOMEPAGE}/blob/main/docs/product/PROVIDER_TERMS.md`}>
              Provider terms
            </a>
          </div>
          <div>
            <h4>Legal</h4>
            <a href={`${PRODUCT_HOMEPAGE}/blob/main/LICENSE`}>MIT licence</a>
            <a href={`${PRODUCT_HOMEPAGE}/blob/main/NOTICE.md`}>Notices</a>
          </div>
        </div>
        <p className="wrap small">
          S3botcode is an unofficial fork based on the T3 Code source code, with the bots layer from
          R3 Code. Not affiliated with, endorsed by, or maintained by T3 Tools, Inc. Bots, chats and
          numbers on this page are examples.
        </p>
      </footer>
    </MotionRoot>
  );
}
