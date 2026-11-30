import type { ServerProvider } from "@t3tools/contracts";
import { providerTermsRoute } from "@t3tools/shared/providerTerms";
import { useGT } from "gt-react";

import { formatProviderDriverKindLabel } from "~/providerModels";
import { cn } from "~/lib/utils";

type TileState = "connected" | "ready" | "signed-out" | "off" | "problem" | "checking";

/** What the provider's own status says, in plain words; nothing is assumed beyond it. */
function providerTileState(provider: ServerProvider): TileState {
  if (!provider.enabled || provider.status === "disabled") return "off";
  if (provider.status === "error") return "problem";
  if (provider.auth.status === "unauthenticated") return "signed-out";
  if (provider.status === "ready" && provider.auth.status === "authenticated") return "connected";
  // Ready, but the provider does not report a sign-in: it runs, and that is all that is known.
  return provider.status === "ready" ? "ready" : "checking";
}

const DOT: Record<TileState, string> = {
  connected: "bg-success",
  ready: "bg-success",
  "signed-out": "bg-warning",
  off: "bg-muted-foreground/40",
  problem: "bg-error",
  checking: "bg-warning",
};

/** One tile per provider instance: its name, its live state and what its terms allow here. */
export function ProviderStatusTiles(props: { readonly providers: readonly ServerProvider[] }) {
  const gt = useGT();
  if (props.providers.length === 0) return null;
  const label: Record<TileState, string> = {
    connected: gt("Connected"),
    ready: gt("Ready"),
    "signed-out": gt("Not signed in"),
    off: gt("Off"),
    problem: gt("Not working"),
    checking: gt("Needs attention"),
  };
  const terms = {
    allowed: gt("Allowed here"),
    "api-key-only": gt("API key only"),
    "not-allowed": gt("Sign-in not allowed here"),
    unknown: gt("Terms not confirmed"),
  } as const;
  return (
    <ul
      aria-label={gt("Provider status")}
      className="grid grid-cols-[repeat(auto-fill,minmax(11rem,1fr))] gap-2"
    >
      {props.providers.map((provider) => {
        const state = providerTileState(provider);
        const name = provider.displayName?.trim() || formatProviderDriverKindLabel(provider.driver);
        return (
          <li
            className="min-w-0 rounded-lg border border-border bg-card px-3 py-2.5"
            data-provider-tile={state}
            key={provider.instanceId}
          >
            <p className="truncate text-sm font-medium text-foreground">{name}</p>
            <p
              className={cn(
                "mt-1 flex items-center gap-1.5 text-xs",
                state === "connected" || state === "ready"
                  ? "text-success-foreground"
                  : "text-muted-foreground",
              )}
            >
              <span aria-hidden className={cn("size-1.5 shrink-0 rounded-full", DOT[state])} />
              {label[state]}
            </p>
            <p className="mt-0.5 truncate text-xs text-muted-foreground">
              {terms[providerTermsRoute(provider).interactive]}
            </p>
          </li>
        );
      })}
    </ul>
  );
}
