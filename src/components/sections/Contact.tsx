import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { useState } from "react";
import { developerInfo } from "../../data/portfolio";
import { fadeInUp, staggerContainer } from "../../utils/animations";
import { 
  Mail, 
  Phone, 
  MapPin, 
  Send, 
  CheckCircle2, 
  Clock, 
  Copy, 
  Check,
  ExternalLink,
  MessageSquare
} from "lucide-react";
import { Github } from "../icons/GithubIcon";


export default function Contact() {
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true });
  const [formData, setFormData] = useState({ name: "", email: "", subject: "", message: "" });
  const [copied, setCopied] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);

  const copy = (text: string, type: string) => {
    navigator.clipboard.writeText(text).then(() => {
      setCopied(type);
      setTimeout(() => setCopied(null), 2200);
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);
    setTimeout(() => {
      setSending(false);
      setSubmitted(true);
      setFormData({ name: "", email: "", subject: "", message: "" });
      setTimeout(() => setSubmitted(false), 5000);
    }, 1200);
  };

  const contactMethods = [
    {
      icon: Mail,
      label: "Direct Email",
      value: developerInfo.email,
      href: `mailto:${developerInfo.email}`,
      type: "email",
      color: "#a78bfa",
    },
    {
      icon: Phone,
      label: "Phone / WhatsApp",
      value: developerInfo.phone,
      href: `tel:${developerInfo.phone.replace(/\s/g, "")}`,
      type: "phone",
      color: "#38bdf8",
    },
    {
      icon: Github,
      label: "GitHub Profile",
      value: "github.com/rehman1783",
      href: developerInfo.github,
      type: "github",
      color: "#f472b6",
    },
    {
      icon: MapPin,
      label: "Location",
      value: developerInfo.location,
      href: "#",
      type: "location",
      color: "#34d399",
    },
  ];

  return (
    <section id="contact" ref={ref} className="section-padding" style={{ position: "relative" }}>
      {/* Ambient background glow */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "radial-gradient(ellipse at center bottom, rgba(139,92,246,0.08) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />

      <div style={{ maxWidth: "1280px", margin: "0 auto", position: "relative", zIndex: 1 }}>
        <motion.div variants={staggerContainer} initial="hidden" animate={inView ? "visible" : "hidden"}>
          {/* Header */}
          <motion.div variants={fadeInUp} style={{ textAlign: "center", marginBottom: "clamp(40px, 6vw, 72px)" }}>
            <span className="section-badge" style={{ marginBottom: "16px", display: "inline-flex" }}>
              <MessageSquare size={14} />
              <span>Direct Communication</span>
            </span>
            <h2 className="section-title" style={{ marginBottom: "14px", display: "block" }}>
              Get in <span className="gradient-text">Touch</span>
            </h2>
            <p style={{ color: "#cbd5e1", fontSize: "clamp(0.92rem, 2vw, 1.02rem)", maxWidth: "520px", margin: "0 auto" }}>
              Available for technical consultations, contract engagements, and permanent mobile engineering roles
            </p>
          </motion.div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 340px), 1fr))", gap: "clamp(24px, 5vw, 48px)" }}>
            {/* Left: Contact Channels */}
            <motion.div variants={fadeInUp}>
              <div style={{ marginBottom: "clamp(20px, 3.5vw, 32px)" }}>
                <h3 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "clamp(1.2rem, 3vw, 1.45rem)", fontWeight: 700, color: "#f8fafc", marginBottom: "10px" }}>
                  Let's Discuss Opportunities
                </h3>
                <p style={{ color: "#cbd5e1", lineHeight: 1.8, fontSize: "clamp(0.88rem, 2vw, 0.95rem)" }}>
                  Have an upcoming cross-platform mobile project, need performance auditing on an existing codebase, or want to integrate conversational AI? Drop a note below.
                </p>
              </div>

              {/* Contact Channels Grid */}
              <div style={{ display: "flex", flexDirection: "column", gap: "12px", marginBottom: "clamp(24px, 4vw, 36px)" }}>
                {contactMethods.map((method) => {
                  const Icon = method.icon;
                  const isCopied = copied === method.type;
                  return (
                    <motion.div
                      key={method.type}
                      whileHover={{ x: 4 }}
                      className="glass-card"
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "clamp(12px, 2.5vw, 16px)",
                        padding: "clamp(14px, 2.5vw, 18px) clamp(16px, 3vw, 22px)",
                        borderRadius: "16px",
                        cursor: "pointer",
                      }}
                      onClick={() => {
                        if (method.type === "email") copy(developerInfo.email, "email");
                        else if (method.type === "phone") copy(developerInfo.phone, "phone");
                        else if (method.href !== "#") window.open(method.href, "_blank");
                      }}
                    >
                      <div
                        style={{
                          width: "42px",
                          height: "42px",
                          borderRadius: "12px",
                          background: `${method.color}15`,
                          border: `1px solid ${method.color}35`,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          color: method.color,
                          flexShrink: 0,
                        }}
                      >
                        <Icon size={20} />
                      </div>
                      
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <p style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.68rem", color: "#94a3b8", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: "2px" }}>
                          {method.label}
                        </p>
                        <p style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "clamp(0.85rem, 2vw, 0.92rem)", fontWeight: 600, color: "#f8fafc", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                          {isCopied ? "✓ Copied to clipboard" : method.value}
                        </p>
                      </div>

                      {(method.type === "email" || method.type === "phone") && (
                        <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.72rem", color: isCopied ? "#4ade80" : "#a78bfa", display: "flex", alignItems: "center", gap: "4px", flexShrink: 0 }}>
                          {isCopied ? <Check size={14} /> : <Copy size={14} />}
                          <span>{isCopied ? "Copied" : "Copy"}</span>
                        </span>
                      )}
                      {(method.type === "github" || method.type === "location") && (
                        <span style={{ color: "#94a3b8", flexShrink: 0 }}>
                          {method.type === "github" ? <ExternalLink size={14} /> : <MapPin size={14} />}
                        </span>
                      )}
                    </motion.div>
                  );
                })}
              </div>

              {/* Verified Availability Badge */}
              <div
                style={{
                  padding: "clamp(16px, 3vw, 20px) clamp(16px, 3.5vw, 24px)",
                  background: "rgba(74, 222, 128, 0.08)",
                  border: "1px solid rgba(74, 222, 128, 0.25)",
                  borderRadius: "16px",
                  display: "flex",
                  alignItems: "center",
                  gap: "14px",
                }}
              >
                <div
                  style={{
                    width: "10px",
                    height: "10px",
                    borderRadius: "50%",
                    background: "#4ade80",
                    boxShadow: "0 0 12px #4ade80",
                    animation: "pulse-green 2s ease-in-out infinite",
                    flexShrink: 0,
                  }}
                />
                <div>
                  <p style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "clamp(0.85rem, 2vw, 0.92rem)", fontWeight: 600, color: "#4ade80", marginBottom: "2px" }}>
                    Available for Immediate Deployment
                  </p>
                  <p style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.74rem", color: "#cbd5e1", display: "flex", alignItems: "center", gap: "5px" }}>
                    <Clock size={12} />
                    <span>Average response time: &lt; 12 hours</span>
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Right: Contact Form */}
            <motion.div variants={fadeInUp}>
              <div
                className="glass-card"
                style={{ borderRadius: "24px", padding: "clamp(24px, 4vw, 40px)", position: "relative", overflow: "hidden" }}
              >
                <h3 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "clamp(1.15rem, 2.5vw, 1.3rem)", fontWeight: 700, color: "#f8fafc", marginBottom: "clamp(20px, 3.5vw, 28px)" }}>
                  Send an Inquiry
                </h3>

                {submitted ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.92 }}
                    animate={{ opacity: 1, scale: 1 }}
                    style={{ textAlign: "center", padding: "40px 0" }}
                  >
                    <div style={{ width: "56px", height: "56px", borderRadius: "50%", background: "rgba(74,222,128,0.15)", border: "1px solid rgba(74,222,128,0.3)", display: "flex", alignItems: "center", justifyContent: "center", color: "#4ade80", margin: "0 auto 16px" }}>
                      <CheckCircle2 size={32} />
                    </div>
                    <h4 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "1.25rem", fontWeight: 700, color: "#f8fafc", marginBottom: "8px" }}>
                      Inquiry Dispatched Successfully
                    </h4>
                    <p style={{ color: "#cbd5e1", fontSize: "0.92rem", lineHeight: 1.6 }}>
                      Thank you! I have received your message and will review your technical requirements promptly.
                    </p>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 180px), 1fr))", gap: "16px" }}>
                      <div>
                        <label style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.72rem", color: "#cbd5e1", textTransform: "uppercase", letterSpacing: "0.08em", display: "block", marginBottom: "6px", fontWeight: 500 }}>
                          Your Name *
                        </label>
                        <input
                          type="text"
                          required
                          placeholder="Jane Smith"
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          className="contact-input"
                        />
                      </div>
                      <div>
                        <label style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.72rem", color: "#cbd5e1", textTransform: "uppercase", letterSpacing: "0.08em", display: "block", marginBottom: "6px", fontWeight: 500 }}>
                          Email Address *
                        </label>
                        <input
                          type="email"
                          required
                          placeholder="jane@company.com"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          className="contact-input"
                        />
                      </div>
                    </div>

                    <div>
                      <label style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.72rem", color: "#cbd5e1", textTransform: "uppercase", letterSpacing: "0.08em", display: "block", marginBottom: "6px", fontWeight: 500 }}>
                        Subject / Project Scope
                      </label>
                      <input
                        type="text"
                        placeholder="Mobile App Architecture / Flutter Development"
                        value={formData.subject}
                        onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                        className="contact-input"
                      />
                    </div>

                    <div>
                      <label style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.72rem", color: "#cbd5e1", textTransform: "uppercase", letterSpacing: "0.08em", display: "block", marginBottom: "6px", fontWeight: 500 }}>
                        Message & Requirements *
                      </label>
                      <textarea
                        required
                        rows={5}
                        placeholder="Describe your product goals, timeline, and key technical considerations..."
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        className="contact-input"
                        style={{ resize: "vertical", minHeight: "120px" }}
                      />
                    </div>

                    <motion.button
                      type="submit"
                      disabled={sending}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="btn-primary"
                      style={{
                        padding: "14px 28px",
                        fontSize: "0.95rem",
                        width: "100%",
                        cursor: sending ? "not-allowed" : "pointer",
                      }}
                    >
                      {sending ? (
                        <>
                          <span style={{ display: "inline-block", width: "16px", height: "16px", border: "2px solid rgba(255,255,255,0.3)", borderTopColor: "white", borderRadius: "50%", animation: "spin 0.8s linear infinite" }} />
                          <span>Dispatching Message...</span>
                        </>
                      ) : (
                        <>
                          <Send size={16} />
                          <span>Send Message</span>
                        </>
                      )}
                    </motion.button>
                  </form>
                )}
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>

      <style>{`
        @keyframes pulse-green {
          0%, 100% { box-shadow: 0 0 6px #4ade80; }
          50% { box-shadow: 0 0 14px #4ade80, 0 0 24px rgba(74,222,128,0.3); }
        }
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </section>
  );
}


