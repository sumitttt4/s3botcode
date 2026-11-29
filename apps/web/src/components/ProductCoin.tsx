import type { SVGProps } from "react";

/**
 * The placeholder app mark: a monogram coin in the accent colour. Original artwork, drawn to match
 * assets/product/icon.png (scripts/product/make-placeholder-icons.py). Decorative: the product
 * name always sits next to it.
 */
export function ProductCoin(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" focusable="false" {...props}>
      <circle cx="16" cy="16" r="15" fill="var(--color-blue-500)" />
      <path
        fill="var(--color-white)"
        fillRule="evenodd"
        d="M11.5 8.3h7a4.8 4.8 0 0 1 0 9.6h-3.2v4.6a1.9 1.9 0 0 1-3.8 0V10.2a1.9 1.9 0 0 1 0-1.9Zm3.8 3.6v2.4h3.2a1.2 1.2 0 0 0 0-2.4Z"
      />
    </svg>
  );
}
