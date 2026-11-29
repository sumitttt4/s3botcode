import { PreviewAutomationWorkflowStep } from "@t3tools/contracts";
import * as Schema from "effect/Schema";

/** What a recorded playbook holds in place of every typed value and URL secret. */
export const RECORDED_PLAYBOOK_PLACEHOLDER = "{{ask at run time}}";

const STEPS_FENCE = "recorded-steps";
const decodeSteps = Schema.decodeUnknownOption(
  Schema.fromJsonString(Schema.Array(PreviewAutomationWorkflowStep)),
);

/** The steps as a fenced block at the end of a playbook, so the app can replay it later. */
export function recordedStepsBlock(steps: ReadonlyArray<PreviewAutomationWorkflowStep>): string {
  return ["```" + STEPS_FENCE, JSON.stringify(steps), "```"].join("\n");
}

/** The replayable steps of a recorded playbook, or null for a playbook written as text. */
export function recordedStepsFromPlaybook(
  markdown: string,
): ReadonlyArray<PreviewAutomationWorkflowStep> | null {
  const match = new RegExp("^```" + STEPS_FENCE + "\\n(.*)\\n```\\s*$", "ms").exec(markdown);
  if (match?.[1] === undefined) return null;
  const steps = decodeSteps(match[1]);
  return steps._tag === "Some" && steps.value.length > 0 ? steps.value : null;
}

/** A typed step the user must give a value for at replay; the recording kept none. */
export const stepNeedsValue = (step: PreviewAutomationWorkflowStep) =>
  step.action === "input" &&
  step.checked === undefined &&
  (step.value === undefined || step.value.includes(RECORDED_PLAYBOOK_PLACEHOLDER));

/** Whether a recorded address still holds a value the recording dropped, encoded or not. */
export const urlHasPlaceholder = (url: string) => {
  let decoded = url;
  try {
    decoded = decodeURIComponent(url);
  } catch {}
  return decoded.includes(RECORDED_PLAYBOOK_PLACEHOLDER);
};

/**
 * The steps to replay: recording may start on a page that was already open, so replay first goes
 * to the page the first step ran on.
 */
export function stepsForReplay(
  steps: ReadonlyArray<PreviewAutomationWorkflowStep>,
): ReadonlyArray<PreviewAutomationWorkflowStep> {
  const first = steps[0];
  if (first === undefined || first.action === "navigate" || urlHasPlaceholder(first.url))
    return steps;
  return [{ action: "navigate", url: first.url, timestamp: first.timestamp }, ...steps];
}

/**
 * A submit right after a click, or a page load right after a click or submit, is that step's
 * own effect, so replay skips it.
 */
export const isReplayedByPreviousStep = (
  steps: ReadonlyArray<PreviewAutomationWorkflowStep>,
  index: number,
) => {
  const action = steps[index]?.action;
  const previous = steps[index - 1]?.action;
  return (
    (action === "submit" && previous === "click") ||
    (action === "navigate" && (previous === "click" || previous === "submit"))
  );
};
