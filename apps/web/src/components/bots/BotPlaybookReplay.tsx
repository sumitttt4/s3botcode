import type { PreviewAutomationWorkflowStep } from "@t3tools/contracts";
import { isReplayedByPreviousStep, stepNeedsValue } from "@t3tools/shared/recordedPlaybook";
import { T, msg, useGT, useMessages } from "gt-react";
import { Check, CircleStop, Play, SkipForward } from "lucide-react";
import { useState } from "react";

import { Alert, AlertDescription } from "~/components/ui/alert";
import { Badge } from "~/components/ui/badge";
import { Button } from "~/components/ui/button";
import { Input } from "~/components/ui/input";
import { Label } from "~/components/ui/label";
import { cn } from "~/lib/utils";

const STEP_LABELS = {
  click: msg("Click", { $context: "recorded browser step" }),
  input: msg("Type", { $context: "recorded browser step" }),
  submit: msg("Submit", { $context: "recorded browser step" }),
  navigate: msg("Go to", { $context: "recorded browser step" }),
} as const;

const stepTarget = (step: PreviewAutomationWorkflowStep) =>
  step.ariaLabel ?? step.placeholder ?? step.dataTestId ?? step.selector ?? step.role ?? step.url;

function errorMessage(error: unknown): string {
  return error instanceof Error ? error.message : String(error);
}

/**
 * Replays a recorded playbook one step at a time in the bot's browser tab, which the user watches.
 * It stops before each typed step to ask for the value. The value is used for that one step and
 * kept only in this component's state until the step runs.
 */
export function BotPlaybookReplay(props: {
  readonly steps: ReadonlyArray<PreviewAutomationWorkflowStep>;
  readonly title?: string | undefined;
  readonly onRunStep: (step: PreviewAutomationWorkflowStep, value?: string) => Promise<void>;
  readonly onClose: () => void;
}) {
  const gt = useGT();
  const m = useMessages();
  const [index, setIndex] = useState(0);
  const [value, setValue] = useState("");
  const [running, setRunning] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const runnable = (from: number) => {
    let next = from;
    while (next < props.steps.length && isReplayedByPreviousStep(props.steps, next)) next += 1;
    return next;
  };
  const current = runnable(index);
  const step = props.steps[current];
  const needsValue = step !== undefined && stepNeedsValue(step);
  const finished = step === undefined;
  const waitingForValue = needsValue && value.length === 0;

  // Runs from the current step; stops before a step that needs a value, or after one step.
  const runSteps = async (untilQuestion: boolean) => {
    let at = current;
    let given: string | undefined = needsValue ? value : undefined;
    while (at < props.steps.length) {
      const next = props.steps[at]!;
      if (stepNeedsValue(next) && given === undefined) return;
      await props.onRunStep(next, given);
      given = undefined;
      setValue("");
      at = runnable(at + 1);
      setIndex(at);
      if (!untilQuestion) return;
    }
  };
  const run = (untilQuestion: boolean) => {
    if (running || step === undefined) return;
    setRunning(true);
    setError(null);
    void runSteps(untilQuestion)
      .catch((cause: unknown) => setError(errorMessage(cause)))
      .then(() => setRunning(false));
  };

  return (
    <section
      aria-label={gt("Replay")}
      className="space-y-3 rounded-lg border border-border bg-card p-3"
    >
      <div>
        <h3 className="text-sm font-semibold text-foreground">
          <T>Replay with you watching</T>
        </h3>
        {props.title ? <p className="truncate text-sm text-foreground">{props.title}</p> : null}
        <p className="mt-1 text-xs text-muted-foreground">
          <T>
            Each step runs in the bot's browser tab. Values you type here are used once and are not
            saved. Do sign-in, two-factor and payment steps yourself in the browser, then skip them.
          </T>
        </p>
      </div>
      <ol className="max-h-48 overflow-y-auto rounded-lg border border-border">
        {props.steps.map((recorded, position) => (
          <li
            aria-current={position === current ? "step" : undefined}
            className={cn(
              "flex items-center gap-2 border-b border-border px-3 py-2 text-sm last:border-b-0",
              position === current && "bg-accent/40",
              position < current && "text-muted-foreground",
            )}
            // oxlint-disable-next-line react/no-array-index-key -- recorded steps have no id and can repeat.
            key={position}
          >
            {position < current ? (
              <Check aria-label={gt("Done")} className="size-4 shrink-0" />
            ) : (
              <Badge size="sm" variant="outline">
                {position + 1}
              </Badge>
            )}
            <Badge size="sm" variant="secondary">
              {m(STEP_LABELS[recorded.action])}
            </Badge>
            <span className="min-w-0 truncate">{stepTarget(recorded)}</span>
          </li>
        ))}
      </ol>
      {needsValue && step !== undefined ? (
        <div className="space-y-1.5">
          <Label htmlFor="bot-replay-value">
            {gt("Value for {target}", { target: stepTarget(step) })}
          </Label>
          <Input
            autoComplete="off"
            id="bot-replay-value"
            onChange={(event) => setValue(event.target.value)}
            type="password"
            value={value}
          />
        </div>
      ) : null}
      {error ? (
        <Alert variant="error">
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      ) : null}
      {finished ? (
        <p className="text-sm text-foreground" role="status">
          <T>Replay finished.</T>
        </p>
      ) : null}
      <div className="flex flex-wrap justify-end gap-2">
        <Button onClick={props.onClose} size="sm" variant="ghost">
          <CircleStop aria-hidden />
          {finished ? <T>Close</T> : <T>Stop</T>}
        </Button>
        {finished ? null : (
          <>
            <Button
              disabled={running}
              onClick={() => {
                setError(null);
                setValue("");
                setIndex(runnable(current + 1));
              }}
              size="sm"
              variant="outline"
            >
              <SkipForward aria-hidden />
              <T>Skip step</T>
            </Button>
            <Button
              disabled={running || waitingForValue}
              onClick={() => run(false)}
              size="sm"
              variant="outline"
            >
              <T>Run this step</T>
            </Button>
            <Button disabled={running || waitingForValue} onClick={() => run(true)} size="sm">
              <Play aria-hidden />
              {needsValue ? <T>Run from here</T> : <T>Run to next question</T>}
            </Button>
          </>
        )}
      </div>
    </section>
  );
}
