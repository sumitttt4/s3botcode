import {
  PRODUCT_DESKTOP_BACKEND_PORT,
  PRODUCT_NAME,
  PRODUCT_SLUG,
  PRODUCT_WINDOWS_NSIS_GUID,
} from "@t3tools/shared/branding";

/**
 * electron-builder names a per-user NSIS install folder after the package name, not the product:
 * both apps would otherwise install into `Programs\t3code`, and the uninstall key, install key and
 * Start-menu entry follow the GUID it derives from the appId. R3 pins its own of each.
 */
export const R3_WINDOWS_PACKAGE_NAME = PRODUCT_SLUG;
/** UUID v5 of PRODUCT_APP_ID in electron-builder's namespace, which it would derive anyway. */
export const R3_WINDOWS_NSIS_GUID = PRODUCT_WINDOWS_NSIS_GUID;
/** What electron-builder derives from R3 Code's `com.rohit3a.r3code`; never ours. */
export const R3_CODE_WINDOWS_NSIS_GUID = "4880d057-9341-5b9f-9091-3a39e9d5ed7f";
/** What electron-builder derives from official T3 Code's `com.t3tools.t3code`. */
export const T3_WINDOWS_NSIS_GUID = "e9197887-efb3-55e0-985e-d6d3b5dd594a";
export const R3_WINDOWS_PRODUCT_NAME = PRODUCT_NAME;
/** The port this app's desktop backend scans from (T3 Code uses 3773, R3 Code 3774). */
export const R3_WINDOWS_BACKEND_PORT = PRODUCT_DESKTOP_BACKEND_PORT;

/**
 * R3's own install folder and NSIS GUID, and no differential-update blockmap, since the preview
 * never updates itself. No server compile cache either: upstream cross-builds Windows, so its
 * installers never carry one, and a Windows host's ~37 cache files break the 80-file payload limit.
 */
export const r3WindowsBuildConfig = (nsis: unknown) => ({
  afterPack: null,
  extraMetadata: { name: R3_WINDOWS_PACKAGE_NAME },
  nsis: {
    ...(typeof nsis === "object" && nsis !== null ? nsis : {}),
    guid: R3_WINDOWS_NSIS_GUID,
    differentialPackage: false,
  },
});

export const windowsBuildArgv = (version: string, output: string) => [
  "scripts/build-desktop-artifact.ts",
  "--platform",
  "win",
  "--target",
  "nsis",
  "--arch",
  "x64",
  "--flavor",
  "r3",
  "--build-version",
  version,
  "--output-dir",
  output,
];
