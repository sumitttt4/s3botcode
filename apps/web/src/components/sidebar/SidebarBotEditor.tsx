import {
  resolveBrowserProfiles,
  type BotCreateInput,
  type BotId,
  type BotUpdateInput,
  type ThreadId,
} from "@t3tools/contracts";
import {
  type AtomCommandResult,
  squashAtomCommandFailure,
} from "@t3tools/client-runtime/state/runtime";
import { useRouter } from "@tanstack/react-router";
import { useGT } from "gt-react";
import { useAtomValue } from "@effect/atom-react";

import { useClientSettings } from "../../hooks/useSettings";
import {
  botConnectedAppsCatalogAtom,
  botsListAtom,
  useCreateBot,
  useCreateBrowserProfileForBot,
  useLaunchBotThread,
} from "../../state/bots";
import { useProjects } from "../../state/entities";
import { usePrimaryEnvironmentId } from "../../state/environments";
import { useEnvironmentQuery } from "../../state/query";
import { BotEditorDialog } from "../bots/BotEditorDialog";
import { botProjectChoices } from "../bots/botProjectChoices";

export function SidebarBotEditor({
  open,
  onClose,
}: {
  readonly open: boolean;
  readonly onClose: () => void;
}) {
  const projects = useProjects();
  const primaryEnvironmentId = usePrimaryEnvironmentId();
  const router = useRouter();
  const gt = useGT();
  const createBot = useCreateBot();
  const launchBotThread = useLaunchBotThread();
  const bots = useAtomValue(botsListAtom);
  const createBrowserProfileForBot = useCreateBrowserProfileForBot();
  const browserProfiles = useClientSettings((settings) =>
    resolveBrowserProfiles(settings.browserProfiles),
  );
  const botConnectedAppsQuery = useEnvironmentQuery(botConnectedAppsCatalogAtom);
  const botConnectedApps = botConnectedAppsQuery.data?.apps ?? [];
  const projectChoices = botProjectChoices(projects, primaryEnvironmentId);
  const settle = async <A,>(command: Promise<AtomCommandResult<A, unknown>>) => {
    const result = await command;
    if (result._tag === "Failure") throw squashAtomCommandFailure(result);
    return result._tag === "Success" ? result.value : undefined;
  };
  const askHatch = async (description: string) => {
    const installed = bots.find((bot) => bot.template === "hatch" && bot.archivedAt === null);
    const hatchId =
      installed?.id ??
      (
        (await settle(createBot({ template: "hatch", name: "Hatch" }))) as
          | { bot?: { id?: BotId } }
          | undefined
      )?.bot?.id;
    const projectId = installed?.assignedProjectIds[0] ?? projectChoices[0]?.id;
    if (hatchId === undefined) return;
    if (projectId === undefined) throw new Error(gt("Add a project first, then ask Hatch."));
    const launched = (await settle(
      launchBotThread({ botId: hatchId, projectId, message: description }),
    )) as { threadId?: ThreadId } | undefined;
    if (launched?.threadId === undefined || primaryEnvironmentId === null) return;
    void router.navigate({
      to: "/$environmentId/$threadId",
      params: { environmentId: primaryEnvironmentId, threadId: launched.threadId },
    });
  };
  return (
    <BotEditorDialog
      browserProfiles={browserProfiles}
      connectedApps={botConnectedApps.map((app) => ({
        id: app.id,
        name: app.name,
        description: app.description,
        status: app.status,
      }))}
      mode="create"
      onClose={onClose}
      onCreateBrowserProfile={createBrowserProfileForBot}
      onAskHatch={askHatch}
      onSubmit={async (input: BotCreateInput | BotUpdateInput) => {
        if ("id" in input) return;
        const result = await createBot(input);
        if (result._tag === "Failure") {
          throw squashAtomCommandFailure(result);
        }
        if (result._tag !== "Success") return;
        const created = (result.value as { bot?: { id?: string } } | undefined)?.bot;
        if (created?.id !== undefined) {
          void router.navigate({ to: "/bots/$botId", params: { botId: created.id } });
        }
      }}
      open={open}
      projects={projectChoices}
    />
  );
}
