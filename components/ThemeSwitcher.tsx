"use client";

import { useEffect, useState } from "react";

type Mode = "dark" | "light";
type Accent = "gold" | "emerald" | "sapphire";

const ACCENTS: { id: Accent; label: string; swatch: string }[] = [
  { id: "gold", label: "Gold", swatch: "#d4a24c" },
  { id: "emerald", label: "Emerald", swatch: "#10b981" },
  { id: "sapphire", label: "Sapphire", swatch: "#4f7cf7" },
];

const LS_MODE = "sr-mode";
const LS_ACCENT = "sr-accent";

export default function ThemeSwitcher() {
  const [mode, setMode] = useState<Mode>("dark");
  const [accent, setAccent] = useState<Accent>("gold");
  const [open, setOpen] = useState(false);
  // Render the control only after mount so the saved values (read from
  // localStorage) match what the pre-paint script already applied.
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    try {
      /* eslint-disable react-hooks/set-state-in-effect -- initial values
         must come from localStorage, which is only available client-side */
      setMode((localStorage.getItem(LS_MODE) as Mode) || "dark");
      setAccent((localStorage.getItem(LS_ACCENT) as Accent) || "gold");
      /* eslint-enable react-hooks/set-state-in-effect */
    } catch {}
    setMounted(true);
  }, []);

  const applyMode = (m: Mode) => {
    setMode(m);
    document.documentElement.dataset.mode = m;
    try {
      localStorage.setItem(LS_MODE, m);
    } catch {}
  };

  const applyAccent = (a: Accent) => {
    setAccent(a);
    /* eslint-disable-next-line react-hooks/immutability -- theme switching
       is exactly the DOM mutation case this rule doesn't model */
    document.documentElement.dataset.accent = a;
    try {
      localStorage.setItem(LS_ACCENT, a);
    } catch {}
  };

  if (!mounted) return null;

  return (
    <div className="fixed bottom-6 left-6 z-50 flex flex-col items-start gap-3">
      {open && (
        <div className="flex items-center gap-2 rounded-full border border-white/10 bg-surface/95 px-3 py-2 shadow-2xl backdrop-blur">
          {ACCENTS.map((a) => (
            <button
              key={a.id}
              onClick={() => applyAccent(a.id)}
              title={a.label}
              aria-label={`${a.label} theme`}
              className={`h-6 w-6 rounded-full border-2 transition ${
                accent === a.id ? "border-ink scale-110" : "border-transparent hover:scale-105"
              }`}
              style={{ backgroundColor: a.swatch }}
            />
          ))}
        </div>
      )}

      <div className="flex gap-2">
        <button
          onClick={() => setOpen((o) => !o)}
          aria-label="Color theme badlein"
          title="Color theme"
          className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-surface/95 text-lg shadow-2xl backdrop-blur transition hover:border-gold"
        >
          🎨
        </button>
        <button
          onClick={() => applyMode(mode === "dark" ? "light" : "dark")}
          aria-label={mode === "dark" ? "Light mode" : "Dark mode"}
          title={mode === "dark" ? "Light mode" : "Dark mode"}
          className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-surface/95 text-lg shadow-2xl backdrop-blur transition hover:border-gold"
        >
          {mode === "dark" ? "☀️" : "🌙"}
        </button>
      </div>
    </div>
  );
}
