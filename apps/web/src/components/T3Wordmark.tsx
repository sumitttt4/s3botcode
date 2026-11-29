import type { SVGProps } from "react";

import { ProductCoin } from "./ProductCoin";

/**
 * Upstream's T3 wordmark slot. This app does not use T3 Tools' marks (TRADEMARK.md), so every
 * caller gets the product's own mark; the export name stays to keep upstream merges clean.
 */
export function T3Wordmark(props: SVGProps<SVGSVGElement>) {
  return <ProductCoin {...props} />;
}
