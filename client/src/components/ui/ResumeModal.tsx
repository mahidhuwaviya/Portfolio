import { X, Download, Mail, Phone, MapPin, Linkedin, Github, Briefcase, GraduationCap, Award, Code, CheckCircle } from "lucide-react";

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ResumeModal({ isOpen, onClose }: ResumeModalProps) {
  if (!isOpen) return null;

  const handleDownload = () => {
    // Printable / printable window or direct resume link
    window.print();
  };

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
              href="assets/Mahi_Dhuwaviya_Resume.pdf"
              download="Mahi_Dhuwaviya_Resume.pdf"
              className="px-4 py-2 rounded-xl bg-[#87C9C1] text-[#0F0D0D] font-bold text-xs flex items-center gap-2 shadow-[0_0_15px_rgba(135,201,193,0.3)] hover:scale-105 transition-all font-mono"
            >
              <Download className="w-4 h-4" /> Download PDF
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
            <h1 className="text-3xl md:text-5xl font-bold text-[#87C9C1] tracking-tight mb-2">MAHI DHUWAVIYA</h1>
            <p className="text-base md:text-xl font-medium text-[#87C9C1]/80 mb-4">BCA Graduate & Full-Stack / Backend Developer</p>
            
            <div className="flex flex-wrap gap-4 text-xs font-mono text-[#87C9C1]/70">
              <span className="flex items-center gap-1.5"><Phone className="w-3.5 h-3.5 text-[#87C9C1]" /> +91 9165312530</span>
              <span className="flex items-center gap-1.5"><Mail className="w-3.5 h-3.5 text-[#87C9C1]" /> mahi.dhuwaviya.04@gmail.com</span>
              <span className="flex items-center gap-1.5"><Linkedin className="w-3.5 h-3.5 text-[#87C9C1]" /> mahi-jain-b372022a6</span>
              <span className="flex items-center gap-1.5"><Github className="w-3.5 h-3.5 text-[#87C9C1]" /> mahidhuwaviya</span>
              <span className="flex items-center gap-1.5"><MapPin className="w-3.5 h-3.5 text-[#87C9C1]" /> Indore, India</span>
            </div>
          </div>

          {/* Objective */}
          <div>
            <h2 className="text-sm font-mono uppercase tracking-widest text-[#87C9C1] mb-2 font-bold flex items-center gap-2">
              <Code className="w-4 h-4" /> Career Objective
            </h2>
            <p className="text-sm md:text-base leading-relaxed text-[#87C9C1]/80">
              Motivated BCA Graduate and Full-Stack Developer with hands-on experience delivering client-facing web applications and cross-platform mobile solutions. Proficient in MERN stack, Java (Spring Boot) and API integrations. Passionate about contributing to robust backend workflows, responsive UI/UX enhancements, and scalable system architecture in fast-paced engineering teams.
            </p>
          </div>

          {/* Technical Skills Grid */}
          <div>
            <h2 className="text-sm font-mono uppercase tracking-widest text-[#87C9C1] mb-3 font-bold flex items-center gap-2">
              <Code className="w-4 h-4" /> Technical Skills
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs font-mono">
              <div className="p-3 bg-white/5 rounded-xl border border-white/5">
                <span className="text-[#87C9C1] font-bold block mb-1">Languages:</span>
                <span className="text-white">JavaScript (ES6+), Java (Core/Advanced/J2EE), HTML5, Python</span>
              </div>
              <div className="p-3 bg-white/5 rounded-xl border border-white/5">
                <span className="text-[#87C9C1] font-bold block mb-1">Backend:</span>
                <span className="text-white">Node.js, Express.js, Spring Boot, RESTful APIs, FastAPI</span>
              </div>
              <div className="p-3 bg-white/5 rounded-xl border border-white/5">
                <span className="text-[#87C9C1] font-bold block mb-1">Frontend & Mobile:</span>
                <span className="text-white">React.js, Next.js, React Native, Expo Framework</span>
              </div>
              <div className="p-3 bg-white/5 rounded-xl border border-white/5">
                <span className="text-[#87C9C1] font-bold block mb-1">Databases & DevOps:</span>
                <span className="text-white">PostgreSQL, MySQL, MongoDB, Supabase, Git, Docker, Postman, Vercel, Render</span>
              </div>
            </div>
          </div>

          {/* Work Experience */}
          <div>
            <h2 className="text-sm font-mono uppercase tracking-widest text-[#87C9C1] mb-4 font-bold flex items-center gap-2">
              <Briefcase className="w-4 h-4" /> Work Experience
            </h2>
            <div className="space-y-6">
              {/* Viionn Labs */}
              <div className="border-l-2 border-[#87C9C1]/30 pl-4 space-y-1">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between">
                  <h3 className="text-base font-bold text-white">Full-Stack Developer Intern</h3>
                  <span className="text-xs font-mono text-[#87C9C1]/50">Sep 2026 – Present • Indore, India</span>
                </div>
                <p className="text-xs font-mono text-[#87C9C1]">Viionn Labs</p>
                <ul className="text-xs space-y-1 text-[#87C9C1]/80 list-disc pl-4 pt-1">
                  <li>Engineered frontend UI enhancements and added key interactive features for client web platforms, including CaseBasix.</li>
                  <li>Diagnosed, debugged, and refactored client codebase issues to improve overall platform stability and usability.</li>
                  <li>Collaborated directly on client projects to deliver tailored full-stack solutions and optimize application workflows.</li>
                </ul>
              </div>

              {/* VVDx */}
              <div className="border-l-2 border-[#87C9C1]/30 pl-4 space-y-1">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between">
                  <h3 className="text-base font-bold text-white">Web Developer Intern</h3>
                  <span className="text-xs font-mono text-[#87C9C1]/50">Jun 2026 – Aug 2026 • Indore, India</span>
                </div>
                <p className="text-xs font-mono text-[#87C9C1]">VVD Vidyavardhani Private Limited (VVDx)</p>
                <ul className="text-xs space-y-1 text-[#87C9C1]/80 list-disc pl-4 pt-1">
                  <li>Contributed to web and mobile application initiatives, including VVDx Live and VVDx Kudos platforms.</li>
                  <li>Developed responsive user interfaces, integrated frontend components with REST APIs, and improved backend data handling.</li>
                  <li>Gained hands-on cross-platform mobile development exposure and resolved technical bugs across live systems.</li>
                </ul>
              </div>

              {/* Ypsilon IT */}
              <div className="border-l-2 border-[#87C9C1]/30 pl-4 space-y-1">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between">
                  <h3 className="text-base font-bold text-white">Java Intern</h3>
                  <span className="text-xs font-mono text-[#87C9C1]/50">Oct 2025 – Nov 2025 • Indore, India</span>
                </div>
                <p className="text-xs font-mono text-[#87C9C1]">Ypsilon IT Solutions Pvt. Ltd.</p>
                <ul className="text-xs space-y-1 text-[#87C9C1]/80 list-disc pl-4 pt-1">
                  <li>Built the Health Tracker backend with Spring Boot, Spring Security (JWT cookie auth + Google OAuth2) and JPA.</li>
                  <li>Designed the relational data model for meal, water, workout and walking logs (MySQL, later migrated to PostgreSQL).</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Education */}
          <div>
            <h2 className="text-sm font-mono uppercase tracking-widest text-[#87C9C1] mb-3 font-bold flex items-center gap-2">
              <GraduationCap className="w-4 h-4" /> Education
            </h2>
            <div className="p-4 bg-white/5 rounded-2xl border border-white/5 space-y-1">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between">
                <h3 className="text-base font-bold text-white">Bachelor of Computer Applications (BCA)</h3>
                <span className="text-xs font-mono text-[#87C9C1]/50">Jul 2023 – Jul 2026 • Noida, India</span>
              </div>
              <p className="text-xs font-mono text-[#87C9C1]">Amity University Online</p>
              <p className="text-xs text-[#87C9C1]/80 pt-1">Graduated with Cumulative GPA: 8.40 / 10.0 (84.00%)</p>
            </div>
          </div>

          {/* Certifications & Awards */}
          <div>
            <h2 className="text-sm font-mono uppercase tracking-widest text-[#87C9C1] mb-3 font-bold flex items-center gap-2">
              <Award className="w-4 h-4" /> Certifications & Honors
            </h2>
            <div className="space-y-2 text-xs">
              <div className="p-3 bg-white/5 rounded-xl border border-white/5 flex items-start gap-2">
                <CheckCircle className="w-4 h-4 text-[#87C9C1] shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold text-white">Generative AI Award | Google Cloud Hackathon (Jan 2026):</span>
                  <span className="text-[#87C9C1]/80 ml-1">Recognized for innovative AI prototype applications in legal documentation analysis.</span>
                </div>
              </div>
              <div className="p-3 bg-white/5 rounded-xl border border-white/5 flex items-start gap-2">
                <CheckCircle className="w-4 h-4 text-[#87C9C1] shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold text-white">J2EE Certification | Universal Informatics (Oct-Nov 2025):</span>
                  <span className="text-[#87C9C1]/80 ml-1">Award of achievement for proficiency in Java Enterprise Edition.</span>
                </div>
              </div>
              <div className="p-3 bg-white/5 rounded-xl border border-white/5 flex items-start gap-2">
                <CheckCircle className="w-4 h-4 text-[#87C9C1] shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold text-white">C/C++ Certification | Universal Informatics (Jan-Apr 2025):</span>
                  <span className="text-[#87C9C1]/80 ml-1">Award of achievement for completing structured programming training.</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
