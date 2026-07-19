import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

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
      setScrolled(window.scrollY > 40);

      const sections = navLinks.map((l) => l.href.slice(1));
      for (const id of [...sections].reverse()) {
        const el = document.getElementById(id);
        if (el && window.scrollY >= el.offsetTop - 120) {
          setActiveSection(id);
          break;
        }
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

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
        transition={{ duration: 0.7, ease: [0.23, 1, 0.32, 1], delay: 2.4 }}
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 1000,
          padding: "0 24px",
          transition: "all 0.4s ease",
        }}
      >
        <div
          style={{
            maxWidth: "1280px",
            margin: "0 auto",
            padding: scrolled ? "12px 24px" : "20px 24px",
            background: scrolled ? "rgba(3,3,8,0.85)" : "transparent",
            backdropFilter: scrolled ? "blur(20px) saturate(180%)" : "none",
            borderBottom: scrolled ? "1px solid rgba(139,92,246,0.08)" : "none",
            borderRadius: scrolled ? "0 0 16px 16px" : "0",
            transition: "all 0.4s ease",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          {/* Logo */}
          <motion.button
            onClick={() => handleNavClick("#hero")}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              gap: "12px",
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
                letterSpacing: "-0.02em",
              }}
            >
              Abdul Rehman
            </span>
          </motion.button>

          {/* Desktop Nav */}
          <nav style={{ display: "flex", alignItems: "center", gap: "4px" }} className="hidden-mobile">
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => handleNavClick(link.href)}
            style={{
              border: "none",
              cursor: "pointer",
              padding: "8px 14px",
              borderRadius: "8px",
              fontFamily: "'Space Grotesk', sans-serif",
              fontSize: "0.85rem",
              fontWeight: 500,
              color:
                activeSection === link.href.slice(1)
                  ? "#a78bfa"
                  : "rgba(148,163,184,0.8)",
              background:
                activeSection === link.href.slice(1)
                  ? "rgba(139,92,246,0.1)"
                  : "transparent",
                  transition: "all 0.25s ease",
                  letterSpacing: "0.01em",
                }}
                onMouseEnter={(e) => {
                  if (activeSection !== link.href.slice(1)) {
                    (e.target as HTMLButtonElement).style.color = "#e2e8f0";
                    (e.target as HTMLButtonElement).style.background =
                      "rgba(255,255,255,0.04)";
                  }
                }}
                onMouseLeave={(e) => {
                  if (activeSection !== link.href.slice(1)) {
                    (e.target as HTMLButtonElement).style.color =
                      "rgba(148,163,184,0.8)";
                    (e.target as HTMLButtonElement).style.background = "transparent";
                  }
                }}
              >
                {link.label}
              </button>
            ))}

            <motion.a
              href="mailto:abdulrehman78ali@gmail.com"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              style={{
                marginLeft: "8px",
                padding: "8px 20px",
                background: "linear-gradient(135deg, #7c3aed, #4f46e5)",
                border: "1px solid rgba(139,92,246,0.4)",
                borderRadius: "10px",
                color: "white",
                fontSize: "0.85rem",
                fontWeight: 600,
                fontFamily: "'Space Grotesk', sans-serif",
                textDecoration: "none",
                boxShadow: "0 0 20px rgba(139,92,246,0.2)",
                display: "inline-block",
              }}
            >
              Hire Me
            </motion.a>
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMenuOpen((v) => !v)}
            style={{
              background: "rgba(139,92,246,0.1)",
              border: "1px solid rgba(139,92,246,0.2)",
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
            }}
            className="show-mobile"
          >
            {[0, 1, 2].map((i) => (
              <span
                key={i}
                style={{
                  display: "block",
                  width: i === 1 ? "12px" : "18px",
                  height: "2px",
                  background: "#a78bfa",
                  borderRadius: "2px",
                  transition: "all 0.3s ease",
                }}
              />
            ))}
          </button>
        </div>
      </motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            style={{
              position: "fixed",
              top: "72px",
              left: "16px",
              right: "16px",
              background: "rgba(3,3,8,0.95)",
              backdropFilter: "blur(20px)",
              border: "1px solid rgba(139,92,246,0.15)",
              borderRadius: "16px",
              zIndex: 999,
              padding: "16px",
              display: "flex",
              flexDirection: "column",
              gap: "4px",
            }}
          >
            {navLinks.map((link, i) => (
              <motion.button
                key={link.href}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
                onClick={() => handleNavClick(link.href)}
                style={{
                  background:
                    activeSection === link.href.slice(1)
                      ? "rgba(139,92,246,0.1)"
                      : "transparent",
                  border: "none",
                  cursor: "pointer",
                  padding: "12px 16px",
                  borderRadius: "10px",
                  fontFamily: "'Space Grotesk', sans-serif",
                  fontSize: "0.95rem",
                  fontWeight: 500,
                  color:
                    activeSection === link.href.slice(1)
                      ? "#a78bfa"
                      : "rgba(148,163,184,0.8)",
                  textAlign: "left",
                  width: "100%",
                }}
              >
                {link.label}
              </motion.button>
            ))}
            <motion.a
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: navLinks.length * 0.05 }}
              href="mailto:abdulrehman78ali@gmail.com"
              style={{
                marginTop: "8px",
                padding: "12px 16px",
                background: "linear-gradient(135deg, #7c3aed, #4f46e5)",
                borderRadius: "10px",
                color: "white",
                fontSize: "0.95rem",
                fontWeight: 600,
                fontFamily: "'Space Grotesk', sans-serif",
                textDecoration: "none",
                textAlign: "center",
                display: "block",
              }}
            >
              Hire Me
            </motion.a>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        @media (max-width: 900px) {
          .hidden-mobile { display: none !important; }
          .show-mobile { display: flex !important; }
        }
        @media (min-width: 901px) {
          .show-mobile { display: none !important; }
        }
      `}</style>
    </>
  );
}
