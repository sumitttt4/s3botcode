/**
 * The product's identity: rename the app here. Also update assets/product/ and apps/web/public/
 * (icons, manifest name), which cannot import this. UI copy saying "T3 Code" is renamed at build
 * time (scripts/lib/product-name-plugin.ts). The internal "r3" flavor key is not user-visible.
 */

/** Shown in window titles, the installer, menus and the UI. */
export const PRODUCT_NAME = "S3botcode";
/** Lowercase, no spaces: install folder, executable, URL protocol, cache folder names. */
export const PRODUCT_SLUG = "s3botcode";
/** Used as the file-name prefix of built installers, e.g. `S3botcode-0.1.0-x64.exe`. */
export const PRODUCT_ARTIFACT_PREFIX = "S3botcode";
/** Reverse-DNS application id (Windows AppUserModelID, macOS bundle id, Linux WM class). */
export const PRODUCT_APP_ID = "app.s3botcode.desktop";
/**
 * electron-builder's NSIS GUID for PRODUCT_APP_ID (UUID v5 in electron-builder's namespace
 * 50e065bc-3134-11e6-9bab-38c9862bdaf3). Pinned so the uninstall key never collides with
 * T3 Code's or R3 Code's. Recompute when PRODUCT_APP_ID changes.
 */
export const PRODUCT_WINDOWS_NSIS_GUID = "996bd044-7070-518c-8736-6060e1e35f34";
/** Data folder under the user's home directory, separate from `~/.t3` and `~/.r3-code`. */
export const PRODUCT_HOME_DIR_NAME = ".s3botcode";
/**
 * Where the desktop backend's free-port scan starts. T3 Code uses 3773 and R3 Code 3774, so this
 * app starts at 3775 and never takes the port either of them needs when it next starts.
 */
export const PRODUCT_DESKTOP_BACKEND_PORT = 3775;
/** Shown as the maintainer of Linux packages and the publisher of Windows installers. */
export const PRODUCT_PUBLISHER = "S3botcode contributors";
/** Project homepage. */
export const PRODUCT_HOMEPAGE = "https://github.com/sumitttt4/s3botcode";
/** Where users fetch new builds by hand. There is no auto-update feed. */
export const PRODUCT_RELEASES_URL = "https://github.com/sumitttt4/s3botcode/releases";

/** The hosted web interface: a static copy that pairs with an S3botcode server you run. */
export const PRODUCT_HOSTED_APP_URL = "https://s3botcode-app.sumit4.workers.dev";
/** This app never updates itself. Do not point a feed at T3's or R3's releases. */
export const PRODUCT_AUTO_UPDATE_ENABLED = false;

/**
 * Product analytics. The upstream server sends usage events to T3 Tools' ingest endpoint by
 * default; this app sends nothing anywhere unless this is turned on with an endpoint of its own.
 */
export const PRODUCT_TELEMETRY_ENABLED = false;

/** Plain-text factual attribution required by the upstream trademark policy. */
export const PRODUCT_UPSTREAM_ATTRIBUTION =
  "An unofficial fork based on the T3 Code source code. Not affiliated with, endorsed by, or maintained by T3 Tools, Inc.";

/** Always the newest release's installer: the release workflow uploads it under this fixed name. */
export const PRODUCT_DOWNLOAD_URL = `${PRODUCT_RELEASES_URL}/latest/download/S3botcode-Setup-x64.exe`;
