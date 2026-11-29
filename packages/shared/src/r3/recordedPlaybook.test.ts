import type { PreviewAutomationWorkflowStep } from "@t3tools/contracts";
import { expect, it } from "vite-plus/test";

import {
  isReplayedByPreviousStep,
  recordedStepsBlock,
  recordedStepsFromPlaybook,
  stepsForReplay,
} from "./recordedPlaybook.ts";

const step = (
  action: PreviewAutomationWorkflowStep["action"],
  url = "http://127.0.0.1:4173/",
): PreviewAutomationWorkflowStep => ({ action, url, timestamp: "2026-11-29T12:00:00.000Z" });

it("reads back the steps a recorded playbook carries, and nothing from a written one", () => {
  const steps = [step("click"), step("submit")];
  expect(
    recordedStepsFromPlaybook(`# Browser workflow\n\n1. Click\n\n${recordedStepsBlock(steps)}\n`),
  ).toEqual(steps);
  expect(recordedStepsFromPlaybook("# Weekly review\n\n1. Read the open issues.")).toBeNull();
  expect(recordedStepsFromPlaybook("```recorded-steps\nnot json\n```")).toBeNull();
});

it("starts replay on the page the recording started on", () => {
  const replay = stepsForReplay([step("click"), step("submit")]);
  expect(replay.map((entry) => entry.action)).toEqual(["navigate", "click", "submit"]);
  expect(replay[0]?.url).toBe("http://127.0.0.1:4173/");
});

it("skips what a click or submit already caused", () => {
  const steps = [step("click"), step("submit"), step("navigate", "http://127.0.0.1:4173/welcome")];
  expect(steps.map((_, index) => isReplayedByPreviousStep(steps, index))).toEqual([
    false,
    true,
    true,
  ]);
});
