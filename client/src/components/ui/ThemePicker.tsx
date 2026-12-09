import { useState } from "react";
import { cn } from "@/lib/utils";

// Visitor color-theme picker. Each theme is a [data-theme="..."] block in index.css;
// the swatches use those same blocks, so colors are defined only in index.css.
export const THEMES = [
  { id: "ocean", label: "Mahi's fav" },
  { id: "teal", label: "Teal" },
  { id: "teal-refined", label: "Midnight" },
  { id: "violet", label: "Violet" },
  { id: "amber", label: "Amber" },
  { id: "mint", label: "Mint" },
] as const;
export type ThemeId = (typeof THEMES)[number]["id"];

const KEY = "theme";
const DEFAULT: ThemeId = "ocean";
export const THEME_CHANGE_EVENT = "themechange";

function storedTheme(): ThemeId {
  try {
    const t = localStorage.getItem(KEY);
    return THEMES.some((x) => x.id === t) ? (t as ThemeId) : DEFAULT;
  } catch {
    return DEFAULT;
  }
}

function applyTheme(id: ThemeId) {
  const root = document.documentElement;
  if (id === DEFAULT) delete root.dataset.theme;
  else root.dataset.theme = id;
  // Keep the phone browser bar in step with the page background
  const page = getComputedStyle(root).getPropertyValue("--c-page").trim().split(/\s+/).join(", ");
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", `rgb(${page})`);
  // Canvas effects listen for this to pick up the new colors
  window.dispatchEvent(new Event(THEME_CHANGE_EVENT));
}

/** Call once before the first render so the saved theme shows without a flash. */
export function applyStoredTheme() {
  const id = storedTheme();
  if (id !== DEFAULT) applyTheme(id);
}

export default function ThemePicker({ className }: { className?: string }) {
  const [active, setActive] = useState<ThemeId>(storedTheme);
  const activeLabel = THEMES.find((t) => t.id === active)?.label;

  const choose = (id: ThemeId) => {
    setActive(id);
    try { localStorage.setItem(KEY, id); } catch { /* private mode: still switch for this visit */ }
    applyTheme(id);
  };

  return (
    <div className={cn("flex flex-col items-center gap-2", className)}>
      <p className="text-[10px] font-mono uppercase tracking-[0.2em] text-brand/50">
        Pick your color · <span className="text-sun">{activeLabel}</span>
      </p>
      <div className="flex items-center gap-2" role="radiogroup" aria-label="Color theme">
        {THEMES.map((t) => (
          <button
            key={t.id}
            data-theme={t.id}
            role="radio"
            aria-checked={active === t.id}
            aria-label={t.label}
            title={t.label}
            onClick={() => choose(t.id)}
            className={cn(
              "relative w-7 h-7 rounded-full bg-page border border-brand/50 overflow-hidden transition-all hover:scale-110",
              active === t.id ? "ring-2 ring-sun ring-offset-2 ring-offset-black scale-110" : "opacity-80"
            )}
          >
            {/* swatch: background, main color and accent of that theme */}
            <span className="absolute inset-[5px] rounded-full bg-brand" />
            <span className="absolute right-[4px] bottom-[4px] w-2 h-2 rounded-full bg-sun" />
          </button>
        ))}
      </div>
    </div>
  );
}
