import type { BotId } from "@t3tools/contracts";
import { create } from "zustand";

import type { BotShowMeRecordingState } from "./BotWorkspaceRightPanel";

interface BotRecording {
  readonly state: BotShowMeRecordingState;
  readonly tabId: string | null;
  /** The bot page shows its browser tab beside the chat. */
  readonly browserOpen: boolean;
}

const IDLE: BotRecording = { state: { status: "idle" }, tabId: null, browserOpen: false };

/**
 * The bot page's browser and Show me recording. A recording outlives the bot page: the user demonstrates in the main thread's browser panel and
 * comes back here to stop it. Held in memory only; a reload shows the recording as idle.
 */
export const useBotRecordingStore = create<{
  readonly byBot: Readonly<Record<string, BotRecording>>;
  readonly set: (botId: BotId, patch: Partial<BotRecording>) => void;
}>((set) => ({
  byBot: {},
  set: (botId, patch) =>
    set((current) => ({
      byBot: { ...current.byBot, [botId]: { ...(current.byBot[botId] ?? IDLE), ...patch } },
    })),
}));

export const useBotRecording = (botId: BotId) =>
  useBotRecordingStore((store) => store.byBot[botId] ?? IDLE);
