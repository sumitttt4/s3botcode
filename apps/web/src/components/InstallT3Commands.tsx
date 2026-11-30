import { T } from "gt-react";
import { CLI_RELEASES_PAGE_URL } from "@t3tools/shared/cliRelease";
import { cn } from "~/lib/utils";

import { CommandBlock } from "./CommandBlock";

/**
 * Setup steps for another computer: install `t3` from this app's releases, then run `command`.
 */
export function InstallT3Commands({
  command,
  className,
}: {
  readonly command: string;
  readonly className?: string;
}) {
  return (
    <div className={cn("space-y-2", className)}>
      <p className="text-xs text-muted-foreground">
        <T>
          Download <code className="font-mono">t3</code> for that computer from{" "}
          <a
            className="underline underline-offset-2"
            href={CLI_RELEASES_PAGE_URL}
            rel="noreferrer"
            target="_blank"
          >
            the releases page
          </a>
          .
        </T>
      </p>
      <p className="text-xs text-muted-foreground">
        <T>Then</T>
      </p>
      <CommandBlock command={command} />
      <p className="text-xs text-muted-foreground">
        <T>
          Skip the install if you already have <code className="font-mono">t3</code>. If{" "}
          <code className="font-mono">t3</code> is not found after installing, add the folder the
          installer names to your PATH.
        </T>
      </p>
    </div>
  );
}
