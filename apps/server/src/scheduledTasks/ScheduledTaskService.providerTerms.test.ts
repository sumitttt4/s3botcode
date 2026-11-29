import * as NodeCrypto from "@effect/platform-node/NodeCrypto";
import { expect, it } from "@effect/vitest";
import { ScheduledTaskUpsertInput, type ServerProvider } from "@t3tools/contracts";
import * as Effect from "effect/Effect";
import * as Layer from "effect/Layer";
import * as Ref from "effect/Ref";
import * as Schema from "effect/Schema";
import * as TestClock from "effect/testing/TestClock";

import * as ThreadLaunchService from "../orchestration-v2/ThreadLaunchService.ts";
import * as ThreadManagementService from "../orchestration-v2/ThreadManagementService.ts";
import * as SqlitePersistence from "../persistence/Sqlite.ts";
import * as ManagedPolicy from "../policy/ManagedPolicy.ts";
import * as ManagedProjectFolders from "../project/ManagedProjectFolders.ts";
import * as ProviderRegistry from "../provider/ProviderRegistry.ts";
import * as Scheduler from "../scheduling/Scheduler.ts";
import * as SecretRequests from "../secrets/SecretRequests.ts";
import * as ScheduledTaskService from "./ScheduledTaskService.ts";

const decodeUpsertInput = Schema.decodeUnknownEffect(ScheduledTaskUpsertInput);

const provider = (instanceId: string, driver: string, authType?: string) =>
  ({
    instanceId,
    driver,
    enabled: true,
    status: "ready",
    auth: { status: "authenticated", ...(authType === undefined ? {} : { type: authType }) },
    models: [],
  }) as unknown as ServerProvider;

const routes = {
  "Claude subscription login": {
    provider: provider("claudeAgent", "claudeAgent", "max"),
    launches: 0,
    error: /^Not run: this provider's terms do not allow this sign-in/,
  },
  "Claude API key (unattended use not confirmed)": {
    provider: provider("claudeAgent", "claudeAgent", "apiKey"),
    launches: 0,
    error: /^Not run: this provider's terms do not confirm that runs with nobody watching/,
  },
  "a provider that is not available": {
    provider: undefined,
    launches: 0,
    error: /^This routine's provider is not available/,
  },
  "the built-in Replay test provider": {
    provider: provider("devReplay", "acpRegistry"),
    launches: 1,
    error: null,
  },
};

it.effect.each(Object.entries(routes))("a due schedule on %s", ([, route]) =>
  Effect.gen(function* () {
    yield* TestClock.setTime(Date.parse("2026-07-01T09:00:00.000Z"));
    const launches = yield* Ref.make(0);
    const runDueWork = yield* Ref.make<Effect.Effect<void>>(Effect.void);
    const instanceId = route.provider?.instanceId ?? "missing";
    const dependencies = Layer.mergeAll(
      NodeCrypto.layer,
      ManagedPolicy.layerTest(),
      Layer.mock(Scheduler.Scheduler)({
        register: (name, work) =>
          name !== "scheduled-tasks"
            ? Effect.void
            : Effect.context<Effect.Services<typeof work>>().pipe(
                Effect.flatMap((context) =>
                  Ref.set(runDueWork, work.pipe(Effect.provideContext(context), Effect.ignore)),
                ),
              ),
      }),
      Layer.mock(ThreadLaunchService.ThreadLaunchService)({
        launch: () =>
          Ref.update(launches, (count) => count + 1).pipe(
            Effect.as({ threadId: "thread-routine", resumed: false } as never),
          ),
      }),
      Layer.mock(ManagedProjectFolders.ManagedProjectFolders)({
        namedProjectsRoot: "/projects",
        isScratchProject: () => Effect.succeed(false),
      }),
      Layer.mock(ThreadManagementService.ThreadManagementService)({}),
      Layer.mock(SecretRequests.SecretRequests)({}),
      Layer.mock(ProviderRegistry.ProviderRegistry)({
        getProviders: Effect.succeed(route.provider === undefined ? [] : [route.provider]),
      }),
    );
    yield* Effect.gen(function* () {
      const service = yield* ScheduledTaskService.ScheduledTaskService;
      yield* service.upsert(
        yield* decodeUpsertInput({
          title: "Morning check",
          prompt: "Check the open pull requests.",
          enabled: true,
          schedule: { type: "interval", everyMs: 60_000 },
          projectId: "project-routine",
          workspaceStrategy: { type: "root" },
          modelSelection: { instanceId, model: "model" },
          runtimeMode: "approval-required",
          interactionMode: "default",
        }),
      );
      yield* TestClock.adjust("61 seconds");
      yield* Effect.flatten(Ref.get(runDueWork));

      expect(yield* Ref.get(launches)).toBe(route.launches);
      const [task] = (yield* service.list()).tasks;
      if (route.error === null) {
        expect(task?.lastRunError ?? null).toBeNull();
      } else {
        expect(task?.lastRunStatus).toBe("failed");
        expect(task?.lastRunError).toMatch(route.error);
        expect(task?.lastRunError).toContain("Nothing else was used in its place.");
        // A blocked run still moves the schedule on instead of retrying every poll.
        expect(Date.parse(task?.nextRunAt ?? "")).toBeGreaterThan(
          Date.parse("2026-07-01T09:01:01.000Z"),
        );
      }
    }).pipe(Effect.provide(ScheduledTaskService.layer.pipe(Layer.provide(dependencies))));
  }).pipe(Effect.provide(SqlitePersistence.layerMemory)),
);
