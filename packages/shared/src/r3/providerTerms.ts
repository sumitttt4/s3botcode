// What each provider's own terms say about the sign-in route a provider instance uses, read on
// 2026-11-29 (docs/product/PROVIDER_TERMS.md). Update both together when a provider's terms change.
export type ProviderTermsVerdict = "allowed" | "api-key-only" | "not-allowed" | "unknown";

export interface ProviderTermsRoute {
  /** Stable key for the route, e.g. "claudeAgent:subscription". */
  readonly key: string;
  readonly interactive: ProviderTermsVerdict;
  readonly unattended: ProviderTermsVerdict;
  /** The provider's own words, quoted; absent when its terms were not read. */
  readonly quote?: string;
  readonly sourceUrl?: string;
}

export interface ProviderTermsInput {
  readonly instanceId: string;
  readonly driver: string;
  readonly auth: { readonly type?: string | undefined };
}

/** The built-in recorded provider used for development and tests; it calls no outside service. */
const DEV_REPLAY_PROVIDER_INSTANCE_ID = "devReplay";

const CLAUDE_SOURCE = "https://code.claude.com/docs/en/legal-and-compliance";
const CLAUDE_SUBSCRIPTION_QUOTE =
  "Anthropic does not permit third-party developers to … route requests through Free, Pro, Max, or Ultra plan credentials on behalf of their users.";
const CODEX_SOURCE = "https://openai.com/policies/sign-in-with-chatgpt-terms/";
const CODEX_CHATGPT_QUOTE =
  "Requests must … arise from their activity or expressly authorized automations or background processes. Obtain express consent before background use.";
const ANTIGRAVITY_SOURCE = "https://antigravity.google/terms";
const ANTIGRAVITY_GOOGLE_QUOTE =
  "Using third party software, tools, or services to access the Service (e.g. using OpenClaw with Antigravity OAuth) is a breach of this Agreement.";
const OPENCODE_SOURCE = "https://opencode.ai/docs/zen/";
const OPENCODE_FREE_QUOTE =
  "Free-tier chat models require OpenCode; use paid models or Go from other clients.";

const isApiKey = (type: string | undefined) =>
  type !== undefined && /^api[-_ ]?key$/i.test(type.trim());

/** The quoted terms name Free, Pro, Max and Ultra plans; Team and Enterprise are not named. */
function claudePlan(type: string | undefined): "consumer" | "organization" | null {
  const plan = type
    ?.toLowerCase()
    .replace(/[\s_-]+/g, "")
    .replace(/^claude/, "")
    .replace(/(subscription|plan)$/, "");
  if (plan === undefined) return null;
  if (/^(free|pro|max(5x?|20x?)?|ultra)$/.test(plan)) return "consumer";
  if (plan === "team" || plan === "enterprise") return "organization";
  return null;
}

export function providerTermsRoute(provider: ProviderTermsInput): ProviderTermsRoute {
  const type = provider.auth.type?.trim() || undefined;
  if (provider.instanceId === DEV_REPLAY_PROVIDER_INSTANCE_ID) {
    return { key: "devReplay", interactive: "allowed", unattended: "allowed" };
  }
  switch (provider.driver) {
    case "claudeAgent": {
      if (isApiKey(type) || type === "bedrock")
        return {
          key: `claudeAgent:${isApiKey(type) ? "apiKey" : "bedrock"}`,
          interactive: "allowed",
          unattended: "unknown",
          sourceUrl: CLAUDE_SOURCE,
        };
      const plan = claudePlan(type);
      if (plan === "consumer")
        return {
          key: "claudeAgent:subscription",
          interactive: "not-allowed",
          unattended: "not-allowed",
          quote: CLAUDE_SUBSCRIPTION_QUOTE,
          sourceUrl: CLAUDE_SOURCE,
        };
      if (plan === "organization")
        return {
          key: "claudeAgent:organization",
          interactive: "unknown",
          unattended: "unknown",
          sourceUrl: CLAUDE_SOURCE,
        };
      return {
        key: "claudeAgent:unknown",
        interactive: "api-key-only",
        unattended: "unknown",
        quote: CLAUDE_SUBSCRIPTION_QUOTE,
        sourceUrl: CLAUDE_SOURCE,
      };
    }
    case "codex":
      return isApiKey(type)
        ? { key: "codex:apiKey", interactive: "allowed", unattended: "unknown" }
        : {
            key: `codex:${type ?? "unknown"}`,
            interactive: "unknown",
            unattended: "unknown",
            quote: CODEX_CHATGPT_QUOTE,
            sourceUrl: CODEX_SOURCE,
          };
    case "antigravity":
      return type === "oauth-personal"
        ? {
            key: "antigravity:oauth-personal",
            interactive: "not-allowed",
            unattended: "not-allowed",
            quote: ANTIGRAVITY_GOOGLE_QUOTE,
            sourceUrl: ANTIGRAVITY_SOURCE,
          }
        : {
            key: `antigravity:${type ?? "unknown"}`,
            interactive: "unknown",
            unattended: "unknown",
            sourceUrl: ANTIGRAVITY_SOURCE,
          };
    case "opencode":
      return {
        key: "opencode",
        interactive: "unknown",
        unattended: "unknown",
        quote: OPENCODE_FREE_QUOTE,
        sourceUrl: OPENCODE_SOURCE,
      };
    default:
      return { key: `${provider.driver}:unread`, interactive: "unknown", unattended: "unknown" };
  }
}

/**
 * Why a routine, schedule or webhook may not run unattended on this provider, or null when its
 * terms confirm unattended use. Never names another provider to fall back to.
 */
export function unattendedRunBlockReason(provider: ProviderTermsInput | undefined): string | null {
  if (provider === undefined)
    return "This routine's provider is not available, so it was not run. Nothing else was used in its place.";
  const route = providerTermsRoute(provider);
  if (route.unattended === "allowed") return null;
  const why =
    route.unattended === "not-allowed"
      ? "this provider's terms do not allow this sign-in to be used from this app"
      : "this provider's terms do not confirm that runs with nobody watching are allowed";
  return `Not run: ${why}. Routines, schedules and webhooks only run on providers whose terms confirm it. Nothing else was used in its place.`;
}
