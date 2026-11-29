import { PRODUCT_NAME, PRODUCT_RELEASES_URL } from "@t3tools/shared/branding";
import { isR3UpdatePlatform } from "@t3tools/shared/r3ReleaseFeed";

export const R3_RELEASES_PAGE = PRODUCT_RELEASES_URL;

/**
 * Why a build on `platform` never updates itself, or null where a feed updates it. Such a build
 * ships no feed and never reads one, so it can never follow T3 Code's or R3 Code's.
 */
export const r3UpdatesUnavailableReason = (platform: NodeJS.Platform) =>
  isR3UpdatePlatform(platform)
    ? null
    : `${PRODUCT_NAME} doesn't update itself yet. Download new versions from ${R3_RELEASES_PAGE}.`;
