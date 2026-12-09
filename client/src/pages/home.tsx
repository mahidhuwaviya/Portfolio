import { useState, useEffect, useRef } from "react";
import { Mail, Github, Linkedin, Menu, X, FileText, MapPin, Award } from "lucide-react";
import { cn } from "@/lib/utils";
import PeekingCat from "@/components/ui/PeekingCat";
import CursorTrail from "@/components/ui/CursorTrail";
import CyberBackground from "@/components/ui/CyberBackground";
import ProjectModal from "@/components/ui/ProjectModal";
import CyberTerminal from "@/components/ui/CyberTerminal";
import ResumeModal from "@/components/ui/ResumeModal";
import ContactForm from "@/components/ui/ContactForm";
import ProjectGraphic from "@/components/ui/ProjectGraphic";
import { profile, type ProjectDetail } from "@/data/profile";

const { contact } = profile;

const sections = [
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "tech-stack", label: "Tech Stack" },
  { id: "experience", label: "Experience" },
  { id: "education", label: "Education" },
  { id: "certifications", label: "Certifications" },
  { id: "contact", label: "Contact" },
];

export default function Home() {
  const [activeSection, setActiveSection] = useState("About");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<ProjectDetail | null>(null);
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const [techCategory, setTechCategory] = useState<string>("All");

  const scrollContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = scrollContainerRef.current;
    if (!container) return;

    const observerOptions: IntersectionObserverInit = {
      root: container,
      rootMargin: "-20% 0px -45% 0px",
      threshold: 0.1,
    };

    const observerCallback: IntersectionObserverCallback = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const matchedSection = sections.find((sec) => sec.id === entry.target.id);
          if (matchedSection) {
            setActiveSection(matchedSection.label);
          }
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);

    sections.forEach((section) => {
      const element = document.getElementById(section.id);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  const scrollToSection = (id: string, label: string) => {
    const element = document.getElementById(id);
    if (element && scrollContainerRef.current) {
      scrollContainerRef.current.scrollTo({
        top: element.offsetTop - 20,
        behavior: "smooth"
      });
      setActiveSection(label);
      setIsMobileMenuOpen(false);
    }
  };

  const allSkills = profile.skills;

  const filteredSkills = techCategory === "All" 
    ? allSkills 
    : allSkills.filter(s => s.category === techCategory);

  return (
    <div className="flex h-screen overflow-hidden bg-[#0F0D0D] relative font-sans">
      <CyberBackground />
      <div className="fixed top-0 left-0 w-full md:w-[70%] h-full z-[100] pointer-events-none mix-blend-screen hidden md:block">
        <CursorTrail />
      </div>

      {/* Global Modals & Terminal */}
      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
      <ResumeModal isOpen={isResumeOpen} onClose={() => setIsResumeOpen(false)} />
      <CyberTerminal />

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-[60] bg-black/85 backdrop-blur-xl flex flex-col items-center justify-center p-8 md:hidden mobile-menu-overlay">
          <button
            onClick={() => setIsMobileMenuOpen(false)}
            className="absolute top-6 right-6 p-3 bg-white/5 rounded-full border border-white/10 text-[#87C9C1] active:scale-95 transition-all min-h-[48px] min-w-[48px] flex items-center justify-center"
            aria-label="Close menu"
          >
            <X className="w-6 h-6" />
          </button>

          <div className="flex flex-col gap-5 w-full max-w-xs text-center">
            {sections.map((section, i) => (
              <button
                key={section.id}
                onClick={() => scrollToSection(section.id, section.label)}
                className={cn(
                  "text-xl font-bold nav-item transition-all duration-300 py-2.5 rounded-xl min-h-[48px] mobile-nav-item",
                  activeSection === section.label
                    ? "text-white drop-shadow-[0_0_15px_rgba(135,201,193,1)] scale-105 bg-white/5"
                    : "text-[#87C9C1]/50 hover:text-[#87C9C1]"
                )}
                style={{ animationDelay: `${i * 0.05}s` }}
              >
                {section.label}
              </button>
            ))}
            <button
              onClick={() => {
                setIsMobileMenuOpen(false);
                setIsResumeOpen(true);
              }}
              className="mt-2 py-3 px-6 rounded-xl bg-[#87C9C1] text-[#0F0D0D] font-bold text-sm font-mono flex items-center justify-center gap-2 shadow-[0_0_15px_rgba(135,201,193,0.3)]"
            >
              <FileText className="w-4 h-4" /> View Resume
            </button>
          </div>

          <div className="flex items-center gap-6 mt-8">
            <a href={`mailto:${contact.email}`} className="p-3 bg-white/5 rounded-full border border-white/10 min-h-[48px] min-w-[48px] flex items-center justify-center" aria-label="Email">
              <Mail className="w-5 h-5 text-[#87C9C1]/70" />
            </a>
            <a href={contact.linkedin.url} target="_blank" rel="noopener noreferrer" className="p-3 bg-white/5 rounded-full border border-white/10 min-h-[48px] min-w-[48px] flex items-center justify-center" aria-label="LinkedIn">
              <Linkedin className="w-5 h-5 text-[#87C9C1]/70" />
            </a>
            <a href={contact.github.url} target="_blank" rel="noopener noreferrer" className="p-3 bg-white/5 rounded-full border border-white/10 min-h-[48px] min-w-[48px] flex items-center justify-center" aria-label="GitHub">
              <Github className="w-5 h-5 text-[#87C9C1]/70" />
            </a>
          </div>
        </div>
      )}

      {/* ── FIXED MOBILE TOP BAR (PeekingCat kept untouched!) ────────────────── */}
      <header className="fixed top-0 left-0 right-0 z-50 md:hidden flex items-center gap-3 px-5 py-3 bg-[#0F0D0D]/80 backdrop-blur-md border-b border-white/5">
        <div className="w-10 h-10 relative flex-shrink-0">
          <PeekingCat speechBubblePosition="right" />
        </div>
        <div>
          <p className="text-[#87C9C1]/40 text-[10px] nav-item uppercase tracking-widest leading-none">Portfolio</p>
          <p className="text-[#87C9C1]/80 text-sm font-semibold leading-tight">{profile.name}</p>
        </div>
      </header>

      {/* Main Left Content Area */}
      <main
        ref={scrollContainerRef}
        className="w-full md:w-[70%] overflow-y-auto no-scrollbar scroll-smooth px-5 pt-20 md:p-16 space-y-20 md:space-y-32 relative z-10 pb-28 md:pb-16"
      >
        {/* ── ABOUT SECTION ───────────────────────────────────────────────── */}
        <section id="about" className="flex flex-col justify-center min-h-screen md:min-h-[60vh] relative z-20">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-mono text-[#87C9C1] w-fit mb-4">
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" /> {profile.availability}
          </div>

          <h1 className="text-[2.2rem] md:text-[4rem] font-bold mb-3 md:mb-4 text-[#87C9C1] leading-tight">
            {profile.name}
          </h1>
          <h2 className="text-lg md:text-2xl text-[#87C9C1] font-medium mb-5 md:mb-6">
            {profile.headline}
          </h2>
          <p className="text-base md:text-lg text-[#87C9C1]/80 leading-relaxed max-w-2xl mb-8">
            {profile.about.hero}
          </p>

          <div className="flex flex-wrap gap-4 text-xs font-mono text-[#87C9C1]/70 mb-8">
            <span className="flex items-center gap-1.5"><MapPin className="w-3.5 h-3.5 text-[#87C9C1]" /> {contact.location}</span>
            <span className="flex items-center gap-1.5"><Mail className="w-3.5 h-3.5 text-[#87C9C1]" /> {contact.email}</span>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row flex-wrap gap-4">
            <button
              onClick={() => scrollToSection('projects', 'Projects')}
              className="w-full sm:w-auto min-h-[52px] px-8 py-4 bg-[#87C9C1] text-[#0F0D0D] font-bold rounded-xl shadow-[0_0_20px_rgba(135,201,193,0.4)] relative overflow-hidden group touch-manipulation active:scale-[0.97] transition-all font-mono text-sm"
            >
              <span className="absolute inset-0 animate-shimmer-sweep bg-gradient-to-r from-transparent via-white/30 to-transparent pointer-events-none" />
              <span className="relative z-10">View Projects</span>
            </button>

            <button
              onClick={() => setIsResumeOpen(true)}
              className="w-full sm:w-auto min-h-[52px] px-8 py-4 border border-[#87C9C1]/40 text-[#87C9C1] font-bold rounded-xl hover:bg-[#87C9C1]/10 active:bg-[#87C9C1]/10 transition-all flex items-center justify-center gap-2 font-mono text-sm"
            >
              <FileText className="w-4 h-4" /> View CV
            </button>

            <button
              onClick={() => scrollToSection('contact', 'Contact')}
              className="w-full sm:w-auto min-h-[52px] px-8 py-4 border border-[#1C3342] text-[#87C9C1]/80 font-medium rounded-xl hover:bg-white/5 transition-all flex items-center justify-center font-mono text-sm"
            >
              Get in Touch
            </button>
          </div>
        </section>

        {/* ── PROJECTS SECTION ────────────────────────────────────────────── */}
        <section id="projects" className="min-h-[80vh]">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-[2rem] md:text-[4rem] font-bold text-[#87C9C1]">Projects</h2>
              <p className="text-xs md:text-sm font-mono text-[#87C9C1]/60">Tap a project card for its architecture and endpoints</p>
            </div>
          </div>

          <div className="space-y-6 md:space-y-8">
            {profile.projects.map((project) => (
              <div 
                key={project.id}
                onClick={() => setSelectedProject(project)}
                className="p-4 md:p-6 rounded-3xl border border-[#1C3342] bg-[#0F0D0D] mobile-card-press hover:border-[#87C9C1]/40 hover:shadow-[0_0_35px_rgba(135,201,193,0.15)] transition-all duration-500 cursor-pointer group flex flex-col md:flex-row gap-5 md:gap-6 items-stretch"
              >
                {/* Customized Project Graphic Left Side on Desktop */}
                <div className="w-full md:w-5/12 h-44 md:h-auto min-h-[190px] shrink-0 relative">
                  <ProjectGraphic project={project} />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-all duration-300 flex items-center justify-center rounded-2xl">
                    <span className="opacity-0 group-hover:opacity-100 transition-opacity bg-black/80 text-[#87C9C1] text-[11px] font-mono px-3 py-1.5 rounded-full border border-[#87C9C1]/40 backdrop-blur-md">
                      View Architecture ↗
                    </span>
                  </div>
                </div>

                {/* Details Right Side on Desktop */}
                <div className="w-full md:w-7/12 flex flex-col justify-between space-y-3 py-1">
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <p className="text-[#87C9C1]/50 text-xs nav-item uppercase tracking-widest">
                        {project.period}
                      </p>
                      <span className="text-[10px] font-mono text-[#87C9C1] bg-[#87C9C1]/10 px-2.5 py-0.5 rounded-full border border-[#87C9C1]/20">
                        Deep-Dive ↗
                      </span>
                    </div>

                    <h3 className="text-lg md:text-2xl font-bold mb-1.5 text-[#87C9C1] group-hover:text-white transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-[#87C9C1]/70 text-xs md:text-sm line-clamp-3 leading-relaxed">
                      {project.description}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {project.tags.map((tag) => (
                      <span key={tag} className="px-2.5 py-1 bg-[#42421C]/20 text-[#87C9C1] rounded-full text-[11px] font-mono border border-[#87C9C1]/10">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ── TECH STACK & CODE SHOWCASE SECTION ──────────────────────────── */}
        <section id="tech-stack" className="min-h-[60vh] space-y-12">
          <div>
            <h2 className="text-[2rem] md:text-[4rem] font-bold mb-6 text-[#87C9C1]">Tech Stack</h2>
            
            {/* Category Filter Tabs */}
            <div className="flex flex-wrap gap-2 mb-8">
              {["All", ...profile.skillCategories.map((c) => c.id)].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setTechCategory(cat)}
                  className={`px-4 py-2 rounded-xl text-xs font-mono transition-all border ${
                    techCategory === cat
                      ? "bg-[#87C9C1] text-[#0F0D0D] font-bold border-[#87C9C1]"
                      : "bg-black/40 text-[#87C9C1]/60 border-white/5 hover:text-[#87C9C1]"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Skills Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
              {filteredSkills.map((tech) => (
                <div 
                  key={tech.name} 
                  className="p-4 rounded-2xl border border-white/5 bg-black/40 backdrop-blur-md flex flex-col items-center justify-center text-center hover:border-[#87C9C1]/40 transition-all group"
                >
                  <span className="font-bold text-[#87C9C1]/80 group-hover:text-[#87C9C1] text-xs md:text-sm font-mono">
                    {tech.name}
                  </span>
                  <span className="text-[10px] text-[#87C9C1]/40 font-mono mt-1 uppercase tracking-wider">
                    {tech.category}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── EXPERIENCE SECTION ──────────────────────────────────────────── */}
        <section id="experience" className="min-h-[60vh]">
          <h2 className="text-[2rem] md:text-[4rem] font-bold mb-8 md:mb-12 text-[#87C9C1]">Experience</h2>
          <div className="space-y-10 md:space-y-14">
            {profile.experience.map((job, i) => (
              <div
                key={job.company + job.period}
                className={cn(
                  "group relative pl-6 md:pl-8 border-l-2 hover:border-[#87C9C1] transition-all duration-500",
                  ["border-[#87C9C1]/40", "border-[#87C9C1]/30"][i] ?? "border-[#87C9C1]/20"
                )}
              >
                <div
                  className={cn(
                    "absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-[#0F0D0D] border-2 group-hover:bg-[#87C9C1] transition-all",
                    ["border-[#87C9C1]", "border-[#87C9C1]/50"][i] ?? "border-[#87C9C1]/30"
                  )}
                />
                <h3 className="text-xl md:text-2xl font-bold text-white mb-1">{job.role}</h3>
                <p className="text-[#87C9C1] font-mono text-xs md:text-sm mb-2">{job.company} • {job.period} • {job.location}</p>
                <ul className="text-[#87C9C1]/80 leading-relaxed text-sm md:text-base space-y-2 list-disc pl-4">
                  {job.bullets.map((b) => <li key={b}>{b}</li>)}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* ── EDUCATION SECTION ───────────────────────────────────────────── */}
        <section id="education" className="min-h-[40vh]">
          <h2 className="text-[2rem] md:text-[4rem] font-bold mb-8 text-[#87C9C1]">Education</h2>
          <div className="space-y-4">
            {profile.education.map((edu) => (
              <div key={edu.degree + edu.school} className="group p-6 md:p-8 rounded-3xl border border-white/5 bg-black/40 backdrop-blur-md hover:border-[#87C9C1]/30 transition-all">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-2">
                  <h3 className="text-xl md:text-2xl font-bold text-white">{edu.degree}</h3>
                  <span className="text-[#87C9C1] font-mono text-xs md:text-sm">{edu.period} • {edu.location}</span>
                </div>
                <p className="text-[#87C9C1]/80 font-mono text-sm mb-3">{edu.school}</p>
                {edu.grade && (
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#87C9C1]/10 text-[#87C9C1] text-xs font-mono border border-[#87C9C1]/20">
                    Graduated with {edu.grade}
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* ── CERTIFICATIONS & AWARDS SECTION ─────────────────────────────── */}
        <section id="certifications" className="min-h-[40vh]">
          <h2 className="text-[2rem] md:text-[4rem] font-bold mb-8 text-[#87C9C1]">Certifications & Honors</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {profile.certifications.map((cert) => (
              <div key={cert.title} className="p-6 rounded-3xl border border-white/5 bg-black/40 backdrop-blur-md space-y-2 hover:border-[#87C9C1]/30 transition-all">
                <Award className="w-8 h-8 text-[#87C9C1]" />
                <h3 className="text-base font-bold text-white">{cert.title}</h3>
                <p className="text-xs font-mono text-[#87C9C1]/60">{cert.issuer} • {cert.date}</p>
                <p className="text-xs text-[#87C9C1]/80 leading-relaxed">
                  {cert.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* ── CONTACT FORM SECTION ───────────────────────────────────────── */}
        <ContactForm />

      </main>

      {/* ── BOTTOM NAVIGATION BAR — Mobile Only ─────────────────── */}
      <nav className="fixed bottom-0 left-0 right-0 z-50 flex items-center justify-between px-5 py-3 md:hidden mobile-bottom-nav">
        <div className="flex items-center gap-1">
          <a href={`mailto:${contact.email}`} className="p-3 text-[#87C9C1]/60 hover:text-[#87C9C1]" aria-label="Email">
            <Mail className="w-5 h-5" />
          </a>
          <a href={contact.linkedin.url} target="_blank" rel="noopener noreferrer" className="p-3 text-[#87C9C1]/60 hover:text-[#87C9C1]" aria-label="LinkedIn">
            <Linkedin className="w-5 h-5" />
          </a>
          <a href={contact.github.url} target="_blank" rel="noopener noreferrer" className="p-3 text-[#87C9C1]/60 hover:text-[#87C9C1]" aria-label="GitHub">
            <Github className="w-5 h-5" />
          </a>
        </div>

        <span className="text-[#87C9C1]/40 text-xs nav-item uppercase tracking-widest select-none">
          {activeSection}
        </span>

        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="p-3 bg-[#87C9C1]/10 backdrop-blur-md rounded-full border border-[#87C9C1]/20 text-[#87C9C1] min-h-[48px] min-w-[48px] flex items-center justify-center active:scale-95 transition-all shadow-[0_0_15px_rgba(135,201,193,0.15)]"
          aria-label="Open navigation menu"
        >
          {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </nav>

      {/* ── RIGHT SIDEBAR (Desktop Only) ─────────────────────────────────── */}
      <aside className="hidden md:flex w-[30%] flex-col bg-black/20 backdrop-blur-md p-10 justify-between items-center relative z-20">
        <div className="absolute left-0 top-1/4 bottom-1/4 w-[1px] bg-gradient-to-b from-transparent via-[#87C9C1]/50 to-transparent" />

        {/* Top Header with PeekingCat (Untouched!) */}
        <div className="w-full flex flex-col items-center gap-2 pt-4 relative text-center">
          <div className="w-20 h-20 relative">
            <PeekingCat />
          </div>
          <h2 className="text-white font-bold text-lg mt-2">{profile.name}</h2>
          <p className="text-xs font-mono text-[#87C9C1]/60">{profile.shortTitle}</p>
        </div>

        {/* Desktop Navigation Links */}
        <div className="w-full max-w-xs space-y-4">
          <div className="flex flex-col gap-2">
            {sections.map((section) => (
              <button
                key={section.id}
                onClick={() => scrollToSection(section.id, section.label)}
                className={cn(
                  "w-full text-left px-6 py-3 text-xs font-bold nav-item uppercase tracking-[0.2em] transition-all duration-300 rounded-xl",
                  activeSection === section.label
                    ? "text-[#87C9C1] bg-white/5 border border-[#87C9C1]/20 font-extrabold shadow-[0_0_15px_rgba(135,201,193,0.15)]"
                    : "text-[#87C9C1]/30 hover:text-[#87C9C1]/60"
                )}
              >
                {section.label}
              </button>
            ))}
          </div>

          <button
            onClick={() => setIsResumeOpen(true)}
            className="w-full py-3 px-6 rounded-xl bg-[#87C9C1] text-[#0F0D0D] font-bold text-xs font-mono flex items-center justify-center gap-2 shadow-[0_0_15px_rgba(135,201,193,0.3)] hover:scale-105 transition-all"
          >
            <FileText className="w-4 h-4" /> View CV
          </button>
        </div>

        {/* Social Links */}
        <div className="flex justify-center items-center gap-8 pb-4 border-t border-[#87C9C1]/10 pt-8 w-full max-w-xs">
          <a href={`mailto:${contact.email}`} className="group" title="Email">
            <Mail className="w-5 h-5 text-[#87C9C1]/40 group-hover:text-[#87C9C1] transition-all transform group-hover:-translate-y-1" />
          </a>
          <a href={contact.linkedin.url} target="_blank" rel="noopener noreferrer" className="group" title="LinkedIn Profile">
            <Linkedin className="w-5 h-5 text-[#87C9C1]/40 group-hover:text-[#87C9C1] transition-all transform group-hover:-translate-y-1" />
          </a>
          <a href={contact.github.url} target="_blank" rel="noopener noreferrer" className="group" title="GitHub Profile">
            <Github className="w-5 h-5 text-[#87C9C1]/40 group-hover:text-[#87C9C1] transition-all transform group-hover:-translate-y-1" />
          </a>
        </div>
      </aside>
    </div>
  );
}
