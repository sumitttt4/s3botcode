import {
  PRODUCT_HOMEPAGE,
  PRODUCT_HOSTED_APP_URL,
  PRODUCT_RELEASES_URL,
} from "@t3tools/shared/branding";
import type { ReactNode } from "react";

import { AntigravityLogo, ClaudeLogo, OpenAILogo, OpenCodeLogo } from "./Logos";
import { BotFace, PixelIcon } from "./Pixels";
import { Texture } from "./Texture";

type Tint = "mint" | "peach" | "sky" | "lilac" | "butter" | "rose";

function Bot({ name, tint, size = "md" }: { name: string; tint: Tint; size?: "sm" | "md" | "lg" }) {
  return (
    <span className={`bot-chip ${tint} ${size}`}>
      <BotFace name={name} className="bot-chip-face" />
    </span>
  );
}

function Provider({ logo, name }: { logo: ReactNode; name: string }) {
  return (
    <span className="provider-chip">
      {logo}
      {name}
    </span>
  );
}

const PROVIDERS = [
  { name: "Claude Code", logo: <ClaudeLogo className="logo" /> },
  { name: "Codex", logo: <OpenAILogo className="logo" /> },
  { name: "Antigravity", logo: <AntigravityLogo className="logo" /> },
  { name: "OpenCode", logo: <OpenCodeLogo className="logo" /> },
];

const STEPS = [
  {
    tint: "sky" as Tint,
    title: "Install it",
    body: "Run the Windows installer. It sets up for your user only and asks for no account.",
    extra: (
      <a className="mini-btn" href={PRODUCT_RELEASES_URL}>
        <PixelIcon name="download" className="mini-icon" /> Download
      </a>
    ),
  },
  {
    tint: "butter" as Tint,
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
    tint: "rose" as Tint,
    title: "Describe a bot",
    body: "Tell Hatch what you need in plain words. You approve the draft before it is saved.",
    extra: (
      <div className="mini-row">
        {(["Hatch", "Atlas", "Echo", "Pip", "Nova", "Rook"] as const).map((name, index) => (
          <Bot
            key={name}
            name={name}
            tint={(["lilac", "mint", "sky", "peach", "butter", "rose"] as const)[index]!}
            size="sm"
          />
        ))}
      </div>
    ),
  },
  {
    tint: "mint" as Tint,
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
        <div className="wrap hero-inner">
          <span className="available">
            <WindowsMark /> Windows 10 and 11 · free and open source
          </span>
          <h1>
            meet your <Bot name="Hatch" tint="lilac" size="lg" /> crew
          </h1>
          <p className="lede">
            Bots with their own jobs, memory and routines, working through the{" "}
            {PROVIDERS.map((provider, index) => (
              <span key={provider.name}>
                <Provider logo={provider.logo} name={provider.name} />
                {index < PROVIDERS.length - 2 ? ", " : index === PROVIDERS.length - 2 ? " or " : ""}
              </span>
            ))}{" "}
            you already use.
          </p>
          <div className="cta">
            <a className="btn primary" href={PRODUCT_RELEASES_URL}>
              <PixelIcon name="download" className="btn-icon" /> Download for Windows
            </a>
            <a className="btn ghost" href={PRODUCT_HOMEPAGE}>
              Star on GitHub
            </a>
          </div>
          <p className="fine">
            Prefer a browser? <a href={PRODUCT_HOSTED_APP_URL}>Open the web app</a> and pair it with
            S3botcode on your computer.
          </p>
        </div>
      </header>

      <section className="gutter">
        <div className="wrap stage">
          <Texture kind="dither" className="stage-texture" />
          <div className="stage-bots" aria-hidden>
            <span className="float f1">
              <Bot name="Atlas" tint="mint" />
              <em>reading the docs</em>
            </span>
            <span className="float f2">
              <Bot name="Echo" tint="sky" />
              <em>reviewing 3 PRs</em>
            </span>
            <span className="float f3">
              <Bot name="Nova" tint="butter" />
              <em>tagging v0.2</em>
            </span>
          </div>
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

      <section className="band gutter">
        <div className="wrap">
          <p className="statement">
            Tell a bot <Bot name="Echo" tint="sky" size="sm" /> what you need. It opens a thread{" "}
            <span className="inline-icon">
              <PixelIcon name="play" className="mini-icon" />
            </span>
            , gets the work done with your coding agent, and asks{" "}
            <span className="inline-icon">
              <PixelIcon name="check" className="mini-icon" />
            </span>{" "}
            before anything it should not do alone.
          </p>
        </div>
      </section>

      <section className="band gutter" id="features">
        <div className="wrap">
          <div className="section-head">
            <h2>a crew that works the way you do.</h2>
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
                  <Bot name="Quill" tint="peach" />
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
                  ["Rook", "mint", "Check CI on main", "every hour"],
                  ["Echo", "sky", "Review new PRs", "weekdays at 9:00"],
                  ["Nova", "butter", "Draft release notes", "Fridays at 16:00"],
                ].map(([name, tint, job, when]) => (
                  <div className="row" key={name}>
                    <Bot name={name!} tint={tint as Tint} size="sm" />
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
                  <Bot name="Atlas" tint="mint" size="sm" /> <b>Atlas</b> <span>3 notes</span>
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
                  <Bot name="Echo" tint="sky" size="sm" />
                  <div>
                    <b>Echo</b> found a flaky test. <span className="mention">@Pip</span> can you
                    fix it?
                  </div>
                </div>
                <div className="thread nested">
                  <Bot name="Pip" tint="peach" size="sm" />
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
          <h2>from install to a working bot in a few minutes.</h2>
          <div className="steps">
            {STEPS.map((step, index) => (
              <article className={`step ${step.tint}`} key={step.title}>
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
            <h2>questions.</h2>
            <p className="muted">
              Something else? <a href={`${PRODUCT_HOMEPAGE}/issues`}>Open an issue on GitHub</a>.
            </p>
            <Bot name="Hatch" tint="lilac" size="lg" />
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
          <div className="final-bots" aria-hidden>
            <Bot name="Atlas" tint="mint" />
            <Bot name="Echo" tint="sky" />
            <Bot name="Hatch" tint="lilac" />
            <Bot name="Pip" tint="peach" />
            <Bot name="Nova" tint="butter" />
          </div>
          <h2 className="final-title">meet your first bot.</h2>
          <p>Free on your own computer. It could be working in a few minutes.</p>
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

function WindowsMark() {
  return (
    <svg aria-hidden className="win-mark" viewBox="0 0 16 16">
      <path
        fill="currentColor"
        d="M0 0h7.5v7.5H0zM8.5 0H16v7.5H8.5zM0 8.5h7.5V16H0zM8.5 8.5H16V16H8.5z"
      />
    </svg>
  );
}
