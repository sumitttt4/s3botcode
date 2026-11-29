import { lazy, Suspense } from "react";

import { useBackdrop } from "./backdropSetting";

const ShaderBackdrop = lazy(() =>
  import("./AppBackdrop").then((module) => ({ default: module.AppBackdrop })),
);

/** The chosen background; the shader library loads only when one is shown. */
export function AppBackdrop() {
  const [backdrop] = useBackdrop();
  if (backdrop === "none") return null;
  return (
    <Suspense fallback={null}>
      <ShaderBackdrop backdrop={backdrop} />
    </Suspense>
  );
}
