import type { PreviewAutomationWorkflowStep } from "@t3tools/contracts";
import { expect, it } from "vite-plus/test";

import { workflowReplayAction } from "./BrowserWorkflowReplay.ts";

const step = (fields: Partial<PreviewAutomationWorkflowStep>): PreviewAutomationWorkflowStep => ({
  action: "click",
  url: "http://127.0.0.1:4173/login",
  timestamp: "2026-11-29T12:00:00.000Z",
  ...fields,
});

it("replays each recorded step as one browser action", () => {
  expect(workflowReplayAction(step({ action: "navigate" }), undefined)).toEqual({
    operation: "navigate",
    input: { url: "http://127.0.0.1:4173/login" },
  });
  expect(
    workflowReplayAction(step({ selector: 'role=button[name="Sign in"]' }), undefined),
  ).toEqual({ operation: "click", input: { locator: 'role=button[name="Sign in"]' } });
  expect(workflowReplayAction(step({ action: "submit" }), undefined)).toEqual({
    operation: "press",
    input: { key: "Enter" },
  });
  expect(
    workflowReplayAction(
      step({ action: "input", selector: 'input[name="agree"]', checked: true }),
      undefined,
    ),
  ).toEqual({ operation: "click", input: { locator: 'input[name="agree"]' } });
});

it("types only the value the user gave for this run", () => {
  const typed = step({
    action: "input",
    selector: 'input[name="user"]',
    value: "{{ask at run time}}",
  });
  expect(workflowReplayAction(typed, undefined)).toMatch(/needs a value/);
  expect(workflowReplayAction(typed, "alice")).toEqual({
    operation: "type",
    input: { locator: 'input[name="user"]', text: "alice", clear: true },
  });
});

it("does not open an address whose recorded values were dropped", () => {
  expect(
    workflowReplayAction(
      step({ action: "navigate", url: "https://shop.test/?session={{ask at run time}}" }),
      undefined,
    ),
  ).toMatch(/Open it in the browser yourself/);
});

it("treats an encoded dropped value in an address as dropped", () => {
  expect(
    workflowReplayAction(
      step({
        action: "navigate",
        url: "http://127.0.0.1:4173/welcome?email={{ask%20at%20run%20time}}",
      }),
      undefined,
    ),
  ).toMatch(/Open it in the browser yourself/);
});
