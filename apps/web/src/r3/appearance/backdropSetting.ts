import * as Schema from "effect/Schema";

import { useLocalStorage } from "~/hooks/useLocalStorage";

export const BACKDROPS = ["none", "paper", "dither", "dots", "grain"] as const;
export type Backdrop = (typeof BACKDROPS)[number];

const BACKDROP_STORAGE_KEY = "productname:backdrop";
const BackdropSchema = Schema.Literals(BACKDROPS);

/** The background drawn behind the main area, kept per device. */
export function useBackdrop() {
  return useLocalStorage<Backdrop, Backdrop>(BACKDROP_STORAGE_KEY, "paper", BackdropSchema);
}
