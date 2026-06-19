"use client";

import { useEffect, useState } from "react";
import { SunIcon, MoonIcon } from "./ui/icons";

/** Light/dark toggle. Persists to localStorage; default is dark. */
export default function ThemeToggle() {
  const [light, setLight] = useState(false);

  useEffect(() => {
    setLight(document.documentElement.classList.contains("light"));
  }, []);

  const toggle = () => {
    const next = !light;
    setLight(next);
    document.documentElement.classList.toggle("light", next);
    try {
      localStorage.setItem("nickland-theme", next ? "light" : "dark");
    } catch {
      // ignore storage failures
    }
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={light ? "Switch to dark mode" : "Switch to light mode"}
      className="rounded-lg p-2 text-muted hover:bg-white/5 hover:text-slate-100 transition"
    >
      {light ? <MoonIcon /> : <SunIcon />}
    </button>
  );
}
