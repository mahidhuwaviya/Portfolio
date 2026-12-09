import { useState } from "react";
import { profile, type ProjectDetail, type Skill } from "@/data/profile";
import { cn } from "@/lib/utils";

// Tech stack shown as a terminal printing skills.json.
// Hover (desktop) or tap (phone) a skill to see which projects used it; click a project to open it.
export default function SkillsTerminal({ onOpenProject }: { onOpenProject: (p: ProjectDetail) => void }) {
  const [active, setActive] = useState<Skill | null>(null);
  const [pinned, setPinned] = useState(false); // tapped/clicked: keep it shown until another pick

  const groups = profile.skillCategories
    .map((cat) => ({ key: cat.label.toLowerCase().replace(/\s*&\s*/g, "_").replace(/\s+/g, "_"), skills: profile.skills.filter((s) => s.category === cat.id) }))
    .filter((g) => g.skills.length > 0);

  const usedIn = (active?.usedIn ?? [])
    .map((id) => profile.projects.find((p) => p.id === id))
    .filter((p): p is ProjectDetail => Boolean(p));

  return (
    <div className="rounded-2xl border border-brand/25 bg-black/50 backdrop-blur-md overflow-hidden font-mono shadow-[0_0_30px_rgb(var(--c-brand)/0.08)]">
      {/* Window bar */}
      <div className="flex items-center gap-2 px-4 py-2.5 bg-panel/40 border-b border-white/10">
        <span className="w-3 h-3 rounded-full bg-red-500/70" />
        <span className="w-3 h-3 rounded-full bg-yellow-500/70" />
        <span className="w-3 h-3 rounded-full bg-green-500/70" />
        <span className="ml-2 text-[11px] text-brand/60">skills.json — {profile.contact.github.handle}@portfolio</span>
      </div>

      {/* Output */}
      <div className="p-4 md:p-6 text-xs md:text-sm leading-relaxed">
        <p className="text-brand/60 mb-3">
          <span className="text-sun">$</span> cat skills.json
        </p>
        <div className="text-brand/40">{"{"}</div>
        {groups.map((g, gi) => (
          <div key={g.key} className="pl-4 md:pl-6 py-0.5">
            <span className="text-brand">"{g.key}"</span>
            <span className="text-brand/40">: [ </span>
            {g.skills.map((s, si) => (
              <span key={s.name} className="inline">
                <button
                  type="button"
                  onMouseEnter={() => !pinned && setActive(s)}
                  onFocus={() => setActive(s)}
                  onClick={() => {
                    // Tap/click pins a skill; tapping the pinned skill again unpins it so hover works again
                    if (pinned && active?.name === s.name) setPinned(false);
                    else { setActive(s); setPinned(true); }
                  }}
                  className={cn(
                    "rounded px-0.5 -mx-0.5 transition-colors outline-none focus-visible:ring-1 focus-visible:ring-sun",
                    active?.name === s.name ? "bg-sun/15 text-sun" : s.usedIn?.length ? "text-sun/80 hover:text-sun" : "text-brand/60 hover:text-brand"
                  )}
                >
                  "{s.name}"
                </button>
                {si < g.skills.length - 1 && <span className="text-brand/40">, </span>}
              </span>
            ))}
            <span className="text-brand/40"> ]{gi < groups.length - 1 ? "," : ""}</span>
          </div>
        ))}
        <div className="text-brand/40">{"}"}</div>

        {/* Where the selected skill was used */}
        <div className="mt-4 pt-3 border-t border-white/10 min-h-[3.5rem]" aria-live="polite">
          {pinned && active && (
            <p className="text-[10px] text-brand/40 mb-1.5">📌 pinned · tap "{active.name}" again to unpin</p>
          )}
          {!active ? (
            <p className="text-brand/40">
              <span className="text-sun">{">"}</span> hover or tap a skill to see where it's used
            </p>
          ) : usedIn.length > 0 ? (
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-brand/70">
                <span className="text-sun">{">"}</span> {active.name} used in:
              </span>
              {usedIn.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => onOpenProject(p)}
                  className="px-2.5 py-1 rounded-full border border-sun/40 text-sun hover:bg-sun/10 transition-colors text-[11px]"
                >
                  {p.title} ↗
                </button>
              ))}
            </div>
          ) : (
            <p className="text-brand/50">
              <span className="text-sun">{">"}</span> {active.name}: general tool, not tied to one project here
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
