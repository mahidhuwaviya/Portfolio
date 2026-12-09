// Colors live in one place: the `--c-*` variables at the top of index.css.
// Tailwind classes use them as `brand`, `page`, `panel`, `chip` (see tailwind.config.ts).
// <canvas> drawing can't read CSS variables, so canvas code calls themeColor() instead.

export type ThemeColor = "brand" | "page" | "panel" | "chip";

/** Returns e.g. "rgba(135, 201, 193, 0.4)" for the current value of --c-brand. */
export function themeColor(name: ThemeColor, alpha = 1): string {
  const raw = getComputedStyle(document.documentElement).getPropertyValue(`--c-${name}`).trim();
  const [r, g, b] = raw.split(/\s+/);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}
