"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";

import { BotFace } from "./Pixels";

const EASE = [0.22, 1, 0.36, 1] as const;
const enter = {
  initial: { opacity: 0, y: 8 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.35, ease: EASE } },
  exit: { opacity: 0, y: -6, transition: { duration: 0.2 } },
};

function Bot({ name, size = "md" }: { name: string; size?: "sm" | "md" }) {
  return (
    <span className={`bot-chip ${size}`}>
      <BotFace name={name} className="bot-chip-face" />
    </span>
  );
}

function Toggle({
  on,
  onChange,
  label,
}: {
  on: boolean;
  onChange: (on: boolean) => void;
  label: string;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      aria-label={label}
      className={on ? "toggle on" : "toggle"}
      onClick={() => onChange(!on)}
    >
      <motion.span
        className="toggle-knob"
        animate={{ x: on ? 14 : 0 }}
        transition={{ type: "spring", stiffness: 500, damping: 32 }}
      />
    </button>
  );
}

const CREW = [
  {
    name: "Hatch",
    role: "Makes new bots from a description",
    says: "Tell me what you need and I will draft a bot for you to approve.",
    routine: "Only when you ask",
  },
  {
    name: "Atlas",
    role: "Reads the docs and sums them up",
    says: "I read the new API guide. Three endpoints changed; here is what breaks.",
    routine: "Mondays at 9:00",
  },
  {
    name: "Echo",
    role: "Reviews every new pull request",
    says: "Two pull requests are ready. One needs a test for the empty state.",
    routine: "When a pull request opens",
  },
  {
    name: "Pip",
    role: "Writes and fixes tests",
    says: "The flaky login test waited on a timer. I replaced it; 42 tests pass.",
    routine: "When Echo asks",
  },
  {
    name: "Nova",
    role: "Drafts release notes",
    says: "Release notes for v0.2 are drafted from 14 merged pull requests.",
    routine: "Fridays at 16:00",
  },
  {
    name: "Rook",
    role: "Watches CI on main",
    says: "Main is green. The Windows job got 40 seconds slower since Tuesday.",
    routine: "Every hour",
  },
] as const;

export function CrewDemo() {
  const [selected, setSelected] = useState(0);
  const bot = CREW[selected]!;
  return (
    <div className="crew-demo">
      <div className="crew" role="tablist" aria-label="Example bots">
        {CREW.map((item, index) => (
          <button
            type="button"
            role="tab"
            aria-selected={index === selected}
            className={index === selected ? "crew-cell selected" : "crew-cell"}
            key={item.name}
            onClick={() => setSelected(index)}
          >
            <motion.span
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.92 }}
              className="crew-face-wrap"
            >
              <BotFace name={item.name} className="crew-face" />
            </motion.span>
            <b>{item.name}</b>
            <span>{item.role}</span>
          </button>
        ))}
      </div>
      <div className="crew-detail" role="tabpanel">
        <AnimatePresence mode="wait">
          <motion.div key={bot.name} className="crew-detail-inner" {...enter}>
            <Bot name={bot.name} />
            <div>
              <p className="crew-says">{bot.says}</p>
              <p className="crew-meta">
                <b>{bot.name}</b> · runs {bot.routine.toLowerCase()}
              </p>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

const DRAFTS = [
  {
    ask: "Keep our changelog tidy",
    name: "Quill",
    role: "Writes changelog entries from merged pull requests",
  },
  {
    ask: "Triage new issues",
    name: "Sorter",
    role: "Labels new issues and asks for missing steps",
  },
  {
    ask: "Watch our dependencies",
    name: "Warden",
    role: "Opens a pull request when a dependency needs an update",
  },
] as const;

export function HatchDemo() {
  const [draft, setDraft] = useState<number | null>(null);
  const [saved, setSaved] = useState(false);
  const current = draft === null ? null : DRAFTS[draft]!;
  return (
    <div className="mock">
      <div className="chips">
        {DRAFTS.map((item, index) => (
          <button
            type="button"
            key={item.name}
            className={index === draft ? "chip active" : "chip"}
            onClick={() => {
              setDraft(index);
              setSaved(false);
            }}
          >
            {item.ask}
          </button>
        ))}
      </div>
      <AnimatePresence mode="wait">
        {current === null ? (
          <motion.p key="empty" className="hint" {...enter}>
            Pick a request above to see Hatch draft a bot.
          </motion.p>
        ) : (
          <motion.div key={current.name} className="mock-stack" {...enter}>
            <div className="bubble me">I need a bot to {current.ask.toLowerCase()}</div>
            <div className="bubble them">
              <Bot name="Hatch" size="sm" /> Here is a draft. Approve it to save.
            </div>
            <div className="draft">
              <Bot name={current.name} />
              <div>
                <b>{current.name}</b>
                <span>{current.role}</span>
              </div>
              <AnimatePresence mode="wait" initial={false}>
                {saved ? (
                  <motion.span key="saved" className="saved" {...enter}>
                    Saved
                  </motion.span>
                ) : (
                  <motion.button
                    key="approve"
                    type="button"
                    className="approve"
                    whileTap={{ scale: 0.94 }}
                    onClick={() => setSaved(true)}
                    {...enter}
                  >
                    Approve
                  </motion.button>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

const ROUTINES = [
  { name: "Rook", job: "Check CI on main", when: "Every hour", result: "Main is green" },
  {
    name: "Echo",
    job: "Review new pull requests",
    when: "Weekdays at 9:00",
    result: "2 pull requests reviewed",
  },
  {
    name: "Nova",
    job: "Draft release notes",
    when: "Fridays at 16:00",
    result: "Notes drafted for v0.2",
  },
] as const;

export function RoutinesDemo() {
  const [on, setOn] = useState<ReadonlyArray<boolean>>([true, true, false]);
  const [ran, setRan] = useState<ReadonlyArray<boolean>>([false, false, false]);
  return (
    <div className="mock">
      {ROUTINES.map((routine, index) => (
        <div className="row" key={routine.name}>
          <Bot name={routine.name} size="sm" />
          <div>
            <b>{routine.job}</b>
            <AnimatePresence mode="wait" initial={false}>
              <motion.span key={`${on[index]}-${ran[index]}`} {...enter}>
                {ran[index]
                  ? `Ran just now · ${routine.result}`
                  : on[index]
                    ? routine.when
                    : "Paused"}
              </motion.span>
            </AnimatePresence>
          </div>
          <span className="row-actions">
            <motion.button
              type="button"
              className="run"
              whileTap={{ scale: 0.94 }}
              onClick={() => setRan(ran.map((value, i) => (i === index ? true : value)))}
            >
              Run now
            </motion.button>
            <Toggle
              label={`${routine.job} on schedule`}
              on={on[index]!}
              onChange={(next) => {
                setOn(on.map((value, i) => (i === index ? next : value)));
                setRan(ran.map((value, i) => (i === index ? false : value)));
              }}
            />
          </span>
        </div>
      ))}
    </div>
  );
}

const MORE_NOTES = [
  "Commit messages in plain English.",
  "Use British spelling in docs.",
  "Never deploy on a Friday.",
];

export function MemoryDemo() {
  const [enabled, setEnabled] = useState(true);
  const [notes, setNotes] = useState<ReadonlyArray<string>>([
    "Use pnpm, never npm.",
    "Tests live next to the file they test.",
    "Ask before touching the database.",
  ]);
  const next = MORE_NOTES.find((note) => !notes.includes(note));
  return (
    <div className="mock">
      <div className="note-head">
        <Bot name="Atlas" size="sm" /> <b>Atlas</b> <span>{notes.length} notes</span>
        <span className="note-switch">
          Memory <Toggle label="Atlas memory" on={enabled} onChange={setEnabled} />
        </span>
      </div>
      <motion.div className="notes" animate={{ opacity: enabled ? 1 : 0.35 }}>
        <AnimatePresence initial={false}>
          {notes.map((note) => (
            <motion.div className="note" key={note} layout {...enter}>
              {note}
              <button
                type="button"
                className="note-x"
                aria-label={`Forget "${note}"`}
                onClick={() => setNotes(notes.filter((item) => item !== note))}
              >
                ×
              </button>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
      <p className="hint">
        {enabled
          ? "Atlas reads these before every task."
          : "Memory is off. Atlas ignores these notes."}
      </p>
      {next !== undefined && (
        <button type="button" className="chip" onClick={() => setNotes([...notes, next])}>
          Add a note
        </button>
      )}
    </div>
  );
}

export function HandoffDemo() {
  const [answer, setAnswer] = useState<"allow" | "deny" | null>(null);
  return (
    <div className="mock">
      <div className="thread">
        <Bot name="Echo" size="sm" />
        <div>
          <b>Echo</b> found a flaky test. <span className="mention">@Pip</span> can you fix it?
        </div>
      </div>
      <div className="thread nested">
        <Bot name="Pip" size="sm" />
        <div>
          <b>Pip</b> fixed it. 42 tests pass.
        </div>
      </div>
      <AnimatePresence mode="wait">
        {answer === null ? (
          <motion.div key="ask" className="ask" {...enter}>
            <span>Pip wants to push to fix/flaky-test</span>
            <span className="ask-actions">
              <motion.button
                type="button"
                className="deny"
                whileTap={{ scale: 0.94 }}
                onClick={() => setAnswer("deny")}
              >
                Deny
              </motion.button>
              <motion.button
                type="button"
                className="allow"
                whileTap={{ scale: 0.94 }}
                onClick={() => setAnswer("allow")}
              >
                Allow
              </motion.button>
            </span>
          </motion.div>
        ) : (
          <motion.div key={answer} className="ask" {...enter}>
            <span>
              {answer === "allow"
                ? "Pushed fix/flaky-test and opened a pull request."
                : "Pip stopped. Nothing was pushed."}
            </span>
            <button type="button" className="chip" onClick={() => setAnswer(null)}>
              Try again
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
