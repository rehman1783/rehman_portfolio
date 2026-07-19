import { motion } from "framer-motion";
import { developerInfo } from "../../data/portfolio";
import { useState, useEffect } from "react";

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
          background: "rgba(3,3,8,0.95)",
          borderTop: "1px solid rgba(139,92,246,0.1)",
          padding: "64px 24px 32px",
          overflow: "hidden",
        }}
      >
        {/* Background decoration */}
        <div
          style={{
            position: "absolute",
            width: "600px",
            height: "300px",
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(139,92,246,0.04) 0%, transparent 70%)",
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
              gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
              gap: "48px",
              marginBottom: "64px",
            }}
          >
            {/* Brand */}
            <div>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "12px",
                  marginBottom: "20px",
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
                    fontWeight: 700,
                    fontSize: "0.85rem",
                    color: "white",
                    boxShadow: "0 0 20px rgba(139,92,246,0.3)",
                  }}
                >
                  AR
                </div>
                <span
                  style={{
                    fontFamily: "'Space Grotesk', sans-serif",
                    fontWeight: 700,
                    fontSize: "1rem",
                    color: "#f1f5f9",
                  }}
                >
                  Abdul Rehman
                </span>
              </div>
              <p
                style={{
                  color: "rgba(148,163,184,0.6)",
                  fontSize: "0.88rem",
                  lineHeight: 1.75,
                  marginBottom: "24px",
                  maxWidth: "280px",
                }}
              >
                Senior Flutter Developer crafting beautiful, performant cross-platform mobile experiences.
              </p>
              {/* Social links */}
              <div style={{ display: "flex", gap: "12px" }}>
                <a
                  href={developerInfo.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    width: "36px",
                    height: "36px",
                    borderRadius: "8px",
                    background: "rgba(255,255,255,0.04)",
                    border: "1px solid rgba(255,255,255,0.08)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "1rem",
                    textDecoration: "none",
                    transition: "all 0.25s ease",
                  }}
                >
                  ⭐
                </a>
                <a
                  href={`mailto:${developerInfo.email}`}
                  style={{
                    width: "36px",
                    height: "36px",
                    borderRadius: "8px",
                    background: "rgba(255,255,255,0.04)",
                    border: "1px solid rgba(255,255,255,0.08)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "1rem",
                    textDecoration: "none",
                    transition: "all 0.25s ease",
                  }}
                >
                  📧
                </a>
                <a
                  href={`tel:${developerInfo.phone.replace(/\s/g, "")}`}
                  style={{
                    width: "36px",
                    height: "36px",
                    borderRadius: "8px",
                    background: "rgba(255,255,255,0.04)",
                    border: "1px solid rgba(255,255,255,0.08)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "1rem",
                    textDecoration: "none",
                    transition: "all 0.25s ease",
                  }}
                >
                  📞
                </a>
              </div>
            </div>

            {/* Navigation */}
            <div>
              <h4
                style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: "0.7rem",
                  fontWeight: 600,
                  color: "rgba(148,163,184,0.4)",
                  textTransform: "uppercase",
                  letterSpacing: "0.12em",
                  marginBottom: "20px",
                }}
              >
                Navigation
              </h4>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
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
                      color: "rgba(148,163,184,0.6)",
                      fontSize: "0.88rem",
                      fontFamily: "'Space Grotesk', sans-serif",
                      fontWeight: 500,
                      padding: "4px 0",
                      transition: "color 0.2s ease",
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.color = "#a78bfa")}
                    onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(148,163,184,0.6)")}
                  >
                    {link.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Contact */}
            <div>
              <h4
                style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: "0.7rem",
                  fontWeight: 600,
                  color: "rgba(148,163,184,0.4)",
                  textTransform: "uppercase",
                  letterSpacing: "0.12em",
                  marginBottom: "20px",
                }}
              >
                Contact
              </h4>
              <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                {[
                  { icon: "📧", value: developerInfo.email },
                  { icon: "📞", value: developerInfo.phone },
                  { icon: "📍", value: "Pakistan" },
                ].map((item) => (
                  <div
                    key={item.value}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "10px",
                      color: "rgba(148,163,184,0.6)",
                    }}
                  >
                    <span style={{ fontSize: "0.9rem" }}>{item.icon}</span>
                    <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.78rem" }}>
                      {item.value}
                    </span>
                  </div>
                ))}
              </div>

              {/* Availability */}
              <div
                style={{
                  marginTop: "24px",
                  padding: "12px 16px",
                  background: "rgba(74,222,128,0.06)",
                  border: "1px solid rgba(74,222,128,0.15)",
                  borderRadius: "10px",
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                }}
              >
                <div style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#4ade80", boxShadow: "0 0 8px #4ade80", flexShrink: 0 }} />
                <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.75rem", color: "#4ade80" }}>
                  Available for hire
                </span>
              </div>
            </div>
          </div>

          {/* Divider */}
          <div style={{ height: "1px", background: "rgba(139,92,246,0.1)", marginBottom: "32px" }} />

          {/* Bottom */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              flexWrap: "wrap",
              gap: "16px",
            }}
          >
            <p style={{ color: "rgba(148,163,184,0.4)", fontSize: "0.82rem", fontFamily: "'Space Grotesk', sans-serif" }}>
              © {new Date().getFullYear()} Abdul Rehman. Built with ❤️ using React & Tailwind CSS
            </p>
            <div style={{ display: "flex", gap: "24px", flexWrap: "wrap" }}>
              {["Flutter", "React", "TypeScript", "Framer Motion"].map((tech) => (
                <span
                  key={tech}
                  style={{
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: "0.72rem",
                    color: "rgba(148,163,184,0.3)",
                  }}
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </footer>

      {/* Back to Top */}
      <motion.button
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: showBackToTop ? 1 : 0, scale: showBackToTop ? 1 : 0 }}
        transition={{ duration: 0.3 }}
        onClick={scrollToTop}
        className="back-to-top"
        aria-label="Back to top"
      >
        <span style={{ fontSize: "1rem", lineHeight: 1 }}>↑</span>
      </motion.button>
    </>
  );
}
