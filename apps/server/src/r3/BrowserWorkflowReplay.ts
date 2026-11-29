import type { PreviewAutomationOperation, PreviewAutomationWorkflowStep } from "@t3tools/contracts";
import { stepNeedsValue, urlHasPlaceholder } from "@t3tools/shared/recordedPlaybook";

export interface WorkflowReplayAction {
  readonly operation: PreviewAutomationOperation;
  readonly input: Record<string, unknown>;
}

/**
 * The browser action that replays one recorded step, or why it can't run as recorded. A typed
 * step uses the value the user gave for this run; the recording itself never holds one.
 */
export function workflowReplayAction(
  step: PreviewAutomationWorkflowStep,
  value: string | undefined,
): WorkflowReplayAction | string {
  const locator = step.selector;
  switch (step.action) {
    case "navigate":
      if (urlHasPlaceholder(step.url))
        return "This address had values the recording did not keep. Open it in the browser yourself, then continue.";
      return { operation: "navigate", input: { url: step.url } };
    case "click":
      if (locator === undefined) return "The recording did not keep a way to find this element.";
      return { operation: "click", input: { locator } };
    case "input":
      if (locator === undefined) return "The recording did not keep a way to find this field.";
      if (step.checked !== undefined) return { operation: "click", input: { locator } };
      if (value === undefined && stepNeedsValue(step))
        return "This step needs a value. Enter it for this run; it is not saved.";
      return {
        operation: "type",
        input: { locator, text: value ?? step.value ?? "", clear: true },
      };
    case "submit":
      return { operation: "press", input: { key: "Enter" } };
  }
}
