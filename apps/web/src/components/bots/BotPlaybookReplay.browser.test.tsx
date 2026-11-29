import type { PreviewAutomationWorkflowStep } from "@t3tools/contracts";
import { expect, it, vi } from "vite-plus/test";
import { page, userEvent } from "vite-plus/test/browser";
import "~/index.css";

import { render } from "../../../test/render";
import { BotPlaybookReplay } from "./BotPlaybookReplay";

const step = (fields: Partial<PreviewAutomationWorkflowStep>): PreviewAutomationWorkflowStep => ({
  action: "click",
  url: "http://127.0.0.1:4173/login",
  timestamp: "2026-11-29T12:00:00.000Z",
  ...fields,
});

const steps = [
  step({ action: "navigate" }),
  step({
    action: "input",
    placeholder: "Email",
    selector: 'input[name="email"]',
    value: "{{ask at run time}}",
  }),
  step({ ariaLabel: "Sign in", selector: 'role=button[name="Sign in"]' }),
  step({ action: "submit" }),
];

it("stops to ask for each typed value, uses it once, and skips a click's own submit", async () => {
  const runs: Array<[PreviewAutomationWorkflowStep["action"], string | undefined]> = [];
  const onRunStep = vi.fn((recorded: PreviewAutomationWorkflowStep, value?: string) => {
    runs.push([recorded.action, value]);
    return Promise.resolve();
  });
  await using _screen = await render(
    <BotPlaybookReplay onClose={vi.fn()} onRunStep={onRunStep} steps={steps} />,
  );

  await userEvent.click(page.getByRole("button", { name: "Run to next question" }));
  await expect.element(page.getByLabelText("Value for Email")).toBeVisible();
  expect(runs).toEqual([["navigate", undefined]]);
  await expect.element(page.getByRole("button", { name: "Run from here" })).toBeDisabled();

  await userEvent.fill(page.getByLabelText("Value for Email"), "alice@example.test");
  await userEvent.click(page.getByRole("button", { name: "Run from here" }));
  await expect.element(page.getByRole("status")).toHaveTextContent("Replay finished.");
  expect(runs).toEqual([
    ["navigate", undefined],
    ["input", "alice@example.test"],
    ["click", undefined],
  ]);
});

it("shows why a step failed and lets the user skip it", async () => {
  const onRunStep = vi.fn(() => Promise.reject(new Error("The page did not have that button.")));
  await using _screen = await render(
    <BotPlaybookReplay
      onClose={vi.fn()}
      onRunStep={onRunStep}
      steps={[step({ ariaLabel: "Go" })]}
    />,
  );
  await userEvent.click(page.getByRole("button", { name: "Run this step" }));
  await expect.element(page.getByText("The page did not have that button.")).toBeVisible();
  await userEvent.click(page.getByRole("button", { name: "Skip step" }));
  await expect.element(page.getByRole("status")).toHaveTextContent("Replay finished.");
});
