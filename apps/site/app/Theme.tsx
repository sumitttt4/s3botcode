"use client";

import { useSyncExternalStore } from "react";

const DARK = "(prefers-color-scheme: dark)";
const KEY = "s3botcode-theme";
const EVENT = "s3botcode-theme";

function subscribe(onChange: () => void) {
  const query = matchMedia(DARK);
  query.addEventListener("change", onChange);
  window.addEventListener(EVENT, onChange);
  return () => {
    query.removeEventListener("change", onChange);
    window.removeEventListener(EVENT, onChange);
  };
}

function readDark() {
  const chosen = document.documentElement.dataset.theme;
  return chosen ? chosen === "dark" : matchMedia(DARK).matches;
}

/** Whether the page is dark: the visitor's choice, else the system's. Null before hydration. */
export function useIsDark() {
  return useSyncExternalStore(subscribe, readDark, () => null);
}

/** Runs before first paint so a saved choice never flashes the other theme. */
export const themeBootScript = `try{var t=localStorage.getItem("${KEY}");if(t==="light"||t==="dark")document.documentElement.dataset.theme=t}catch(e){}`;

export function ThemeToggle() {
  const dark = useIsDark();
  const next = dark ? "light" : "dark";
  return (
    <button
      type="button"
      className="theme-toggle"
      aria-label={`Switch to ${next} mode`}
      onClick={() => {
        document.documentElement.dataset.theme = next;
        try {
          localStorage.setItem(KEY, next);
        } catch {}
        window.dispatchEvent(new Event(EVENT));
      }}
    >
      <svg viewBox="0 0 24 24" aria-hidden="true">
        {dark === false ? (
          <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z" />
        ) : (
          <>
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
          </>
        )}
      </svg>
    </button>
  );
}

export function ThemedShot({ alt }: { alt: string }) {
  return (
    <>
      <img
        className="shot shot-light"
        src="/images/screenshot-light.webp"
        width={1600}
        height={1000}
        alt={alt}
      />
      <img
        className="shot shot-dark"
        src="/images/screenshot-dark.webp"
        width={1600}
        height={1000}
        alt={alt}
      />
    </>
  );
}
