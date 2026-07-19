import { motion, AnimatePresence } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { projects } from "../../data/portfolio";
import { fadeInUp, staggerContainer } from "../../utils/animations";
import { useState } from "react";

const categories = ["All", "Mobile App", "AI & Automation"];

export default function Projects() {
  const [ref, inView] = useInView({ threshold: 0.05, triggerOnce: true });
  const [activeCategory, setActiveCategory] = useState("All");
  const [hoveredProject, setHoveredProject] = useState<number | null>(null);

  const filtered = activeCategory === "All"
    ? projects
    : projects.filter((p) => p.category === activeCategory);

  return (
    <section id="projects" ref={ref} className="section-padding" style={{ position: "relative" }}>
      <div
        style={{
          position: "absolute",
          width: "500px",
          height: "500px",
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(236,72,153,0.04) 0%, transparent 70%)",
          left: "-100px",
          bottom: "0",
          pointerEvents: "none",
        }}
      />

      <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
        <motion.div variants={staggerContainer} initial="hidden" animate={inView ? "visible" : "hidden"}>
          {/* Header */}
          <motion.div variants={fadeInUp} style={{ textAlign: "center", marginBottom: "64px" }}>
            <span className="section-badge" style={{ marginBottom: "20px", display: "inline-flex" }}>🚀 Projects</span>
            <h2 className="section-title" style={{ color: "#f1f5f9", marginBottom: "16px", display: "block" }}>
              Featured <span className="gradient-text">Work</span>
            </h2>
            <p style={{ color: "rgba(148,163,184,0.7)", fontSize: "1rem", maxWidth: "480px", margin: "0 auto 40px" }}>
              Hand-picked projects showcasing my skills and passion for building
            </p>

            {/* Category Filter */}
            <div style={{ display: "flex", gap: "8px", justifyContent: "center", flexWrap: "wrap" }}>
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  style={{
                    padding: "8px 20px",
                    borderRadius: "100px",
                    border: "1px solid",
                    borderColor: activeCategory === cat ? "rgba(139,92,246,0.5)" : "rgba(255,255,255,0.08)",
                    background: activeCategory === cat ? "rgba(139,92,246,0.15)" : "transparent",
                    color: activeCategory === cat ? "#a78bfa" : "rgba(148,163,184,0.6)",
                    fontSize: "0.85rem",
                    fontWeight: 600,
                    fontFamily: "'Space Grotesk', sans-serif",
                    cursor: "pointer",
                    transition: "all 0.25s ease",
                  }}
                >
                  {cat}
                </button>
              ))}
            </div>
          </motion.div>

          {/* Projects Grid */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCategory}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
                gap: "24px",
              }}
            >
              {filtered.map((project, i) => (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1, duration: 0.5, ease: "easeOut" }}
                  onMouseEnter={() => setHoveredProject(project.id)}
                  onMouseLeave={() => setHoveredProject(null)}
                  style={{
                    background: "rgba(10,10,20,0.6)",
                    backdropFilter: "blur(20px)",
                    border: `1px solid`,
                    borderColor: hoveredProject === project.id ? project.accentColor + "40" : "rgba(139,92,246,0.1)",
                    borderRadius: "20px",
                    overflow: "hidden",
                    transition: "all 0.4s ease",
                    transform: hoveredProject === project.id ? "translateY(-8px)" : "translateY(0)",
                    boxShadow: hoveredProject === project.id ? `0 20px 60px ${project.glow}` : "none",
                    display: "flex",
                    flexDirection: "column",
                  }}
                >
                  {/* Project top color band */}
                  <div
                    style={{
                      height: "4px",
                      background: `linear-gradient(90deg, ${project.accentColor}, ${project.accentColor}50)`,
                      transition: "opacity 0.3s ease",
                      opacity: hoveredProject === project.id ? 1 : 0.5,
                    }}
                  />

                  {/* Header */}
                  <div
                    style={{
                      padding: "32px 28px 24px",
                      background: `linear-gradient(135deg, ${project.accentColor}08, transparent)`,
                      display: "flex",
                      alignItems: "flex-start",
                      gap: "16px",
                    }}
                  >
                    {/* Icon */}
                    <div
                      style={{
                        width: "56px",
                        height: "56px",
                        borderRadius: "14px",
                        background: `${project.accentColor}15`,
                        border: `1px solid ${project.accentColor}30`,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontSize: "1.6rem",
                        flexShrink: 0,
                        transition: "all 0.3s ease",
                        boxShadow: hoveredProject === project.id ? `0 0 20px ${project.accentColor}30` : "none",
                      }}
                    >
                      {project.icon}
                    </div>

                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "6px", flexWrap: "wrap" }}>
                        <span
                          style={{
                            padding: "3px 10px",
                            background: `${project.accentColor}15`,
                            border: `1px solid ${project.accentColor}30`,
                            borderRadius: "100px",
                            fontSize: "0.7rem",
                            fontWeight: 600,
                            color: project.accentColor,
                            fontFamily: "'JetBrains Mono', monospace",
                          }}
                        >
                          {project.category}
                        </span>
                        <span
                          style={{
                            padding: "3px 10px",
                            background: "rgba(74,222,128,0.1)",
                            border: "1px solid rgba(74,222,128,0.2)",
                            borderRadius: "100px",
                            fontSize: "0.7rem",
                            fontWeight: 600,
                            color: "#4ade80",
                            fontFamily: "'JetBrains Mono', monospace",
                          }}
                        >
                          {project.status}
                        </span>
                      </div>
                      <h3
                        style={{
                          fontFamily: "'Space Grotesk', sans-serif",
                          fontSize: "1.2rem",
                          fontWeight: 700,
                          color: "#f1f5f9",
                          letterSpacing: "-0.01em",
                          lineHeight: 1.3,
                        }}
                      >
                        {project.title}
                      </h3>
                    </div>
                  </div>

                  {/* Body */}
                  <div style={{ padding: "0 28px 24px", flex: 1 }}>
                    <p style={{ color: "rgba(148,163,184,0.75)", fontSize: "0.88rem", lineHeight: 1.75, marginBottom: "20px" }}>
                      {project.description}
                    </p>

                    {/* Features */}
                    <div style={{ marginBottom: "20px" }}>
                      <p style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.7rem", color: "rgba(148,163,184,0.4)", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: "10px" }}>
                        Key Features
                      </p>
                      <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
                        {project.features.slice(0, 4).map((feature) => (
                          <span
                            key={feature}
                            style={{
                              padding: "3px 10px",
                              background: "rgba(255,255,255,0.03)",
                              border: "1px solid rgba(255,255,255,0.06)",
                              borderRadius: "6px",
                              fontSize: "0.72rem",
                              color: "rgba(148,163,184,0.7)",
                              fontFamily: "'Space Grotesk', sans-serif",
                            }}
                          >
                            {feature}
                          </span>
                        ))}
                        {project.features.length > 4 && (
                          <span style={{ padding: "3px 10px", fontSize: "0.72rem", color: "rgba(148,163,184,0.4)" }}>
                            +{project.features.length - 4} more
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Footer */}
                  <div
                    style={{
                      padding: "16px 28px 24px",
                      borderTop: "1px solid rgba(255,255,255,0.04)",
                      display: "flex",
                      alignItems: "center",
                      gap: "8px",
                      flexWrap: "wrap",
                    }}
                  >
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        style={{
                          padding: "4px 12px",
                          background: "rgba(139,92,246,0.08)",
                          border: "1px solid rgba(139,92,246,0.15)",
                          borderRadius: "100px",
                          fontSize: "0.72rem",
                          fontWeight: 500,
                          color: "#c4b5fd",
                          fontFamily: "'JetBrains Mono', monospace",
                        }}
                      >
                        {t}
                      </span>
                    ))}
                    <motion.a
                      href="https://github.com/rehman1783"
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      style={{
                        marginLeft: "auto",
                        padding: "6px 16px",
                        background: `${project.accentColor}15`,
                        border: `1px solid ${project.accentColor}30`,
                        borderRadius: "8px",
                        color: project.accentColor,
                        fontSize: "0.8rem",
                        fontWeight: 600,
                        fontFamily: "'Space Grotesk', sans-serif",
                        textDecoration: "none",
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "6px",
                        transition: "all 0.25s ease",
                      }}
                    >
                      View ↗
                    </motion.a>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>

          {/* GitHub CTA */}
          <motion.div
            variants={fadeInUp}
            style={{
              marginTop: "56px",
              textAlign: "center",
            }}
          >
            <a
              href="https://github.com/rehman1783"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "10px",
                padding: "14px 32px",
                background: "rgba(255,255,255,0.04)",
                border: "1px solid rgba(255,255,255,0.08)",
                borderRadius: "12px",
                color: "#e2e8f0",
                fontSize: "0.95rem",
                fontWeight: 600,
                fontFamily: "'Space Grotesk', sans-serif",
                textDecoration: "none",
                transition: "all 0.3s ease",
              }}
            >
              <span>⭐</span>
              View All Projects on GitHub
              <span style={{ fontSize: "0.8rem", color: "rgba(148,163,184,0.5)" }}>↗</span>
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
