"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Dev helper: try the primary palettes defined in globals.css live.
 * Once a favourite is picked, bake it into `:root`/`.dark` and delete
 * this component together with the `[data-palette]` CSS blocks.
 */
const palettes = [
  { id: "teal", swatch: "#2dd4bf" },
  { id: "violet", swatch: "#a78bfa" },
  { id: "blue", swatch: "#60a5fa" },
  { id: "emerald", swatch: "#34d399" },
  { id: "amber", swatch: "#fbbf24" },
  { id: "rose", swatch: "#fb7185" },
] as const;

type PaletteId = (typeof palettes)[number]["id"];

const STORAGE_KEY = "cobweb-palette";

function applyPalette(id: PaletteId) {
  if (id === "teal") delete document.documentElement.dataset.palette;
  else document.documentElement.dataset.palette = id;
}

export function PaletteSwitcher() {
  const [active, setActive] = React.useState<PaletteId>("teal");

  React.useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY) as PaletteId | null;
    if (saved && palettes.some((p) => p.id === saved)) {
      setActive(saved);
      applyPalette(saved);
    }
  }, []);

  const pick = (id: PaletteId) => {
    setActive(id);
    localStorage.setItem(STORAGE_KEY, id);
    applyPalette(id);
  };

  return (
    <div className="fixed right-5 bottom-5 z-50 flex items-center gap-2 rounded-full border border-border/60 bg-card/85 p-2 shadow-lg shadow-black/25 backdrop-blur-md">
      {palettes.map((p) => (
        <button
          key={p.id}
          type="button"
          title={p.id}
          aria-label={`Palette ${p.id}`}
          aria-pressed={active === p.id}
          onClick={() => pick(p.id)}
          style={{ backgroundColor: p.swatch }}
          className={cn(
            "size-5 cursor-pointer rounded-full border border-white/20 transition-transform hover:scale-110",
            active === p.id && "scale-110 ring-2 ring-foreground/70"
          )}
        />
      ))}
    </div>
  );
}
