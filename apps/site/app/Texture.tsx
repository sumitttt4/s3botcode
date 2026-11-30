"use client";

import { Dithering, DotGrid, GrainGradient, PaperTexture } from "@paper-design/shaders-react";
import { useSyncExternalStore } from "react";

export type TextureKind = "paper" | "dither" | "dots" | "grain";

const DARK = "(prefers-color-scheme: dark)";

function subscribe(onChange: () => void) {
  const query = matchMedia(DARK);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

/** The page's colours as rgba, read after the colour scheme resolves. Null before hydration. */
function usePalette() {
  const dark = useSyncExternalStore(
    subscribe,
    () => matchMedia(DARK).matches,
    () => null,
  );
  if (dark === null) return null;
  const ink = dark ? [245, 245, 245] : [10, 10, 10];
  return {
    background: dark ? "rgba(0, 0, 0, 1)" : "rgba(255, 255, 255, 1)",
    faint: (alpha: number) => `rgba(${ink.join(", ")}, ${alpha})`,
    dark,
  };
}

/**
 * The same still shaders as the app's backgrounds: every one runs at speed 0, so it draws a
 * single frame and stops.
 */
export function Texture({ kind, className }: { kind: TextureKind; className?: string }) {
  const palette = usePalette();
  if (palette === null) return <div aria-hidden className={className} />;
  const { background, faint, dark } = palette;
  const fill = { width: "100%", height: "100%" } as const;
  return (
    <div aria-hidden className={className}>
      {kind === "paper" ? (
        <PaperTexture
          colorBack={background}
          colorPaper={background}
          colorShadow={faint(dark ? 0.35 : 0.2)}
          roughness={0.3}
          fiber={0.25}
          crumples={0.15}
          wrinkles={0}
          folds={0}
          drops={0}
          seed={7}
          speed={0}
          fit="cover"
          style={fill}
        />
      ) : kind === "dither" ? (
        <Dithering
          colorBack={background}
          colorFront={faint(dark ? 0.16 : 0.14)}
          shape="warp"
          type="8x8"
          size={3}
          scale={1.2}
          speed={0}
          style={fill}
        />
      ) : kind === "dots" ? (
        <DotGrid
          colorBack={background}
          colorFill={faint(dark ? 0.3 : 0.22)}
          colorStroke={faint(0)}
          size={1.6}
          gapX={16}
          gapY={16}
          strokeWidth={0}
          sizeRange={0}
          opacityRange={0}
          shape="circle"
          style={fill}
        />
      ) : (
        <GrainGradient
          colorBack={background}
          colors={[faint(dark ? 0.2 : 0.12), faint(dark ? 0.08 : 0.05)]}
          softness={0.9}
          intensity={0.3}
          noise={0.35}
          shape="corners"
          speed={0}
          style={fill}
        />
      )}
    </div>
  );
}
