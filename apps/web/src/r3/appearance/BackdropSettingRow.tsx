import { msg, useGT, useMessages } from "gt-react";

import { SettingsRow } from "~/components/settings/settingsLayout";
import { Toggle, ToggleGroup } from "~/components/ui/toggle-group";

import { BACKDROPS, type Backdrop, useBackdrop } from "./backdropSetting";

const LABELS = {
  none: msg("None", { $context: "background" }),
  paper: msg("Paper", { $context: "background" }),
  dither: msg("Dither", { $context: "background" }),
  dots: msg("Dots", { $context: "background" }),
  grain: msg("Grain", { $context: "background" }),
} as const satisfies Record<Backdrop, string>;

/** Settings > Appearance: the texture drawn behind the main area, on this device. */
export function BackdropSettingRow(props: { readonly id: string; readonly title: string }) {
  const gt = useGT();
  const m = useMessages();
  const [backdrop, setBackdrop] = useBackdrop();
  return (
    <SettingsRow
      devicePreference
      description={gt(
        "A quiet texture behind your chats, in your theme's colors. Text, cards and the sidebar stay solid.",
      )}
      id={props.id}
      title={props.title}
      control={
        <ToggleGroup
          aria-label={props.title}
          onValueChange={(value) => {
            const next = BACKDROPS.find((candidate) => candidate === value[0]);
            if (next !== undefined) setBackdrop(next);
          }}
          value={[backdrop]}
          variant="segmented"
        >
          {BACKDROPS.map((value) => (
            <Toggle key={value} value={value}>
              {m(LABELS[value])}
            </Toggle>
          ))}
        </ToggleGroup>
      }
    />
  );
}
