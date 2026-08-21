import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, Briefcase, FileText } from "lucide-react";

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

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 30);

      const sections = navLinks.map((l) => l.href.slice(1));
      for (const id of [...sections].reverse()) {
        const el = document.getElementById(id);
        if (el && window.scrollY >= el.offsetTop - 140) {
          setActiveSection(id);
          break;
        }
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close mobile menu on resize to desktop
  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth > 960 && menuOpen) {
        setMenuOpen(false);
      }
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [menuOpen]);

  const handleNavClick = (href: string) => {
    setMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.23, 1, 0.32, 1], delay: 2.2 }}
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 1000,
          padding: "0 clamp(12px, 3vw, 24px)",
          transition: "all 0.3s ease",
        }}
      >
        <div
          style={{
            maxWidth: "1280px",
            margin: "0 auto",
            padding: scrolled ? "10px clamp(14px, 3vw, 24px)" : "16px clamp(14px, 3vw, 24px)",
            background: scrolled ? "rgba(7, 8, 16, 0.85)" : "transparent",
            backdropFilter: scrolled ? "blur(20px) saturate(180%)" : "none",
            WebkitBackdropFilter: scrolled ? "blur(20px) saturate(180%)" : "none",
            borderBottom: scrolled ? "1px solid rgba(255, 255, 255, 0.08)" : "none",
            borderRadius: scrolled ? "0 0 16px 16px" : "0",
            boxShadow: scrolled ? "0 10px 30px rgba(0, 0, 0, 0.4)" : "none",
            transition: "all 0.3s ease",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          {/* Logo */}
          <motion.button
            onClick={() => handleNavClick("#hero")}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              gap: "clamp(8px, 2vw, 12px)",
              padding: 0,
            }}
            aria-label="Abdul Rehman Portfolio"
          >
            <div
              style={{
                width: "36px",
                height: "36px",
                borderRadius: "10px",
                background: "linear-gradient(135deg, #7c3aed, #4f46e5)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontFamily: "'JetBrains Mono', monospace",
                fontWeight: 700,
                fontSize: "0.82rem",
                color: "white",
                boxShadow: "0 0 20px rgba(124, 58, 237, 0.4)",
                flexShrink: 0,
              }}
            >
              AR
            </div>
            <div style={{ textAlign: "left" }}>
              <span
                style={{
                  fontFamily: "'Space Grotesk', sans-serif",
                  fontWeight: 700,
                  fontSize: "clamp(0.92rem, 2.5vw, 1.05rem)",
                  color: "#f8fafc",
                  letterSpacing: "-0.02em",
                  whiteSpace: "nowrap",
                  display: "block",
                  lineHeight: 1.1,
                }}
              >
                Abdul Rehman
              </span>
              <span
                style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: "0.68rem",
                  color: "#a78bfa",
                  letterSpacing: "0.04em",
                  display: "block",
                }}
              >
                Senior Flutter Engineer
              </span>
            </div>
          </motion.button>

          {/* Desktop Nav */}
          <nav style={{ display: "flex", alignItems: "center", gap: "4px" }} className="hidden-mobile">
            {navLinks.map((link) => {
              const isActive = activeSection === link.href.slice(1);
              return (
                <button
                  key={link.href}
                  onClick={() => handleNavClick(link.href)}
                  style={{
                    border: "none",
                    cursor: "pointer",
                    padding: "8px 12px",
                    borderRadius: "8px",
                    fontFamily: "'Space Grotesk', sans-serif",
                    fontSize: "0.84rem",
                    fontWeight: isActive ? 600 : 500,
                    color: isActive ? "#ffffff" : "#94a3b8",
                    background: isActive ? "rgba(139, 92, 246, 0.15)" : "transparent",
                    transition: "all 0.2s ease",
                    letterSpacing: "0.01em",
                    position: "relative",
                  }}
                  onMouseEnter={(e) => {
                    if (!isActive) {
                      (e.currentTarget as HTMLButtonElement).style.color = "#f1f5f9";
                      (e.currentTarget as HTMLButtonElement).style.background = "rgba(255, 255, 255, 0.04)";
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (!isActive) {
                      (e.currentTarget as HTMLButtonElement).style.color = "#94a3b8";
                      (e.currentTarget as HTMLButtonElement).style.background = "transparent";
                    }
                  }}
                >
                  {link.label}
                  {isActive && (
                    <motion.div
                      layoutId="activeNavIndicator"
                      style={{
                        position: "absolute",
                        bottom: 0,
                        left: "12px",
                        right: "12px",
                        height: "2px",
                        background: "linear-gradient(90deg, #8b5cf6, #38bdf8)",
                        borderRadius: "2px",
                      }}
                    />
                  )}
                </button>
              );
            })}

            <motion.a
              href="mailto:abdulrehman78ali@gmail.com"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              style={{
                marginLeft: "8px",
                padding: "8px 16px",
                background: "linear-gradient(135deg, #7c3aed, #4f46e5)",
                border: "1px solid rgba(167, 139, 250, 0.35)",
                borderRadius: "10px",
                color: "white",
                fontSize: "0.84rem",
                fontWeight: 600,
                fontFamily: "'Space Grotesk', sans-serif",
                textDecoration: "none",
                boxShadow: "0 0 20px rgba(124, 58, 237, 0.25)",
                display: "inline-flex",
                alignItems: "center",
                gap: "6px",
                whiteSpace: "nowrap",
              }}
            >
              <Mail size={14} />
              Get In Touch
            </motion.a>
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMenuOpen((v) => !v)}
            style={{
              background: menuOpen ? "rgba(139, 92, 246, 0.2)" : "rgba(255, 255, 255, 0.05)",
              border: "1px solid rgba(255, 255, 255, 0.12)",
              borderRadius: "8px",
              padding: "8px",
              cursor: "pointer",
              display: "none",
              flexDirection: "column",
              gap: "4px",
              alignItems: "center",
              justifyContent: "center",
              width: "40px",
              height: "40px",
              transition: "all 0.25s ease",
            }}
            aria-label="Toggle navigation menu"
            className="show-mobile"
          >
            <span
              style={{
                display: "block",
                width: "18px",
                height: "2px",
                background: "#f1f5f9",
                borderRadius: "2px",
                transition: "all 0.3s ease",
                transform: menuOpen ? "translateY(6px) rotate(45deg)" : "none",
              }}
            />
            <span
              style={{
                display: "block",
                width: menuOpen ? "18px" : "14px",
                height: "2px",
                background: "#f1f5f9",
                borderRadius: "2px",
                transition: "all 0.3s ease",
                opacity: menuOpen ? 0 : 1,
              }}
            />
            <span
              style={{
                display: "block",
                width: "18px",
                height: "2px",
                background: "#f1f5f9",
                borderRadius: "2px",
                transition: "all 0.3s ease",
                transform: menuOpen ? "translateY(-6px) rotate(-45deg)" : "none",
              }}
            />
          </button>
        </div>
      </motion.header>

      {/* Mobile Backdrop & Menu */}
      <AnimatePresence>
        {menuOpen && (
          <>
            {/* Backdrop overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={() => setMenuOpen(false)}
              style={{
                position: "fixed",
                inset: 0,
                background: "rgba(3, 3, 8, 0.75)",
                backdropFilter: "blur(8px)",
                WebkitBackdropFilter: "blur(8px)",
                zIndex: 998,
              }}
            />

            {/* Mobile Drawer */}
            <motion.div
              initial={{ opacity: 0, y: -20, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.98 }}
              transition={{ duration: 0.3, ease: [0.23, 1, 0.32, 1] }}
              style={{
                position: "fixed",
                top: "68px",
                left: "12px",
                right: "12px",
                maxHeight: "calc(100vh - 84px)",
                overflowY: "auto",
                background: "rgba(10, 12, 22, 0.98)",
                backdropFilter: "blur(24px)",
                WebkitBackdropFilter: "blur(24px)",
                border: "1px solid rgba(255, 255, 255, 0.12)",
                borderRadius: "16px",
                zIndex: 999,
                padding: "16px",
                display: "flex",
                flexDirection: "column",
                gap: "4px",
                boxShadow: "0 20px 60px rgba(0,0,0,0.7), 0 0 30px rgba(139,92,246,0.15)",
              }}
              className="custom-scrollbar"
            >
              {navLinks.map((link, i) => {
                const isActive = activeSection === link.href.slice(1);
                return (
                  <motion.button
                    key={link.href}
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.03 }}
                    onClick={() => handleNavClick(link.href)}
                    style={{
                      background: isActive ? "rgba(139, 92, 246, 0.15)" : "transparent",
                      border: "none",
                      cursor: "pointer",
                      padding: "12px 16px",
                      borderRadius: "10px",
                      fontFamily: "'Space Grotesk', sans-serif",
                      fontSize: "0.95rem",
                      fontWeight: isActive ? 600 : 500,
                      color: isActive ? "#c4b5fd" : "#cbd5e1",
                      textAlign: "left",
                      width: "100%",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                    }}
                  >
                    <span>{link.label}</span>
                    {isActive && (
                      <span style={{ fontSize: "0.75rem", color: "#8b5cf6" }}>●</span>
                    )}
                  </motion.button>
                );
              })}
              <motion.a
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: navLinks.length * 0.03 }}
                href="mailto:abdulrehman78ali@gmail.com"
                style={{
                  marginTop: "8px",
                  padding: "14px 16px",
                  background: "linear-gradient(135deg, #7c3aed, #4f46e5)",
                  borderRadius: "10px",
                  color: "white",
                  fontSize: "0.95rem",
                  fontWeight: 600,
                  fontFamily: "'Space Grotesk', sans-serif",
                  textDecoration: "none",
                  textAlign: "center",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "8px",
                  boxShadow: "0 0 20px rgba(139,92,246,0.3)",
                }}
              >
                <Mail size={16} />
                Get In Touch
              </motion.a>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <style>{`
        @media (max-width: 960px) {
          .hidden-mobile { display: none !important; }
          .show-mobile { display: flex !important; }
        }
        @media (min-width: 961px) {
          .show-mobile { display: none !important; }
        }
      `}</style>
    </>
  );
}


