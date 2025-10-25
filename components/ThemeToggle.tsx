"use client";

import { useEffect, useState } from "react";
import { ThemeMode, useTheme, applyTheme } from "@/store/theme";

const STORAGE_KEY = "theme-preference";


export default function ThemeToggle() {
  const [mounted, setMounted] = useState(false);
  const theme = useTheme((s) => s.theme);
  const setTheme = useTheme((s) => s.setTheme);

  useEffect(() => {
    const mountedTimer = setTimeout(() => setMounted(true), 0);

    try {
      const stored = localStorage.getItem(STORAGE_KEY) as ThemeMode | null;
      let desired: ThemeMode = "light";
      if (stored === "dark" || stored === "light") {
        desired = stored;
      } else {
        const prefersDark = typeof window !== "undefined" && window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
        desired = prefersDark ? "dark" : "light";
      }

      applyTheme(desired);
      const store = useTheme.getState();
      if (store.theme !== desired) store.setTheme(desired);
    } catch {
      applyTheme("light");
    }

    return () => clearTimeout(mountedTimer);
  }, []);

  function toggle() {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
  }

  if (!mounted) return null;

  return (
    <button
      onClick={toggle}
      aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
      title={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
      className="ml-3 inline-flex h-9 w-9 items-center justify-center rounded-full border border-transparent bg-white/80 p-1 text-zinc-700 shadow-sm transition hover:bg-zinc-100 dark:bg-black/60 dark:text-zinc-200 dark:hover:bg-zinc-800"
    >
      {theme === "dark" ? (
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" className="h-5 w-5">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 3v1m0 16v1m8.66-11H21M3 12H2.34M18.36 18.36l-.7.7M5.34 5.34l-.7.7M18.36 5.64l-.7-.7M5.34 18.66l-.7-.7M12 5a7 7 0 000 14 7 7 0 000-14z" />
        </svg>
      ) : (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
          <path d="M21.64 13a9 9 0 11-10.6-10.6 7 7 0 0010.6 10.6z" />
        </svg>
      )}
    </button>
  );
}
