// Dev-only palette picker for trying colors locally. main.tsx only loads it under `npm run dev`,
// so it is never part of the deployed site.
const THEMES = ["current", "teal", "teal-refined", "violet", "amber", "mint"] as const;
const KEY = "dev-theme-preview";

export function applyStoredTheme() {
  const t = localStorage.getItem(KEY);
  if (t && t !== "current") document.documentElement.dataset.theme = t;
}

export default function ThemePreview() {
  const active = localStorage.getItem(KEY) ?? "current";
  return (
    <label className="fixed bottom-4 left-4 z-[200] flex items-center gap-2 rounded-xl border border-brand/40 bg-page/90 px-3 py-2 text-xs font-mono text-brand backdrop-blur-md">
      palette (dev only)
      <select
        value={active}
        onChange={(e) => {
          localStorage.setItem(KEY, e.target.value);
          location.reload(); // canvas effects read colors once on load
        }}
        className="rounded bg-panel px-2 py-1 text-brand outline-none"
      >
        {THEMES.map((t) => (
          <option key={t} value={t}>{t}</option>
        ))}
      </select>
    </label>
  );
}
