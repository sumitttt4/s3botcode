import { Dithering, DotGrid, GrainGradient, PaperTexture } from "@paper-design/shaders-react";
import { useLayoutEffect } from "react";

import { useTheme } from "~/hooks/useTheme";

import type { Backdrop } from "./backdropSetting";

/** A CSS color as `rgba(...)`, so every theme's palette (oklch included) reaches the shader. */
function rgba(color: string, alpha = 1): string {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 1;
  const context = canvas.getContext("2d");
  if (context === null) return `rgba(0, 0, 0, ${alpha})`;
  context.fillStyle = color;
  context.fillRect(0, 0, 1, 1);
  const [red, green, blue] = context.getImageData(0, 0, 1, 1).data;
  return `rgba(${red}, ${green}, ${blue}, ${alpha})`;
}

function readPalette() {
  const styles = getComputedStyle(document.documentElement);
  return {
    background: rgba(styles.getPropertyValue("--background").trim() || "#fff"),
    ink: styles.getPropertyValue("--foreground").trim() || "#000",
  };
}

/**
 * Draws the chosen background once, behind the main area. Every shader runs at speed 0, so it
 * renders a still frame and stops; it redraws only when the window or the theme changes.
 */
export function AppBackdrop({ backdrop }: { readonly backdrop: Exclude<Backdrop, "none"> }) {
  const { resolvedTheme } = useTheme();
  // Read in render: the theme has already written its colors to the document when it changes.
  const palette = readPalette();

  // oxlint-disable-next-line t3code/no-unreasoned-state-sync -- marks the document so the main area goes clear while a background shows
  useLayoutEffect(() => {
    document.documentElement.setAttribute("data-backdrop", backdrop);
    return () => document.documentElement.removeAttribute("data-backdrop");
  }, [backdrop]);

  const dark = resolvedTheme === "dark";
  const faint = (alpha: number) => rgba(palette.ink, alpha);
  const fill = { width: "100%", height: "100%" } as const;
  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-0 [&>*]:size-full"
      data-backdrop-layer={backdrop}
    >
      {backdrop === "paper" ? (
        <PaperTexture
          colorBack={palette.background}
          colorPaper={palette.background}
          colorShadow={faint(dark ? 0.35 : 0.22)}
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
      ) : backdrop === "dither" ? (
        <Dithering
          colorBack={palette.background}
          colorFront={faint(dark ? 0.09 : 0.13)}
          shape="warp"
          type="8x8"
          size={2}
          scale={1.4}
          speed={0}
          style={fill}
        />
      ) : backdrop === "dots" ? (
        <DotGrid
          colorBack={palette.background}
          colorFill={faint(dark ? 0.22 : 0.16)}
          colorStroke={faint(0)}
          size={1.4}
          gapX={22}
          gapY={22}
          strokeWidth={0}
          sizeRange={0}
          opacityRange={0}
          shape="circle"
          style={fill}
        />
      ) : (
        <GrainGradient
          colorBack={palette.background}
          colors={[faint(dark ? 0.14 : 0.08), faint(dark ? 0.06 : 0.04)]}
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
