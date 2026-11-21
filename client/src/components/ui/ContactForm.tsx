import { useState } from "react";
import { Send, CheckCircle, Mail, User, MessageSquare, Phone, MapPin } from "lucide-react";

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [status, setStatus] = useState<"idle" | "submitting" | "success">("idle");

  // No backend: this opens the visitor's email app with the message pre-filled.
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    const subject = formData.subject || `Portfolio enquiry from ${formData.name}`;
    const body = `${formData.message}\n\n— ${formData.name} (${formData.email})`;
    window.location.href =
      `mailto:mahi.dhuwaviya.04@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setStatus("success");
  };

  return (
    <div id="contact" className="rounded-3xl border border-[#1C3342] bg-[#0F0D0D] p-6 md:p-10 space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl md:text-4xl font-bold text-[#87C9C1]">Get In Touch</h2>
          <p className="text-sm md:text-base text-[#87C9C1]/70 mt-1">
            Have a project in mind or interested in hiring? Send me a message below.
          </p>
        </div>
        <div className="flex flex-wrap gap-4 text-xs font-mono text-[#87C9C1]/80">
          <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/5 border border-white/10">
            <Mail className="w-3.5 h-3.5 text-[#87C9C1]" /> mahi.dhuwaviya.04@gmail.com
          </span>
          <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/5 border border-white/10">
            <Phone className="w-3.5 h-3.5 text-[#87C9C1]" /> +91 9165312530
          </span>
          <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/5 border border-white/10">
            <MapPin className="w-3.5 h-3.5 text-[#87C9C1]" /> Indore, India
          </span>
        </div>
      </div>

      {status === "success" ? (
        <div className="p-8 rounded-2xl bg-[#87C9C1]/10 border border-[#87C9C1]/40 text-center space-y-3 animate-in fade-in">
          <CheckCircle className="w-12 h-12 text-[#87C9C1] mx-auto animate-bounce" />
          <h3 className="text-xl font-bold text-white">Opening your email app…</h3>
          <p className="text-sm text-[#87C9C1]/80">
            Your message is pre-filled. Press send in your email app to deliver it. If nothing opened, email{" "}
            <a href="mailto:mahi.dhuwaviya.04@gmail.com" className="underline text-white">mahi.dhuwaviya.04@gmail.com</a> directly.
          </p>
          <button
            onClick={() => setStatus("idle")}
            className="px-6 py-2.5 rounded-xl bg-[#87C9C1] text-[#0F0D0D] font-bold text-xs font-mono transition-all hover:scale-105"
          >
            Back to Form
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-xs font-mono text-[#87C9C1]/80 flex items-center gap-1.5">
                <User className="w-3.5 h-3.5" /> Your Name *
              </label>
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="John Doe"
                className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-[#87C9C1]/30 text-sm focus:outline-none focus:border-[#87C9C1] transition-all"
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-mono text-[#87C9C1]/80 flex items-center gap-1.5">
                <Mail className="w-3.5 h-3.5" /> Email Address *
              </label>
              <input
                type="email"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="john@example.com"
                className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-[#87C9C1]/30 text-sm focus:outline-none focus:border-[#87C9C1] transition-all"
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-mono text-[#87C9C1]/80 flex items-center gap-1.5">
              <MessageSquare className="w-3.5 h-3.5" /> Subject / Inquiry
            </label>
            <input
              type="text"
              value={formData.subject}
              onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
              placeholder="Backend Role / Project Collaboration"
              className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-[#87C9C1]/30 text-sm focus:outline-none focus:border-[#87C9C1] transition-all"
            />
          </div>

          <div className="space-y-1">
            <label className="text-xs font-mono text-[#87C9C1]/80 flex items-center gap-1.5">
              <MessageSquare className="w-3.5 h-3.5" /> Message *
            </label>
            <textarea
              required
              rows={4}
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              placeholder="Hi Mahi, I'd like to discuss an opportunity..."
              className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-[#87C9C1]/30 text-sm focus:outline-none focus:border-[#87C9C1] transition-all resize-none"
            />
          </div>

          <button
            type="submit"
            disabled={status === "submitting"}
            className="w-full sm:w-auto px-8 py-4 bg-[#87C9C1] text-[#0F0D0D] font-bold rounded-xl shadow-[0_0_20px_rgba(135,201,193,0.3)] hover:scale-105 active:scale-95 transition-all flex items-center justify-center gap-2 font-mono text-sm disabled:opacity-50"
          >
            {status === "submitting" ? (
              <span>Sending...</span>
            ) : (
              <>
                <Send className="w-4 h-4" /> Send via Email
              </>
            )}
          </button>
        </form>
      )}
    </div>
  );
}
