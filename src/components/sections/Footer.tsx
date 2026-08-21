import { motion } from "framer-motion";
import { developerInfo } from "../../data/portfolio";
import { useState, useEffect } from "react";
import { 
  Mail, 
  Phone, 
  MapPin, 
  ArrowUp, 
  Smartphone,
  CheckCircle2,
  ExternalLink
} from "lucide-react";
import { Github } from "../icons/GithubIcon";


export default function Footer() {
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowBackToTop(window.scrollY > 400);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  const navLinks = [
    { label: "Home", href: "#hero" },
    { label: "About", href: "#about" },
    { label: "Experience", href: "#experience" },
    { label: "Skills", href: "#skills" },
    { label: "Projects", href: "#projects" },
    { label: "Services", href: "#services" },
    { label: "GitHub", href: "#github" },
    { label: "Contact", href: "#contact" },
  ];

  const handleNavClick = (href: string) => {
    const target = document.querySelector(href);
    if (target) target.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <footer
        style={{
          position: "relative",
          background: "#080b14",
          borderTop: "1px solid rgba(255, 255, 255, 0.08)",
          padding: "clamp(48px, 6vw, 64px) clamp(16px, 3vw, 24px) clamp(24px, 4vw, 32px)",
          overflow: "hidden",
        }}
      >
        {/* Background ambient lighting */}
        <div
          style={{
            position: "absolute",
            width: "min(600px, 90vw)",
            height: "min(300px, 50vw)",
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(139,92,246,0.05) 0%, transparent 70%)",
            top: "-100px",
            left: "50%",
            transform: "translateX(-50%)",
            pointerEvents: "none",
          }}
        />

        <div style={{ maxWidth: "1280px", margin: "0 auto", position: "relative", zIndex: 1 }}>
          {/* Top section */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 240px), 1fr))",
              gap: "clamp(32px, 5vw, 48px)",
              marginBottom: "clamp(40px, 6vw, 56px)",
            }}
          >
            {/* Brand Column */}
            <div>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "12px",
                  marginBottom: "16px",
                }}
              >
                <div
                  style={{
                    width: "40px",
                    height: "40px",
                    borderRadius: "10px",
                    background: "linear-gradient(135deg, #7c3aed, #4f46e5)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontFamily: "'JetBrains Mono', monospace",
                    fontWeight: 800,
                    fontSize: "0.85rem",
                    color: "white",
                    boxShadow: "0 0 20px rgba(124,58,237,0.35)",
                  }}
                >
                  AR
                </div>
                <div>
                  <span
                    style={{
                      fontFamily: "'Space Grotesk', sans-serif",
                      fontWeight: 700,
                      fontSize: "1.05rem",
                      color: "#f8fafc",
                      display: "block",
                    }}
                  >
                    Abdul Rehman
                  </span>
                  <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.72rem", color: "#a78bfa" }}>
                    Flutter & Mobile Engineer
                  </span>
                </div>
              </div>
              
              <p
                style={{
                  color: "#cbd5e1",
                  fontSize: "clamp(0.84rem, 1.8vw, 0.9rem)",
                  lineHeight: 1.7,
                  marginBottom: "20px",
                  maxWidth: "320px",
                }}
              >
                Senior Flutter Developer building commercial mobile applications with Clean Architecture, robust state management, and cloud backend integrations.
              </p>
              
              {/* Social Channels */}
              <div style={{ display: "flex", gap: "10px" }}>
                <a
                  href={developerInfo.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub Profile"
                  style={{
                    width: "38px",
                    height: "38px",
                    borderRadius: "10px",
                    background: "rgba(255,255,255,0.04)",
                    border: "1px solid rgba(255,255,255,0.08)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "#f8fafc",
                    textDecoration: "none",
                    transition: "all 0.25s ease",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = "rgba(139,92,246,0.5)";
                    e.currentTarget.style.background = "rgba(139,92,246,0.15)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = "rgba(255,255,255,0.08)";
                    e.currentTarget.style.background = "rgba(255,255,255,0.04)";
                  }}
                >
                  <Github size={18} />
                </a>
                <a
                  href={`mailto:${developerInfo.email}`}
                  aria-label="Send Direct Email"
                  style={{
                    width: "38px",
                    height: "38px",
                    borderRadius: "10px",
                    background: "rgba(255,255,255,0.04)",
                    border: "1px solid rgba(255,255,255,0.08)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "#f8fafc",
                    textDecoration: "none",
                    transition: "all 0.25s ease",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = "rgba(139,92,246,0.5)";
                    e.currentTarget.style.background = "rgba(139,92,246,0.15)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = "rgba(255,255,255,0.08)";
                    e.currentTarget.style.background = "rgba(255,255,255,0.04)";
                  }}
                >
                  <Mail size={18} />
                </a>
                <a
                  href={`tel:${developerInfo.phone.replace(/\s/g, "")}`}
                  aria-label="Call Developer"
                  style={{
                    width: "38px",
                    height: "38px",
                    borderRadius: "10px",
                    background: "rgba(255,255,255,0.04)",
                    border: "1px solid rgba(255,255,255,0.08)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "#f8fafc",
                    textDecoration: "none",
                    transition: "all 0.25s ease",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = "rgba(139,92,246,0.5)";
                    e.currentTarget.style.background = "rgba(139,92,246,0.15)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = "rgba(255,255,255,0.08)";
                    e.currentTarget.style.background = "rgba(255,255,255,0.04)";
                  }}
                >
                  <Phone size={18} />
                </a>
              </div>
            </div>

            {/* Navigation Column */}
            <div>
              <h4
                style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: "0.74rem",
                  fontWeight: 600,
                  color: "#a78bfa",
                  textTransform: "uppercase",
                  letterSpacing: "0.1em",
                  marginBottom: "16px",
                }}
              >
                Quick Links
              </h4>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(2, 1fr)",
                  gap: "8px",
                }}
              >
                {navLinks.map((link) => (
                  <button
                    key={link.href}
                    onClick={() => handleNavClick(link.href)}
                    style={{
                      background: "none",
                      border: "none",
                      cursor: "pointer",
                      textAlign: "left",
                      color: "#cbd5e1",
                      fontSize: "clamp(0.82rem, 1.8vw, 0.88rem)",
                      fontFamily: "'Space Grotesk', sans-serif",
                      fontWeight: 500,
                      padding: "4px 0",
                      transition: "color 0.2s ease",
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.color = "#ffffff")}
                    onMouseLeave={(e) => (e.currentTarget.style.color = "#cbd5e1")}
                  >
                    {link.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Direct Contact Column */}
            <div>
              <h4
                style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: "0.74rem",
                  fontWeight: 600,
                  color: "#a78bfa",
                  textTransform: "uppercase",
                  letterSpacing: "0.1em",
                  marginBottom: "16px",
                }}
              >
                Direct Contact
              </h4>
              <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "10px", color: "#cbd5e1" }}>
                  <Mail size={15} style={{ color: "#a78bfa", flexShrink: 0 }} />
                  <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.8rem" }}>
                    {developerInfo.email}
                  </span>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: "10px", color: "#cbd5e1" }}>
                  <Phone size={15} style={{ color: "#38bdf8", flexShrink: 0 }} />
                  <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.8rem" }}>
                    {developerInfo.phone}
                  </span>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: "10px", color: "#cbd5e1" }}>
                  <MapPin size={15} style={{ color: "#34d399", flexShrink: 0 }} />
                  <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.8rem" }}>
                    {developerInfo.location}
                  </span>
                </div>
              </div>

              {/* Status Badge */}
              <div
                style={{
                  marginTop: "20px",
                  padding: "8px 14px",
                  background: "rgba(74, 222, 128, 0.08)",
                  border: "1px solid rgba(74, 222, 128, 0.2)",
                  borderRadius: "100px",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "8px",
                }}
              >
                <div style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#4ade80", boxShadow: "0 0 8px #4ade80", flexShrink: 0 }} />
                <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.72rem", color: "#4ade80", fontWeight: 600 }}>
                  Open to Full-Time & Contracts
                </span>
              </div>
            </div>
          </div>

          {/* Divider */}
          <div style={{ height: "1px", background: "rgba(255, 255, 255, 0.06)", marginBottom: "28px" }} />

          {/* Bottom Bar */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              flexWrap: "wrap",
              gap: "14px",
            }}
          >
            <p style={{ color: "#cbd5e1", fontSize: "clamp(0.78rem, 1.6vw, 0.84rem)", fontFamily: "'Space Grotesk', sans-serif" }}>
              © {new Date().getFullYear()} Abdul Rehman. Engineered with Clean Architecture & Modern Web Standards.
            </p>
            <div style={{ display: "flex", gap: "clamp(12px, 2.5vw, 20px)", flexWrap: "wrap" }}>
              {["Flutter", "Clean Architecture", "Firebase", "FastAPI", "React"].map((tech) => (
                <span
                  key={tech}
                  style={{
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: "0.72rem",
                    color: "#94a3b8",
                  }}
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </footer>

      {/* Back to Top Button */}
      <motion.button
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: showBackToTop ? 1 : 0, scale: showBackToTop ? 1 : 0 }}
        transition={{ duration: 0.25 }}
        onClick={scrollToTop}
        className="back-to-top"
        aria-label="Back to top"
        style={{
          width: "44px",
          height: "44px",
          borderRadius: "12px",
          background: "linear-gradient(135deg, #7c3aed, #4f46e5)",
          border: "1px solid rgba(255, 255, 255, 0.2)",
          color: "white",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          cursor: "pointer",
          boxShadow: "0 0 20px rgba(124,58,237,0.4)",
        }}
      >
        <ArrowUp size={18} />
      </motion.button>
    </>
  );
}


