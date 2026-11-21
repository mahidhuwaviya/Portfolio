import { X, ExternalLink, Github, Layers, Server, CheckCircle2 } from "lucide-react";
import ProjectGraphic from "@/components/ui/ProjectGraphic";

export interface ProjectDetail {
  id: string;
  title: string;
  subtitle: string;
  period: string;
  image: string;
  tags: string[];
  description: string;
  highlights: string[];
  architecture?: {
    backend?: string;
    frontend?: string;
    database?: string;
    apiEndpoints?: string[];
  };
  githubUrl?: string;
  liveUrl?: string;
}

interface ProjectModalProps {
  project: ProjectDetail | null;
  onClose: () => void;
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  if (!project) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-6 md:p-8 bg-black/85 backdrop-blur-md animate-in fade-in duration-200">
      <div 
        className="relative w-full max-w-4xl max-h-[92vh] bg-[#0F0D0D] border border-[#87C9C1]/30 rounded-3xl overflow-hidden shadow-[0_0_50px_rgba(135,201,193,0.15)] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Bar */}
        <div className="flex items-center justify-between px-5 py-3.5 border-b border-white/10 bg-[#1C3342]/20 shrink-0">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#87C9C1] animate-pulse" />
            <span className="text-[11px] font-mono uppercase tracking-widest text-[#87C9C1]/70">Project Architecture & Deep-Dive</span>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full bg-white/5 hover:bg-white/10 text-[#87C9C1] transition-all min-w-[36px] min-h-[36px] flex items-center justify-center"
            aria-label="Close modal"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Scrollable Content Body */}
        <div className="overflow-y-auto p-5 sm:p-6 md:p-8 space-y-6">
          {/* Side-by-Side Graphic & Details Header Block */}
          <div className="flex flex-col md:flex-row gap-5 md:gap-6 items-stretch border-b border-white/10 pb-6">
            {/* Customized Graphic Left Side */}
            <div className="w-full md:w-5/12 h-44 sm:h-52 shrink-0 relative rounded-2xl overflow-hidden shadow-lg border border-[#87C9C1]/10">
              <ProjectGraphic projectId={project.id} title={project.title} />
            </div>

            {/* Title, Badges & Action Links Right Side */}
            <div className="w-full md:w-7/12 flex flex-col justify-between space-y-3">
              <div>
                <span className="text-[10px] font-mono text-[#87C9C1]/60 tracking-widest uppercase block mb-1">{project.period}</span>
                <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-white mb-1.5">{project.title}</h2>
                <p className="text-xs sm:text-sm text-[#87C9C1]/80 leading-relaxed mb-3">{project.subtitle}</p>

                {/* Tags */}
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {project.tags.map((tag) => (
                    <span key={tag} className="px-2.5 py-1 rounded-full text-[11px] font-mono bg-[#42421C]/30 text-[#87C9C1] border border-[#87C9C1]/20">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap gap-2.5 pt-1">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 rounded-xl bg-[#87C9C1] text-[#0F0D0D] font-bold text-xs flex items-center gap-1.5 shadow-[0_0_15px_rgba(135,201,193,0.3)] hover:scale-105 transition-all font-mono"
                  >
                    <ExternalLink className="w-3.5 h-3.5" /> Live Application
                  </a>
                )}
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 rounded-xl border border-[#87C9C1]/30 bg-white/5 text-[#87C9C1] font-medium text-xs flex items-center gap-1.5 hover:bg-[#87C9C1]/10 transition-all font-mono"
                  >
                    <Github className="w-3.5 h-3.5" /> Source Code on GitHub
                  </a>
                )}
              </div>
            </div>
          </div>

          {/* Overview */}
          <div>
            <h3 className="text-lg font-bold text-[#87C9C1] mb-2 font-mono flex items-center gap-2">
              <Layers className="w-4 h-4 text-[#87C9C1]" /> Overview & Technical Impact
            </h3>
            <p className="text-sm md:text-base text-[#87C9C1]/80 leading-relaxed">
              {project.description}
            </p>
          </div>

          {/* Key Achievements */}
          <div>
            <h3 className="text-lg font-bold text-[#87C9C1] mb-3 font-mono">Key Accomplishments</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {project.highlights.map((highlight, index) => (
                <div key={index} className="p-4 rounded-xl bg-white/5 border border-white/5 flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#87C9C1] shrink-0 mt-0.5" />
                  <span className="text-sm text-[#87C9C1]/90">{highlight}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Technical Architecture Breakdown */}
          {project.architecture && (
            <div className="p-5 rounded-2xl bg-black/40 border border-[#87C9C1]/20 space-y-4">
              <h3 className="text-base font-bold text-white font-mono flex items-center gap-2">
                <Server className="w-4 h-4 text-[#87C9C1]" /> Architecture & System Design
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
                {project.architecture.backend && (
                  <div className="p-3 rounded-xl bg-white/5">
                    <span className="text-[#87C9C1]/50 font-mono block mb-1">BACKEND ENGINE</span>
                    <span className="font-medium text-white">{project.architecture.backend}</span>
                  </div>
                )}
                {project.architecture.frontend && (
                  <div className="p-3 rounded-xl bg-white/5">
                    <span className="text-[#87C9C1]/50 font-mono block mb-1">FRONTEND LAYER</span>
                    <span className="font-medium text-white">{project.architecture.frontend}</span>
                  </div>
                )}
                {project.architecture.database && (
                  <div className="p-3 rounded-xl bg-white/5">
                    <span className="text-[#87C9C1]/50 font-mono block mb-1">DATABASE & STORAGE</span>
                    <span className="font-medium text-white">{project.architecture.database}</span>
                  </div>
                )}
              </div>

              {project.architecture.apiEndpoints && project.architecture.apiEndpoints.length > 0 && (
                <div>
                  <span className="text-xs font-mono text-[#87C9C1]/50 block mb-2">KEY REST API ENDPOINTS</span>
                  <div className="flex flex-wrap gap-2">
                    {project.architecture.apiEndpoints.map((ep, idx) => (
                      <span key={idx} className="px-2.5 py-1 rounded bg-[#1C3342]/40 text-[#87C9C1] font-mono text-[11px] border border-[#87C9C1]/10">
                        {ep}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
