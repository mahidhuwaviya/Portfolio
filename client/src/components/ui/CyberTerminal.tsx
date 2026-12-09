import { useState, useRef, useEffect } from "react";
import { Terminal, X, Minimize2, Maximize2, Send } from "lucide-react";
import { profile, skillsByCategory } from "@/data/profile";

const { contact } = profile;

interface CommandLog {
  id: string;
  command?: string;
  output: React.ReactNode;
}

export default function CyberTerminal() {
  const [isOpen, setIsOpen] = useState(false);
  const [isMaximized, setIsMaximized] = useState(false);
  const [input, setInput] = useState("");
  const [logs, setLogs] = useState<CommandLog[]>([
    {
      id: "welcome",
      output: (
        <div className="space-y-1 text-[#87C9C1]">
          <p className="font-bold">⚡ Portfolio Shell ({profile.name} - Full-Stack Developer)</p>
          <p className="text-xs text-[#87C9C1]/60">Type <span className="text-white underline font-bold">help</span> to list available commands. Try <span className="text-white underline font-bold">cat</span> or <span className="text-white underline font-bold">whoami</span>!</p>
        </div>
      ),
    },
  ]);

  const endRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [isOpen]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [logs]);

  const handleCommand = (cmdStr: string) => {
    const trimmed = cmdStr.trim().toLowerCase();
    if (!trimmed) return;

    let outputNode: React.ReactNode = null;

    switch (trimmed) {
      case "help":
        outputNode = (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-mono py-1">
            <div><span className="text-[#87C9C1] font-bold">whoami</span> - About {profile.name}</div>
            <div><span className="text-[#87C9C1] font-bold">skills</span> - List Technical Skills</div>
            <div><span className="text-[#87C9C1] font-bold">projects</span> - View Key Projects</div>
            <div><span className="text-[#87C9C1] font-bold">experience</span> - Internship History</div>
            <div><span className="text-[#87C9C1] font-bold">education</span> - University & Qualifications</div>
            <div><span className="text-[#87C9C1] font-bold">contact</span> - Email & Social links</div>
            <div><span className="text-[#87C9C1] font-bold">cat</span> - Summon the Peeking Cat 🐱</div>
            <div><span className="text-[#87C9C1] font-bold">clear</span> - Clear terminal screen</div>
          </div>
        );
        break;

      case "whoami":
        outputNode = (
          <div className="text-xs space-y-1 py-1 text-[#87C9C1]/90">
            <p className="font-bold text-white">{profile.name} — {profile.headline}</p>
            <p>{profile.about.short}</p>
            <p className="text-[#87C9C1]/60">Based in {contact.location} • {profile.about.lookingFor}</p>
          </div>
        );
        break;

      case "skills":
        outputNode = (
          <div className="text-xs space-y-1 py-1">
            {skillsByCategory.filter((c) => c.skills.length > 0).map((cat) => (
              <p key={cat.id}><span className="text-[#87C9C1] font-bold">{cat.label}:</span> {cat.skills.join(", ")}</p>
            ))}
          </div>
        );
        break;

      case "projects":
        outputNode = (
          <div className="text-xs space-y-2 py-1">
            {profile.projects.map((proj, i) => (
              <div key={proj.id}>
                <span className="text-white font-bold">{i + 1}. {proj.title}</span> ({proj.tags.join(", ")})
                <p className="text-[#87C9C1]/70">{proj.summary ?? proj.subtitle}</p>
              </div>
            ))}
          </div>
        );
        break;

      case "experience":
        outputNode = (
          <div className="text-xs space-y-2 py-1">
            {profile.experience.map((job) => (
              <div key={job.company + job.period}>
                <p className="font-bold text-white">{job.role} @ {job.companyShort} ({job.period})</p>
                <p className="text-[#87C9C1]/70">{job.summary ?? job.bullets[0]}</p>
              </div>
            ))}
          </div>
        );
        break;

      case "education":
        outputNode = (
          <div className="text-xs space-y-2 py-1">
            {profile.education.map((edu) => (
              <div key={edu.degree + edu.school}>
                <p className="font-bold text-white">{edu.degree} - {edu.school}</p>
                <p className="text-[#87C9C1]/80">{[edu.period, edu.grade, edu.location].filter(Boolean).join(" • ")}</p>
              </div>
            ))}
          </div>
        );
        break;

      case "contact":
        outputNode = (
          <div className="text-xs space-y-1 py-1">
            <p>📧 Email: <a href={`mailto:${contact.email}`} className="text-white underline">{contact.email}</a></p>
            <p>💼 LinkedIn: <a href={contact.linkedin.url} target="_blank" rel="noreferrer" className="text-white underline">{contact.linkedin.handle}</a></p>
            <p>🐙 GitHub: <a href={contact.github.url} target="_blank" rel="noreferrer" className="text-white underline">{contact.github.handle}</a></p>
            <p>📍 {contact.location}</p>
          </div>
        );
        break;

      case "cat":
        outputNode = (
          <div className="text-xs py-1 font-mono text-[#87C9C1]">
            <pre className="text-[10px] leading-none select-none">
{`   /\\_/\\  
  ( o.o )  "Meow! Backend systems running smoothly!" 🐾
   > ^ <   Who's peeking at the terminal?`}
            </pre>
          </div>
        );
        break;

      case "clear":
        setLogs([]);
        setInput("");
        return;

      default:
        outputNode = (
          <p className="text-xs text-red-400">
            Command not recognized: '<span className="font-bold">{cmdStr}</span>'. Type <span className="underline cursor-pointer" onClick={() => handleCommand("help")}>help</span> to view available commands.
          </p>
        );
        break;
    }

    setLogs((prev) => [
      ...prev,
      { id: String(Date.now()), command: cmdStr, output: outputNode },
    ]);
    setInput("");
  };

  return (
    <>
      {/* Floating Trigger Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-20 right-5 md:bottom-8 md:right-8 z-40 p-4 rounded-full bg-[#0F0D0D] border border-[#87C9C1]/50 text-[#87C9C1] shadow-[0_0_20px_rgba(135,201,193,0.3)] hover:scale-110 active:scale-95 transition-all flex items-center justify-center group"
        aria-label="Open Interactive Terminal"
        title="Open Interactive Cyber Shell (~)"
      >
        <Terminal className="w-6 h-6 group-hover:rotate-12 transition-transform" />
        <span className="absolute -top-2 -right-1 flex h-3 w-3">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#87C9C1] opacity-75"></span>
          <span className="relative inline-flex rounded-full h-3 w-3 bg-[#87C9C1]"></span>
        </span>
      </button>

      {/* Terminal Window */}
      {isOpen && (
        <div
          className={`fixed z-50 transition-all duration-300 font-mono ${
            isMaximized
              ? "inset-4 md:inset-10"
              : "bottom-24 right-4 left-4 sm:left-auto sm:right-6 w-auto sm:w-[480px] h-[400px]"
          } bg-[#0F0D0D]/95 border border-[#87C9C1]/40 rounded-2xl shadow-[0_0_40px_rgba(135,201,193,0.2)] backdrop-blur-xl flex flex-col overflow-hidden`}
        >
          {/* Header Bar */}
          <div className="flex items-center justify-between px-4 py-2.5 bg-[#1C3342]/40 border-b border-white/10">
            <div className="flex items-center gap-2">
              <div className="flex gap-1.5">
                <span onClick={() => setIsOpen(false)} className="w-3 h-3 rounded-full bg-red-500/80 cursor-pointer hover:opacity-100" />
                <span onClick={() => setIsMaximized(!isMaximized)} className="w-3 h-3 rounded-full bg-yellow-500/80 cursor-pointer hover:opacity-100" />
                <span className="w-3 h-3 rounded-full bg-green-500/80" />
              </div>
              <span className="text-xs text-[#87C9C1]/70 ml-2">mahi@portfolio: ~ (bash)</span>
            </div>
            <div className="flex items-center gap-1 text-[#87C9C1]/70">
              <button onClick={() => setIsMaximized(!isMaximized)} className="p-1 hover:text-white">
                {isMaximized ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
              </button>
              <button onClick={() => setIsOpen(false)} className="p-1 hover:text-white">
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Terminal Body */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3 no-scrollbar text-xs">
            {logs.map((log) => (
              <div key={log.id} className="space-y-1">
                {log.command && (
                  <div className="flex items-center gap-2 text-[#87C9C1]/60">
                    <span className="text-[#87C9C1] font-bold">visitor@mahi-portfolio:~$</span>
                    <span className="text-white">{log.command}</span>
                  </div>
                )}
                <div>{log.output}</div>
              </div>
            ))}
            <div ref={endRef} />
          </div>

          {/* Input Bar */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleCommand(input);
            }}
            className="flex items-center gap-2 px-4 py-3 border-t border-white/10 bg-[#0F0D0D]"
          >
            <span className="text-[#87C9C1] font-bold text-xs">$</span>
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="type 'help' or 'cat'..."
              className="flex-1 bg-transparent text-white text-xs font-mono outline-none placeholder-[#87C9C1]/30"
            />
            <button type="submit" className="p-1 text-[#87C9C1] hover:text-white">
              <Send className="w-3.5 h-3.5" />
            </button>
          </form>
        </div>
      )}
    </>
  );
}
