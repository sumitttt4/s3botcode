import type { EnvironmentId, ProviderInstanceId, ServerProvider } from "@t3tools/contracts";
import { providerTermsRoute } from "@t3tools/shared/providerTerms";
import * as Schema from "effect/Schema";
import { T, useGT } from "gt-react";
import { TriangleAlertIcon } from "lucide-react";
import { useLocalStorage } from "../../hooks/useLocalStorage";
import { formatProviderDriverKindLabel } from "../../providerModels";
import { Alert, AlertDescription, AlertTitle } from "../ui/alert";
import { Button, InlineButton } from "../ui/button";

/**
 * The provider's own terms forbid the sign-in this provider instance uses from a third-party app.
 * The owner's decision: warn with the provider's words and let the user choose. Null otherwise,
 * or once the user has accepted it for this route on this environment.
 */
export function useProviderTermsNotice(
  environmentId: EnvironmentId,
  provider: ServerProvider | null,
) {
  const route = provider === null ? null : providerTermsRoute(provider);
  const [accepted, setAccepted] = useLocalStorage(
    `productname:provider-terms-accepted:${environmentId}:${route?.key ?? "none"}`,
    false,
    Schema.Boolean,
  );
  if (provider === null || route === null || route.interactive !== "not-allowed" || accepted)
    return null;
  return { provider, route, accept: () => setAccepted(true) };
}

export type ProviderTermsNoticeState = NonNullable<ReturnType<typeof useProviderTermsNotice>>;

export function ProviderTermsNotice(props: {
  notice: ProviderTermsNoticeState | null;
  onOpenProviderSetup: (instanceId: ProviderInstanceId) => void;
}) {
  const gt = useGT();
  if (props.notice === null) return null;
  const { provider, route, accept } = props.notice;
  const providerName =
    provider.displayName?.trim() || formatProviderDriverKindLabel(provider.driver);
  const signIn = provider.auth.label?.trim() || gt("this sign-in");
  return (
    <div className="pointer-events-auto mx-auto w-fit max-w-[calc(100%-2rem)] pt-3">
      <Alert variant="warning" role="alert" surface="glass" controlAlignment="first-line">
        <TriangleAlertIcon />
        <AlertTitle>
          {gt("{provider}'s terms don't allow {signIn} in other apps", {
            provider: providerName,
            signIn,
          })}
        </AlertTitle>
        <AlertDescription>
          <div className="flex max-w-xl flex-col gap-2">
            {route.quote ? <blockquote className="italic">“{route.quote}”</blockquote> : null}
            <p>
              <T>
                You can still use it in threads you start yourself. That is your choice and your
                risk: the provider may suspend the account. Routines, schedules and webhooks never
                run on it. An API key avoids this.
              </T>
            </p>
            <div className="flex flex-wrap items-center justify-end gap-3">
              {route.sourceUrl ? (
                <a
                  className="underline underline-offset-2"
                  href={route.sourceUrl}
                  rel="noreferrer"
                  target="_blank"
                >
                  <T>Read the terms</T>
                </a>
              ) : null}
              <InlineButton onClick={() => props.onOpenProviderSetup(provider.instanceId)}>
                <T>Use an API key</T>
              </InlineButton>
              <Button onClick={accept} size="xs" variant="outline">
                <T>I understand, continue</T>
              </Button>
            </div>
          </div>
        </AlertDescription>
      </Alert>
    </div>
  );
}

/** One line under a provider's models: what its terms say about this app, and about routines. */
export function ProviderTermsLine(props: { provider: ServerProvider }) {
  const gt = useGT();
  const route = providerTermsRoute(props.provider);
  const interactive = {
    allowed: gt("Provider terms: allowed in this app."),
    "api-key-only": gt("Provider terms: allowed here with an API key only."),
    "not-allowed": gt("Provider terms: this sign-in is not allowed in other apps."),
    unknown: gt("Provider terms: not confirmed for this app."),
  }[route.interactive];
  const unattended =
    route.unattended === "allowed"
      ? gt("Routines can run on it.")
      : gt("Routines, schedules and webhooks won't run on it.");
  return (
    <p
      className="shrink-0 border-t border-border/70 px-3 py-2 text-xs leading-snug text-muted-foreground"
      data-terms={route.interactive}
    >
      {interactive} {unattended}
      {props.provider.driver === "opencode" ? (
        <>
          {" "}
          <T>Some free models keep your data or use it to improve the model.</T>
        </>
      ) : null}
      {route.sourceUrl ? (
        <>
          {" "}
          <a
            className="underline underline-offset-2"
            href={route.sourceUrl}
            rel="noreferrer"
            target="_blank"
          >
            <T>Terms</T>
          </a>
        </>
      ) : null}
    </p>
  );
}
