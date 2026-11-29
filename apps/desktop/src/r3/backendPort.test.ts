import { PRODUCT_DESKTOP_BACKEND_PORT } from "@t3tools/shared/branding";
import { describe, expect, it } from "vite-plus/test";

import { desktopBackendStartPort } from "./backendPort.ts";

describe("desktopBackendStartPort", () => {
  it("keeps this app off T3 Code's and R3 Code's default ports", () => {
    expect(desktopBackendStartPort("standard", 3773)).toBe(3773);
    expect(desktopBackendStartPort("r3", 3773)).toBe(PRODUCT_DESKTOP_BACKEND_PORT);
    expect(PRODUCT_DESKTOP_BACKEND_PORT).not.toBe(3773);
    expect(PRODUCT_DESKTOP_BACKEND_PORT).not.toBe(3774);
  });
});
