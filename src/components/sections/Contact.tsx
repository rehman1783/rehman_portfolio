import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { useState } from "react";
import { developerInfo } from "../../data/portfolio";
import { fadeInUp, staggerContainer } from "../../utils/animations";

export default function Contact() {
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true });
  const [formData, setFormData] = useState({ name: "", email: "", subject: "", message: "" });
  const [copied, setCopied] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);

  const copy = (text: string, type: string) => {
    navigator.clipboard.writeText(text).then(() => {
      setCopied(type);
      setTimeout(() => setCopied(null), 2000);
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);
    // Simulate sending
    setTimeout(() => {
      setSending(false);
      setSubmitted(true);
      setFormData({ name: "", email: "", subject: "", message: "" });
      setTimeout(() => setSubmitted(false), 4000);
    }, 1500);
  };

  const contactMethods = [
    {
      icon: "📧",
      label: "Email",
      value: developerInfo.email,
      href: `mailto:${developerInfo.email}`,
      type: "email",
      color: "#8b5cf6",
    },
    {
      icon: "📞",
      label: "Phone",
      value: developerInfo.phone,
      href: `tel:${developerInfo.phone.replace(/\s/g, "")}`,
      type: "phone",
      color: "#38bdf8",
    },
    {
      icon: "⭐",
      label: "GitHub",
      value: "github.com/rehman1783",
      href: developerInfo.github,
      type: "github",
      color: "#f472b6",
    },
    {
      icon: "📍",
      label: "Location",
      value: "Pakistan",
      href: "#",
      type: "location",
      color: "#34d399",
    },
  ];

  return (
    <section id="contact" ref={ref} className="section-padding" style={{ position: "relative" }}>
      {/* Background */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "radial-gradient(ellipse at center bottom, rgba(139,92,246,0.06) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />

      <div style={{ maxWidth: "1280px", margin: "0 auto", position: "relative", zIndex: 1 }}>
        <motion.div variants={staggerContainer} initial="hidden" animate={inView ? "visible" : "hidden"}>
          {/* Header */}
          <motion.div variants={fadeInUp} style={{ textAlign: "center", marginBottom: "clamp(40px, 6vw, 72px)" }}>
            <span className="section-badge" style={{ marginBottom: "16px", display: "inline-flex" }}>📩 Contact</span>
            <h2 className="section-title" style={{ color: "#f1f5f9", marginBottom: "14px", display: "block" }}>
              Let's <span className="gradient-text">Connect</span>
            </h2>
            <p style={{ color: "rgba(148,163,184,0.75)", fontSize: "clamp(0.9rem, 2vw, 1rem)", maxWidth: "480px", margin: "0 auto" }}>
              Ready to start your project? I'd love to hear from you.
            </p>
          </motion.div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 320px), 1fr))", gap: "clamp(24px, 5vw, 48px)" }}>
            {/* Left: Contact Info */}
            <motion.div variants={fadeInUp}>
              <div style={{ marginBottom: "clamp(20px, 3.5vw, 32px)" }}>
                <h3 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "clamp(1.2rem, 3vw, 1.4rem)", fontWeight: 700, color: "#f1f5f9", marginBottom: "10px" }}>
                  Get In Touch
                </h3>
                <p style={{ color: "rgba(148,163,184,0.75)", lineHeight: 1.8, fontSize: "clamp(0.88rem, 2vw, 0.95rem)" }}>
                  Whether you have a project in mind, want to collaborate, or just want to say hello — my inbox is always open.
                </p>
              </div>

              {/* Contact Methods */}
              <div style={{ display: "flex", flexDirection: "column", gap: "12px", marginBottom: "clamp(24px, 4vw, 40px)" }}>
                {contactMethods.map((method) => (
                  <motion.div
                    key={method.type}
                    whileHover={{ x: 4 }}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "clamp(12px, 2.5vw, 16px)",
                      padding: "clamp(12px, 2.5vw, 16px) clamp(14px, 3vw, 20px)",
                      background: "rgba(10,10,20,0.6)",
                      backdropFilter: "blur(20px)",
                      border: "1px solid rgba(139,92,246,0.1)",
                      borderRadius: "14px",
                      cursor: "pointer",
                      transition: "all 0.3s ease",
                    }}
                    onClick={() => {
                      if (method.type === "email") copy(developerInfo.email, "email");
                      else if (method.type === "phone") copy(developerInfo.phone, "phone");
                      else if (method.href !== "#") window.open(method.href, "_blank");
                    }}
                  >
                    <div
                      style={{
                        width: "40px",
                        height: "40px",
                        borderRadius: "12px",
                        background: `${method.color}15`,
                        border: `1px solid ${method.color}30`,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontSize: "1.15rem",
                        flexShrink: 0,
                      }}
                    >
                      {method.icon}
                    </div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <p style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.68rem", color: "rgba(148,163,184,0.4)", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: "2px" }}>
                        {method.label}
                      </p>
                      <p style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "clamp(0.82rem, 2vw, 0.88rem)", fontWeight: 500, color: "#e2e8f0", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                        {(method.type === "email" && copied === "email") ||
                         (method.type === "phone" && copied === "phone")
                          ? "✅ Copied!"
                          : method.value}
                      </p>
                    </div>
                    {(method.type === "email" || method.type === "phone") && (
                      <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.7rem", color: "rgba(148,163,184,0.35)", flexShrink: 0 }}>
                        {copied === method.type ? "✅" : "Copy"}
                      </span>
                    )}
                    {(method.type === "github" || method.type === "location") && (
                      <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.7rem", color: "rgba(148,163,184,0.35)", flexShrink: 0 }}>
                        {method.type === "github" ? "↗" : "📍"}
                      </span>
                    )}
                  </motion.div>
                ))}
              </div>

              {/* Availability badge */}
              <div
                style={{
                  padding: "clamp(16px, 3vw, 20px) clamp(16px, 3.5vw, 24px)",
                  background: "rgba(74,222,128,0.06)",
                  border: "1px solid rgba(74,222,128,0.2)",
                  borderRadius: "14px",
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
                    animation: "pulse 2s ease-in-out infinite",
                    flexShrink: 0,
                  }}
                />
                <div>
                  <p style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "clamp(0.82rem, 2vw, 0.88rem)", fontWeight: 600, color: "#4ade80", marginBottom: "2px" }}>
                    Available for New Projects
                  </p>
                  <p style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.72rem", color: "rgba(148,163,184,0.5)" }}>
                    Response time: within 24 hours
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Right: Contact Form */}
            <motion.div variants={fadeInUp}>
              <div
                className="glass-card"
                style={{ borderRadius: "20px", padding: "clamp(20px, 4vw, 40px)", position: "relative", overflow: "hidden" }}
              >
                <div style={{ position: "absolute", width: "200px", height: "200px", borderRadius: "50%", background: "radial-gradient(circle, rgba(139,92,246,0.08) 0%, transparent 70%)", top: "-60px", right: "-60px", pointerEvents: "none" }} />

                <h3 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "clamp(1.1rem, 2.5vw, 1.2rem)", fontWeight: 700, color: "#f1f5f9", marginBottom: "clamp(20px, 3.5vw, 32px)" }}>
                  Send a Message
                </h3>

                {submitted ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    style={{ textAlign: "center", padding: "40px 0" }}
                  >
                    <div style={{ fontSize: "3rem", marginBottom: "16px" }}>✅</div>
                    <h4 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "1.2rem", fontWeight: 700, color: "#4ade80", marginBottom: "8px" }}>
                      Message Sent!
                    </h4>
                    <p style={{ color: "rgba(148,163,184,0.7)", fontSize: "0.9rem" }}>
                      Thanks! I'll get back to you within 24 hours.
                    </p>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 180px), 1fr))", gap: "16px" }}>
                      <div>
                        <label style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.68rem", color: "rgba(148,163,184,0.5)", textTransform: "uppercase", letterSpacing: "0.08em", display: "block", marginBottom: "6px" }}>
                          Name *
                        </label>
                        <input
                          type="text"
                          required
                          placeholder="John Doe"
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          className="contact-input"
                        />
                      </div>
                      <div>
                        <label style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.68rem", color: "rgba(148,163,184,0.5)", textTransform: "uppercase", letterSpacing: "0.08em", display: "block", marginBottom: "6px" }}>
                          Email *
                        </label>
                        <input
                          type="email"
                          required
                          placeholder="john@example.com"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          className="contact-input"
                        />
                      </div>
                    </div>

                    <div>
                      <label style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.68rem", color: "rgba(148,163,184,0.5)", textTransform: "uppercase", letterSpacing: "0.08em", display: "block", marginBottom: "6px" }}>
                        Subject
                      </label>
                      <input
                        type="text"
                        placeholder="Project Discussion"
                        value={formData.subject}
                        onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                        className="contact-input"
                      />
                    </div>

                    <div>
                      <label style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.68rem", color: "rgba(148,163,184,0.5)", textTransform: "uppercase", letterSpacing: "0.08em", display: "block", marginBottom: "6px" }}>
                        Message *
                      </label>
                      <textarea
                        required
                        rows={5}
                        placeholder="Tell me about your project..."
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
                      style={{
                        padding: "14px 28px",
                        background: sending ? "rgba(139,92,246,0.4)" : "linear-gradient(135deg, #7c3aed, #4f46e5)",
                        border: "1px solid rgba(139,92,246,0.4)",
                        borderRadius: "12px",
                        color: "white",
                        fontSize: "0.95rem",
                        fontWeight: 700,
                        fontFamily: "'Space Grotesk', sans-serif",
                        cursor: sending ? "not-allowed" : "pointer",
                        boxShadow: sending ? "none" : "0 0 30px rgba(139,92,246,0.3)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        gap: "8px",
                        letterSpacing: "0.02em",
                      }}
                    >
                      {sending ? (
                        <>
                          <span style={{ display: "inline-block", width: "16px", height: "16px", border: "2px solid rgba(255,255,255,0.3)", borderTopColor: "white", borderRadius: "50%", animation: "spin 0.8s linear infinite" }} />
                          Sending...
                        </>
                      ) : (
                        <>
                          Send Message 🚀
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
        @keyframes pulse {
          0%, 100% { box-shadow: 0 0 8px #4ade80; }
          50% { box-shadow: 0 0 16px #4ade80, 0 0 30px rgba(74,222,128,0.3); }
        }
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </section>
  );
}

