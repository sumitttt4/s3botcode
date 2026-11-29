import { describe, expect, it } from "vite-plus/test";

import { providerTermsRoute, unattendedRunBlockReason } from "./providerTerms.ts";

const route = (driver: string, type?: string, instanceId: string = driver) =>
  providerTermsRoute({ instanceId, driver, auth: type === undefined ? {} : { type } });

describe("providerTermsRoute", () => {
  it.each([
    ["claudeAgent", "max", "not-allowed", "not-allowed"],
    ["claudeAgent", "pro", "not-allowed", "not-allowed"],
    ["claudeAgent", "claude_max_20x_subscription", "not-allowed", "not-allowed"],
    ["claudeAgent", "team", "unknown", "unknown"],
    ["claudeAgent", "api", "api-key-only", "unknown"],
    ["claudeAgent", "apiKey", "allowed", "unknown"],
    ["claudeAgent", "bedrock", "allowed", "unknown"],
    ["claudeAgent", undefined, "api-key-only", "unknown"],
    ["codex", "chatgpt", "unknown", "unknown"],
    ["codex", "apiKey", "allowed", "unknown"],
    ["antigravity", "oauth-personal", "not-allowed", "not-allowed"],
    ["antigravity", "gemini-api-key", "unknown", "unknown"],
    ["opencode", undefined, "unknown", "unknown"],
    ["cursor", undefined, "unknown", "unknown"],
  ] as const)("%s signed in with %s", (driver, type, interactive, unattended) => {
    expect(route(driver, type)).toMatchObject({ interactive, unattended });
  });

  it("quotes the provider's own words where a route is not allowed", () => {
    expect(route("claudeAgent", "max").quote).toContain("Free, Pro, Max, or Ultra plan");
    expect(route("antigravity", "oauth-personal").quote).toContain("breach of this Agreement");
  });

  it("allows only the built-in Replay provider to run unattended", () => {
    expect(route("acpRegistry", undefined, "devReplay").unattended).toBe("allowed");
    expect(route("acpRegistry", undefined, "someAgent").unattended).toBe("unknown");
  });
});

describe("unattendedRunBlockReason", () => {
  it("never names a fallback", () => {
    for (const reason of [
      unattendedRunBlockReason(undefined),
      unattendedRunBlockReason({ instanceId: "codex", driver: "codex", auth: { type: "chatgpt" } }),
    ]) {
      expect(reason).toContain("Nothing else was used in its place.");
    }
  });

  it("lets the Replay provider through", () => {
    expect(
      unattendedRunBlockReason({ instanceId: "devReplay", driver: "acpRegistry", auth: {} }),
    ).toBeNull();
  });
});
