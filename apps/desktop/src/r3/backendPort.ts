import { PRODUCT_DESKTOP_BACKEND_PORT } from "@t3tools/shared/branding";

import type { DesktopAppFlavor } from "../app/DesktopStatePaths.ts";

/**
 * Where the desktop backend's free-port scan starts. T3 Code scans from its default port (3773)
 * and R3 Code from 3774, so this app starts at PRODUCT_DESKTOP_BACKEND_PORT: it never holds the
 * port either of them needs when it next starts.
 */
export const desktopBackendStartPort = (flavor: DesktopAppFlavor, defaultPort: number) =>
  flavor === "r3" ? PRODUCT_DESKTOP_BACKEND_PORT : defaultPort;
