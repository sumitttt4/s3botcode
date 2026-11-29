import { EnvironmentId, type ServerProvider } from "@t3tools/contracts";
import { expect, it, vi } from "vite-plus/test";
import { page } from "vite-plus/test/browser";

import "~/index.css";

import { render } from "../../../test/render";
import {
  ProviderTermsLine,
  ProviderTermsNotice,
  useProviderTermsNotice,
} from "./ProviderTermsNotice";

const environmentId = EnvironmentId.make("environment-terms");

const provider = (driver: string, type: string | undefined, label?: string) =>
  ({
    instanceId: driver,
    driver,
    displayName: driver === "claudeAgent" ? "Claude" : "Antigravity",
    enabled: true,
    status: "ready",
    auth: {
      status: "authenticated",
      ...(type === undefined ? {} : { type }),
      ...(label === undefined ? {} : { label }),
    },
    models: [],
  }) as unknown as ServerProvider;

function Harness(props: { provider: ServerProvider; onOpenProviderSetup?: () => void }) {
  const notice = useProviderTermsNotice(environmentId, props.provider);
  return (
    <div data-testid="lane">
      <ProviderTermsNotice
        notice={notice}
        onOpenProviderSetup={props.onOpenProviderSetup ?? (() => {})}
      />
    </div>
  );
}

it("warns with the provider's words about a Claude subscription until the user accepts", async () => {
  localStorage.clear();
  const openSetup = vi.fn();
  await using screen = await render(
    <Harness
      provider={provider("claudeAgent", "max", "Claude Max Subscription")}
      onOpenProviderSetup={openSetup}
    />,
  );

  await expect
    .element(page.getByText("Claude's terms don't allow Claude Max Subscription in other apps"))
    .toBeVisible();
  await expect.element(page.getByText(/Free, Pro, Max, or Ultra plan/)).toBeVisible();
  await page.getByRole("button", { name: "Use an API key" }).click();
  expect(openSetup).toHaveBeenCalledWith("claudeAgent");

  await page.getByRole("button", { name: "I understand, continue" }).click();
  await expect.poll(() => screen.getByTestId("lane").element().textContent).toBe("");
});

it("warns about Antigravity's Google account sign-in", async () => {
  localStorage.clear();
  await using _screen = await render(
    <Harness provider={provider("antigravity", "oauth-personal", "Google account")} />,
  );
  await expect.element(page.getByText(/breach of this Agreement/)).toBeVisible();
});

it("says nothing for a Claude API key", async () => {
  localStorage.clear();
  await using screen = await render(<Harness provider={provider("claudeAgent", "apiKey")} />);
  expect(screen.getByTestId("lane").element().textContent).toBe("");
});

it("labels the terms and whether routines run under the model list", async () => {
  await using screen = await render(
    <ProviderTermsLine provider={provider("claudeAgent", "apiKey")} />,
  );
  expect(screen.container.textContent).toContain("Provider terms: allowed in this app.");
  expect(screen.container.textContent).toContain(
    "Routines, schedules and webhooks won't run on it.",
  );
});
