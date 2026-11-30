import * as Electron from "electron";
import { msg } from "gt-i18n";

import { m } from "../i18n/messages.ts";

/**
 * On Windows, closing the window hides S3botcode to the notification area instead of quitting, so
 * bots and routines keep running. Quit lives in the tray menu.
 */
let tray: Electron.Tray | undefined;
let toldUser = false;

export function hideToTray(input: {
  readonly window: Electron.BrowserWindow;
  readonly icon: string;
  readonly name: string;
  readonly onOpen: () => void;
  readonly onQuit: () => void;
}): void {
  if (tray === undefined || tray.isDestroyed()) {
    tray = new Electron.Tray(input.icon);
    tray.setToolTip(input.name);
    tray.setContextMenu(
      Electron.Menu.buildFromTemplate([
        { label: m(msg("Open {name}"), { name: input.name }), click: input.onOpen },
        { type: "separator" },
        { label: m(msg("Quit {name}"), { name: input.name }), click: input.onQuit },
      ]),
    );
    tray.on("click", input.onOpen);
  }
  input.window.hide();
  if (toldUser) return;
  toldUser = true;
  tray.displayBalloon({
    iconType: "info",
    title: m(msg("{name} is still running"), { name: input.name }),
    content: m(
      msg("Your bots and routines keep working. Open it again from here, or choose Quit."),
    ),
  });
}
