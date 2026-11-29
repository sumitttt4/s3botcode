#!/usr/bin/env node
// Builds the unsigned Windows x64 installer, then runs the fork's install/launch/uninstall smoke
// test on it (scripts/r3-release/windows.ts) without that fork's tags, feed or T3 Connect settings.
//   node scripts/product/windows-build-and-smoke.ts --version 0.1.0 --output-dir <new dir>
import * as NodeRuntime from "@effect/platform-node/NodeRuntime";
import * as NodeServices from "@effect/platform-node/NodeServices";
import { PRODUCT_ARTIFACT_PREFIX, PRODUCT_NAME } from "@t3tools/shared/branding";
import * as HostProcess from "@t3tools/shared/HostProcess";
import * as Console from "effect/Console";
import * as Effect from "effect/Effect";
import * as FileSystem from "effect/FileSystem";
import * as Layer from "effect/Layer";
import * as Option from "effect/Option";
import * as Path from "effect/Path";
import { Command, Flag } from "effect/cli";
import { FetchHttpClient } from "effect/http";

import { failure, formatJson, start, writeJson } from "../r3-update/io.ts";
import type { R3ReleasePlan } from "../r3-release/model.ts";
import { tool } from "../r3-release/source.ts";
import { windowsInstallerSmokeTest, windowsOutputProblem } from "../r3-release/windows.ts";
import { windowsBuildArgv } from "../r3-release/windowsIdentity.ts";

/** electron-builder's NSIS file name for `${PRODUCT_ARTIFACT_PREFIX}-${version}-${arch}.${ext}`. */
export const windowsInstallerName = (version: string) =>
  `${PRODUCT_ARTIFACT_PREFIX}-${version}-x64.exe`;

const SEMVER = /^(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)(?:-[0-9A-Za-z.-]+)?$/;

const cli = Command.make(
  "windows-build-and-smoke",
  {
    version: Flag.String("version").pipe(Flag.withDescription("App version, e.g. 0.1.0.")),
    output: Flag.String("output-dir").pipe(
      Flag.withDescription("New build directory, or an existing one with --skip-build."),
    ),
    scratch: Flag.String("scratch-dir").pipe(
      Flag.withDescription("Where the smoke test's temporary profile goes."),
      Flag.optional,
    ),
    skipBuild: Flag.Boolean("skip-build").pipe(
      Flag.withDefault(false),
      Flag.withDescription("Smoke-test an existing build output without building."),
    ),
  },
  (options) =>
    Effect.gen(function* () {
      const fs = yield* FileSystem.FileSystem;
      const path = yield* Path.Path;
      if (!SEMVER.test(options.version))
        return yield* failure("validate version", `${options.version} is not semver`);
      if ((yield* HostProcess.Platform) !== "win32" || (yield* HostProcess.Architecture) !== "x64")
        return yield* failure("build for Windows", "a Windows x64 host is required");

      const environment = yield* HostProcess.Environment;
      // The build must not pick up publishing or T3 Connect settings from the host.
      const env = Object.fromEntries(
        Object.entries(environment).filter(
          ([name]) =>
            !/^(?:GH_TOKEN|GITHUB_TOKEN|T3CODE_CLERK_|T3CODE_RELAY_|VITE_CLERK_|VITE_T3CODE_RELAY_)/i.test(
              name,
            ),
        ),
      );
      const root = yield* fs.realPath(yield* path.fromFileUrl(new URL("../..", import.meta.url)));
      const sourceCommit = yield* tool(env, root, "git", "rev-parse", "HEAD");
      const output = path.resolve(options.output);
      const plan = {
        version: options.version,
        windowsInstaller: windowsInstallerName(options.version),
      } as unknown as R3ReleasePlan;

      if (!options.skipBuild) {
        yield* fs.makeDirectory(output, { recursive: false });
        const builderHome = yield* fs.makeTempDirectory({ prefix: "app-windows-builder-home-" });
        yield* Console.log(`Building ${PRODUCT_NAME} ${options.version} for Windows x64`);
        const code = yield* Effect.scoped(
          start(yield* HostProcess.ExecutablePath, windowsBuildArgv(options.version, output), {
            cwd: root,
            env: {
              ...env,
              CI: "1",
              // The build's own gates run as the standard app, in a throwaway home.
              T3CODE_HOME: builderHome,
              T3CODE_APP_FLAVOR: "standard",
              T3CODE_DESKTOP_SKIP_BUILD: "false",
              T3CODE_DESKTOP_KEEP_STAGE: "false",
            },
            isolated: true,
            inherit: true,
          }).pipe(Effect.flatMap((child) => child.exitCode)),
        );
        if (Number(code) !== 0)
          return yield* failure("build the Windows installer", `exit ${String(code)}`);
      }

      const directory = yield* fs.realPath(output);
      const problem = windowsOutputProblem(yield* fs.readDirectory(directory), plan);
      if (problem) return yield* failure("verify Windows build output", problem);

      const scratch = path.resolve(
        Option.getOrElse(options.scratch, () => path.dirname(directory)),
      );
      const { report, error } = yield* windowsInstallerSmokeTest({
        installer: path.join(directory, plan.windowsInstaller),
        plan,
        sourceCommit,
        scratch,
        officialInstaller: undefined,
      }).pipe(
        Effect.provide(
          Layer.mergeAll(
            FetchHttpClient.layer,
            Layer.succeed(FetchHttpClient.RequestInit, { redirect: "error" }),
          ),
        ),
      );
      yield* writeJson(path.join(scratch, "windows-smoke.json"), report);

      const checks =
        (report as { checks?: ReadonlyArray<{ name: string; ok: boolean; detail: string }> })
          .checks ?? [];
      const summaryFile = environment.GITHUB_STEP_SUMMARY;
      if (summaryFile) {
        const lines = [
          `## ${PRODUCT_NAME} Windows x64 smoke test (${options.version})`,
          "",
          `Source: \`${sourceCommit}\``,
          "",
          "| Check | Result | Detail |",
          "| --- | --- | --- |",
          ...checks.map(
            (check) =>
              `| ${check.name} | ${check.ok ? "pass" : "**FAIL**"} | ${check.detail.replaceAll("|", "\\|").replaceAll("\n", " ")} |`,
          ),
          ...(error ? ["", "```", error.slice(-4000), "```"] : []),
          "",
        ];
        yield* fs.writeFileString(summaryFile, lines.join("\n"), { flag: "a" });
      }
      if (error) return yield* failure("smoke test the Windows installer", error);
      return yield* Console.log(
        formatJson({ phase: "verified", platform: "windows", sourceCommit, output: directory }),
      );
    }),
);

if (import.meta.main) {
  Command.run(cli, { version: "1.0.0" }).pipe(
    Effect.provide(NodeServices.layer),
    NodeRuntime.runMain,
  );
}
