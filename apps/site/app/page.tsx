import {
  PRODUCT_HOMEPAGE,
  PRODUCT_HOSTED_APP_URL,
  PRODUCT_RELEASES_URL,
} from "@t3tools/shared/branding";

import { AntigravityLogo, ClaudeLogo, OpenAILogo, OpenCodeLogo } from "./Logos";
import { BotFace, PixelIcon } from "./Pixels";
import { Texture } from "./Texture";

function Bot({ name, size = "md" }: { name: string; size?: "sm" | "md" | "lg" }) {
  return (
    <span className={`bot-chip ${size}`}>
      <BotFace name={name} className="bot-chip-face" />
    </span>
  );
}

const CREW = [
  ["Hatch", "makes bots"],
  ["Atlas", "researches"],
  ["Echo", "reviews code"],
  ["Pip", "writes tests"],
  ["Nova", "ships releases"],
  ["Rook", "watches CI"],
] as const;

const PROVIDERS = [
  { name: "Claude Code", logo: <ClaudeLogo className="logo" /> },
  { name: "Codex", logo: <OpenAILogo className="logo" /> },
  { name: "Antigravity", logo: <AntigravityLogo className="logo" /> },
  { name: "OpenCode", logo: <OpenCodeLogo className="logo" /> },
];

const STEPS = [
  {
    title: "Install it",
    body: "Run the Windows installer. It sets up for your user only and asks for no account.",
    extra: (
      <a className="mini-btn" href={PRODUCT_RELEASES_URL}>
        <PixelIcon name="download" className="mini-icon" /> Download
      </a>
    ),
  },
  {
    title: "Sign in to your AI tool",
    body: "Use the coding tool you already have. S3botcode starts it the normal way and never sees your login.",
    extra: (
      <div className="mini-row">
        <span className="mini-pill">
          <ClaudeLogo className="logo-sm" /> ready
        </span>
        <span className="mini-pill">
          <OpenAILogo className="logo-sm" /> ready
        </span>
      </div>
    ),
  },
  {
    title: "Describe a bot",
    body: "Tell Hatch what you need in plain words. You approve the draft before it is saved.",
    extra: (
      <div className="mini-row">
        {(["Hatch", "Atlas", "Echo", "Pip", "Nova", "Rook"] as const).map((name) => (
          <Bot
            key={name}
            name={name}

            size="sm"
          />
        ))}
      </div>
    ),
  },
  {
    title: "Hand it real work",
    body: "Give it the task you keep putting off. New threads ask before they act.",
    extra: <div className="mini-bubble">Review the open pull requests every morning</div>,
  },
];

const QUESTIONS = [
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
    "Can a bot do things without asking?",
    "New threads ask before they act, and each request shows as a card with Allow and Deny. Routines run only on providers whose terms allow unattended use.",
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
    <>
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
            <a className="pill-btn" href={PRODUCT_RELEASES_URL}>
              Download
            </a>
          </div>
        </div>
      </nav>

      <header className="hero gutter" id="top">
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
              <a className="btn primary" href={PRODUCT_RELEASES_URL}>
                <PixelIcon name="download" className="btn-icon" /> Download for Windows
              </a>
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
              <div className="crew-card" key={name}>
                <BotFace name={name} className="crew-face" />
                <b>{name}</b>
                <span>{role}</span>
              </div>
            ))}
          </div>
        </div>
      </header>

      <section className="gutter">
        <div className="wrap stage">
          <Texture kind="dots" className="stage-texture" />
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
        <div className="wrap works-with">
          <span>works with</span>
          {PROVIDERS.map((provider) => (
            <span className="works-item" key={provider.name}>
              {provider.logo}
              {provider.name}
            </span>
          ))}
        </div>
      </section>

      <section className="band gutter" id="features">
        <div className="wrap">
          <div className="section-head">
            <h2>A crew that works the way you do.</h2>
            <p>
              Start with one bot. Add more as the work grows. Each one keeps its own chat, job and
              memory.
            </p>
          </div>
          <div className="bento">
            <article className="card">
              <h3>Hatch designs your bots</h3>
              <p>Describe the helper you want. Hatch drafts it and waits for your yes.</p>
              <div className="mock">
                <div className="bubble me">I need a bot that keeps our changelog tidy</div>
                <div className="draft">
                  <Bot name="Quill" />
                  <div>
                    <b>Quill</b>
                    <span>Writes changelog entries from merged PRs</span>
                  </div>
                  <span className="approve">Approve</span>
                </div>
              </div>
            </article>
            <article className="card">
              <h3>Routines run on their own</h3>
              <p>On an interval, at a set time, once, or when a webhook arrives.</p>
              <div className="mock">
                {[
                  ["Rook", "Check CI on main", "every hour"],
                  ["Echo", "Review new PRs", "weekdays at 9:00"],
                  ["Nova", "Draft release notes", "Fridays at 16:00"],
                ].map(([name, job, when]) => (
                  <div className="row" key={name}>
                    <Bot name={name!} size="sm" />
                    <div>
                      <b>{job}</b>
                      <span>{when}</span>
                    </div>
                    <span className="toggle on" />
                  </div>
                ))}
              </div>
            </article>
            <article className="card">
              <h3>Every bot remembers</h3>
              <p>Notes on how you like things done. Read them, edit them, or switch memory off.</p>
              <div className="mock">
                <div className="note-head">
                  <Bot name="Atlas" size="sm" /> <b>Atlas</b> <span>3 notes</span>
                </div>
                <div className="note highlight">Use pnpm, never npm.</div>
                <div className="note">Tests live next to the file they test.</div>
                <div className="note">Ask before touching the database.</div>
              </div>
            </article>
            <article className="card">
              <h3>Bots hand work to each other</h3>
              <p>Mention another bot with @. Its work opens as a thread nested under yours.</p>
              <div className="mock">
                <div className="thread">
                  <Bot name="Echo" size="sm" />
                  <div>
                    <b>Echo</b> found a flaky test. <span className="mention">@Pip</span> can you
                    fix it?
                  </div>
                </div>
                <div className="thread nested">
                  <Bot name="Pip" size="sm" />
                  <div>
                    <b>Pip</b> fixed it, 42 tests pass.
                  </div>
                </div>
                <div className="ask">
                  <span>Pip wants to push to fix/flaky-test</span>
                  <span className="ask-actions">
                    <span className="deny">Deny</span>
                    <span className="allow">Allow</span>
                  </span>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="band gutter" id="start">
        <div className="wrap">
          <h2>Up and running.</h2>
          <div className="steps">
            {STEPS.map((step, index) => (
              <article className="step" key={step.title}>
                <span className="step-number">{index + 1}</span>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
                <div className="step-extra">{step.extra}</div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="band gutter" id="questions">
        <div className="wrap faq">
          <div>
            <h2>Questions</h2>
            <p className="muted">
              Something else? <a href={`${PRODUCT_HOMEPAGE}/issues`}>Open an issue on GitHub</a>.
            </p>
          </div>
          <div className="faq-list">
            {QUESTIONS.map(([question, answer]) => (
              <details key={question}>
                <summary>{question}</summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="final">
        <Texture kind="paper" className="final-texture" />
        <div className="final-inner gutter">
          <h2 className="final-title">Give your agents a crew.</h2>
          <p>Free, open source and in beta.</p>
          <div className="cta centred">
            <a className="btn primary" href={PRODUCT_RELEASES_URL}>
              <PixelIcon name="download" className="btn-icon" /> Download for Windows
            </a>
            <a className="btn ghost" href={PRODUCT_HOSTED_APP_URL}>
              Open the web app
            </a>
          </div>
        </div>
      </section>

      <footer className="footer gutter">
        <div className="wrap footer-grid">
          <div>
            <a className="brand" href="#top">
              <PixelIcon name="mark" className="brand-mark" /> S3botcode
            </a>
            <p className="muted">A crew of bots that works beside your coding agents.</p>
          </div>
          <div>
            <h4>Product</h4>
            <a href={PRODUCT_RELEASES_URL}>Download</a>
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
    </>
  );
}
