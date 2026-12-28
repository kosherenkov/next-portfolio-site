"use client";

import { useSyncExternalStore } from "react";

const isDarkNow = () => document.documentElement.dataset.theme !== "light";

function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["data-theme"],
  });
  return () => observer.disconnect();
}

export default function ThemeSwitch() {
  const isDark = useSyncExternalStore(subscribe, isDarkNow, () => true);

  const toggle = () => {
    const theme = isDark ? "light" : "dark";
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem("theme", theme);
    } catch {
      // Storage is blocked: the choice lasts until the page is closed.
    }
  };

  return (
    <button
      type="button"
      className="pf-switch ui"
      role="switch"
      aria-checked={isDark}
      onClick={toggle}
    >
      <i />
      <span>Dark mode</span>
    </button>
  );
}
