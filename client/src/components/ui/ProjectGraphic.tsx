import { Globe, Smartphone, Cpu, Zap, Activity, Lock, MessageSquare, Layers } from "lucide-react";
import type { ProjectDetail } from "@/data/profile";

interface ProjectGraphicProps {
  project: Pick<ProjectDetail, "id" | "title" | "tags" | "period">;
}

// Hand-made graphics for known project ids; any new project gets GenericGraphic,
// built only from its own title and tags so it never shows another project's details.
export default function ProjectGraphic({ project }: ProjectGraphicProps) {
  switch (project.id) {
    case "vvdx":
      return (
        <div className="w-full h-full bg-gradient-to-br from-panel/40 via-page to-chip/20 p-4 flex flex-col justify-between relative overflow-hidden group-hover:scale-105 transition-transform duration-500 font-mono select-none rounded-2xl border border-brand/10">
          {/* Background Grid Pattern */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,rgb(var(--c-brand)/0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgb(var(--c-brand)/0.05)_1px,transparent_1px)] bg-[size:16px_16px]" />
          
          {/* Header Status Bar */}
          <div className="relative z-10 flex items-center justify-between text-[11px] text-brand/70 bg-black/60 px-3 py-1.5 rounded-lg border border-brand/20 backdrop-blur-md">
            <span className="flex items-center gap-1.5">
              <Globe className="w-3.5 h-3.5 text-brand" /> VVDx Web & Mobile
            </span>
            <span className="flex items-center gap-1 text-brand text-[10px] bg-white/5 px-2 py-0.5 rounded border border-white/10">
              CONTRIBUTED MODULE
            </span>
          </div>

          {/* Central Mockup Visual */}
          <div className="relative z-10 my-auto flex items-center justify-center gap-3 py-2">
            {/* Desktop Window Mock */}
            <div className="w-32 sm:w-36 h-20 bg-black/80 rounded-lg border border-brand/30 p-2 shadow-lg flex flex-col justify-between">
              <div className="flex gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-red-500/80" />
                <span className="w-1.5 h-1.5 rounded-full bg-yellow-500/80" />
                <span className="w-1.5 h-1.5 rounded-full bg-green-500/80" />
              </div>
              <div className="space-y-1">
                <div className="h-1.5 w-3/4 bg-brand/40 rounded" />
                <div className="h-1.5 w-1/2 bg-brand/20 rounded" />
              </div>
              <div className="text-[9px] text-brand/60">Next.js Web Portal</div>
            </div>

            {/* Mobile Device Mock */}
            <div className="w-14 h-24 bg-black/90 rounded-xl border border-brand/40 p-1.5 shadow-xl flex flex-col justify-between">
              <div className="w-4 h-1 bg-brand/40 rounded-full mx-auto" />
              <div className="space-y-1 my-auto">
                <div className="h-1.5 w-full bg-brand/50 rounded" />
                <div className="h-1.5 w-2/3 bg-brand/30 rounded" />
              </div>
              <div className="flex justify-center">
                <Smartphone className="w-3 h-3 text-brand/70" />
              </div>
            </div>
          </div>

          {/* Bottom Badge Bar */}
          <div className="relative z-10 flex items-center justify-between text-[10px] text-brand/50">
            <span>Next.js Web</span>
            <span className="text-brand">React Native + Expo</span>
          </div>
        </div>
      );

    case "visual-hunt":
      return (
        <div className="w-full h-full bg-gradient-to-br from-black via-panel/30 to-purple-950/20 p-4 flex flex-col justify-between relative overflow-hidden group-hover:scale-105 transition-transform duration-500 font-mono select-none rounded-2xl border border-brand/10">
          {/* Header */}
          <div className="relative z-10 flex items-center justify-between text-[11px] text-brand/70 bg-black/60 px-3 py-1.5 rounded-lg border border-brand/20 backdrop-blur-md">
            <span className="flex items-center gap-1.5">
              <Cpu className="w-3.5 h-3.5 text-brand" /> VisualHunt
            </span>
            <span className="text-[10px] text-purple-300 bg-purple-900/50 px-2 py-0.5 rounded border border-purple-500/30">
              FASTAPI + GEMINI
            </span>
          </div>

          {/* AI Scanning Reticle Box */}
          <div className="relative z-10 my-auto p-3 bg-black/70 rounded-xl border border-dashed border-brand/50 flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-purple-500/10 border border-purple-400/30 flex items-center justify-center text-brand">
              <Zap className="w-5 h-5 animate-pulse text-brand" />
            </div>
            <div className="space-y-1">
              <div className="text-[11px] font-bold text-white flex items-center gap-1">
                <span>Image → Product → Listings</span>
              </div>
              <p className="text-[10px] text-brand/60">Gemini identifies it, Serper finds it</p>
            </div>
          </div>

          {/* Bottom info */}
          <div className="relative z-10 flex items-center justify-between text-[10px] text-brand/50">
            <span>Groq SSE Chat</span>
            <span className="text-brand">Gemini 2.0 Flash Vision</span>
          </div>
        </div>
      );

    case "health-tracker":
      return (
        <div className="w-full h-full bg-gradient-to-br from-page via-chip/20 to-panel/40 p-4 flex flex-col justify-between relative overflow-hidden group-hover:scale-105 transition-transform duration-500 font-mono select-none rounded-2xl border border-brand/10">
          {/* Header */}
          <div className="relative z-10 flex items-center justify-between text-[11px] text-brand/70 bg-black/60 px-3 py-1.5 rounded-lg border border-brand/20 backdrop-blur-md">
            <span className="flex items-center gap-1.5">
              <Activity className="w-3.5 h-3.5 text-brand" /> Health Telemetry
            </span>
            <span className="flex items-center gap-1 text-brand text-[10px] bg-white/5 px-2 py-0.5 rounded border border-white/10">
              <Lock className="w-3 h-3 text-green-400" /> Spring Security
            </span>
          </div>

          {/* Heartbeat SVG Waveform Visual */}
          <div className="relative z-10 my-auto py-2">
            <svg viewBox="0 0 300 60" className="w-full h-12 stroke-brand fill-none stroke-2">
              <path d="M 0 30 L 70 30 L 85 10 L 100 50 L 115 20 L 130 40 L 145 30 L 300 30" strokeDasharray="300" className="animate-pulse" />
            </svg>
            <div className="flex items-center justify-between text-[10px] text-brand/80 px-2 mt-1">
              <span>Meals · Water · Workouts</span>
              <span className="text-green-400 font-bold">JWT Cookie Auth 🔒</span>
            </div>
          </div>

          {/* Bottom info */}
          <div className="relative z-10 flex items-center justify-between text-[10px] text-brand/50">
            <span>Spring Boot 3 + Java 21</span>
            <span className="text-brand">PostgreSQL</span>
          </div>
        </div>
      );

    case "realtime-chat":
      return (
        <div className="w-full h-full bg-gradient-to-br from-black via-panel/40 to-black p-4 flex flex-col justify-between relative overflow-hidden group-hover:scale-105 transition-transform duration-500 font-mono select-none rounded-2xl border border-brand/10">
          {/* Header */}
          <div className="relative z-10 flex items-center justify-between text-[11px] text-brand/70 bg-black/60 px-3 py-1.5 rounded-lg border border-brand/20 backdrop-blur-md">
            <span className="flex items-center gap-1.5">
              <MessageSquare className="w-3.5 h-3.5 text-brand" /> Real-Time Engine
            </span>
            <span className="flex items-center gap-1 text-green-400 text-[10px]">
              <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" /> Socket.io Active
            </span>
          </div>

          {/* Chat Bubble Interface Graphic */}
          <div className="relative z-10 my-auto space-y-2 py-1">
            <div className="max-w-[80%] bg-panel/60 p-2 rounded-xl rounded-bl-none text-[10px] text-brand border border-brand/20">
              Saved to MongoDB, then emitted.
            </div>
            <div className="max-w-[80%] ml-auto bg-brand/20 p-2 rounded-xl rounded-br-none text-[10px] text-white border border-brand/30">
              Delivered live over Socket.io ⚡
            </div>
          </div>

          {/* Bottom info */}
          <div className="relative z-10 flex items-center justify-between text-[10px] text-brand/50">
            <span>Node.js + Express</span>
            <span className="text-brand">MongoDB + Mongoose</span>
          </div>
        </div>
      );

    default:
      return <GenericGraphic project={project} />;
  }
}

function GenericGraphic({ project }: ProjectGraphicProps) {
  const [first, second, ...rest] = project.tags;
  return (
    <div className="w-full h-full bg-gradient-to-br from-panel/40 via-page to-black p-4 flex flex-col justify-between relative overflow-hidden group-hover:scale-105 transition-transform duration-500 font-mono select-none rounded-2xl border border-brand/10">
      {/* Background Grid Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgb(var(--c-brand)/0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgb(var(--c-brand)/0.05)_1px,transparent_1px)] bg-[size:16px_16px]" />

      {/* Header */}
      <div className="relative z-10 flex items-center justify-between gap-2 text-[11px] text-brand/70 bg-black/60 px-3 py-1.5 rounded-lg border border-brand/20 backdrop-blur-md">
        <span className="flex items-center gap-1.5 min-w-0">
          <Layers className="w-3.5 h-3.5 text-brand shrink-0" />
          <span className="truncate">{project.title}</span>
        </span>
        {first && (
          <span className="shrink-0 text-[10px] text-brand bg-white/5 px-2 py-0.5 rounded border border-white/10 uppercase">
            {first}
          </span>
        )}
      </div>

      {/* Stack chips */}
      {rest.length > 0 && (
        <div className="relative z-10 my-auto flex flex-wrap justify-center gap-1.5 py-2">
          {rest.slice(0, 6).map((tag) => (
            <span key={tag} className="px-2 py-1 rounded-md bg-black/70 border border-brand/30 text-[10px] text-brand">
              {tag}
            </span>
          ))}
        </div>
      )}

      {/* Bottom info */}
      <div className="relative z-10 flex items-center justify-between text-[10px] text-brand/50">
        <span>{project.period}</span>
        {second && <span className="text-brand">{second}</span>}
      </div>
    </div>
  );
}
