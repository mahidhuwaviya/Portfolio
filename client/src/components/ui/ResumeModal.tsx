import { X, ExternalLink, Mail, MapPin, Linkedin, Github, Briefcase, GraduationCap, Award, Code, CheckCircle } from "lucide-react";
import { profile, skillsByCategory } from "@/data/profile";

const { contact } = profile;

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ResumeModal({ isOpen, onClose }: ResumeModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 md:p-10 bg-black/85 backdrop-blur-md animate-in fade-in duration-200">
      <div 
        className="relative w-full max-w-4xl max-h-[92vh] bg-[#0F0D0D] border border-[#87C9C1]/30 rounded-3xl overflow-hidden shadow-[0_0_50px_rgba(135,201,193,0.2)] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Control Bar */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/10 bg-[#1C3342]/30">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-[#87C9C1] animate-pulse" />
            <span className="text-xs font-mono uppercase tracking-widest text-[#87C9C1]">Curriculum Vitae Preview</span>
          </div>
          <div className="flex items-center gap-3">
            <a
              href={profile.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 rounded-xl bg-[#87C9C1] text-[#0F0D0D] font-bold text-xs flex items-center gap-2 shadow-[0_0_15px_rgba(135,201,193,0.3)] hover:scale-105 transition-all font-mono"
            >
              <ExternalLink className="w-4 h-4" /> View on Drive
            </a>
            <button
              onClick={onClose}
              className="p-2 rounded-full bg-white/5 hover:bg-white/10 text-[#87C9C1] transition-all min-w-[36px] min-h-[36px] flex items-center justify-center"
              aria-label="Close resume viewer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Resume Content Sheet */}
        <div className="overflow-y-auto p-6 md:p-10 space-y-8 no-scrollbar bg-[#0F0D0D] text-[#87C9C1]/90">
          {/* Header Contact Block */}
          <div className="border-b border-[#87C9C1]/20 pb-6">
            <h1 className="text-3xl md:text-5xl font-bold text-[#87C9C1] tracking-tight mb-2 uppercase">{profile.name}</h1>
            <p className="text-base md:text-xl font-medium text-[#87C9C1]/80 mb-4">{profile.headline}</p>
            
            <div className="flex flex-wrap gap-4 text-xs font-mono text-[#87C9C1]/70">
              <span className="flex items-center gap-1.5"><Mail className="w-3.5 h-3.5 text-[#87C9C1]" /> {contact.email}</span>
              <span className="flex items-center gap-1.5"><Linkedin className="w-3.5 h-3.5 text-[#87C9C1]" /> {contact.linkedin.handle}</span>
              <span className="flex items-center gap-1.5"><Github className="w-3.5 h-3.5 text-[#87C9C1]" /> {contact.github.handle}</span>
              <span className="flex items-center gap-1.5"><MapPin className="w-3.5 h-3.5 text-[#87C9C1]" /> {contact.location}</span>
            </div>
          </div>

          {/* Objective */}
          <div>
            <h2 className="text-sm font-mono uppercase tracking-widest text-[#87C9C1] mb-2 font-bold flex items-center gap-2">
              <Code className="w-4 h-4" /> Career Objective
            </h2>
            <p className="text-sm md:text-base leading-relaxed text-[#87C9C1]/80">
              {profile.about.objective}
            </p>
          </div>

          {/* Technical Skills Grid */}
          <div>
            <h2 className="text-sm font-mono uppercase tracking-widest text-[#87C9C1] mb-3 font-bold flex items-center gap-2">
              <Code className="w-4 h-4" /> Technical Skills
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs font-mono">
              {skillsByCategory.filter((c) => c.skills.length > 0).map((cat) => (
                <div key={cat.id} className="p-3 bg-white/5 rounded-xl border border-white/5">
                  <span className="text-[#87C9C1] font-bold block mb-1">{cat.label}:</span>
                  <span className="text-white">{cat.skills.join(", ")}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Work Experience */}
          <div>
            <h2 className="text-sm font-mono uppercase tracking-widest text-[#87C9C1] mb-4 font-bold flex items-center gap-2">
              <Briefcase className="w-4 h-4" /> Work Experience
            </h2>
            <div className="space-y-6">
              {profile.experience.map((job) => (
                <div key={job.company + job.period} className="border-l-2 border-[#87C9C1]/30 pl-4 space-y-1">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between">
                    <h3 className="text-base font-bold text-white">{job.role}</h3>
                    <span className="text-xs font-mono text-[#87C9C1]/50">{job.period} • {job.location}</span>
                  </div>
                  <p className="text-xs font-mono text-[#87C9C1]">{job.company}</p>
                  <ul className="text-xs space-y-1 text-[#87C9C1]/80 list-disc pl-4 pt-1">
                    {job.bullets.map((b) => <li key={b}>{b}</li>)}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Education */}
          <div>
            <h2 className="text-sm font-mono uppercase tracking-widest text-[#87C9C1] mb-3 font-bold flex items-center gap-2">
              <GraduationCap className="w-4 h-4" /> Education
            </h2>
            <div className="space-y-3">
              {profile.education.map((edu) => (
                <div key={edu.degree + edu.school} className="p-4 bg-white/5 rounded-2xl border border-white/5 space-y-1">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between">
                    <h3 className="text-base font-bold text-white">{edu.degree}</h3>
                    <span className="text-xs font-mono text-[#87C9C1]/50">{edu.period} • {edu.location}</span>
                  </div>
                  <p className="text-xs font-mono text-[#87C9C1]">{edu.school}</p>
                  {edu.grade && <p className="text-xs text-[#87C9C1]/80 pt-1">Graduated with {edu.grade}</p>}
                </div>
              ))}
            </div>
          </div>

          {/* Certifications & Awards */}
          <div>
            <h2 className="text-sm font-mono uppercase tracking-widest text-[#87C9C1] mb-3 font-bold flex items-center gap-2">
              <Award className="w-4 h-4" /> Certifications & Honors
            </h2>
            <div className="space-y-2 text-xs">
              {profile.certifications.map((cert) => (
                <div key={cert.title} className="p-3 bg-white/5 rounded-xl border border-white/5 flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-[#87C9C1] shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-white">{cert.title} | {cert.issuer} ({cert.date}):</span>
                    <span className="text-[#87C9C1]/80 ml-1">{cert.description}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
