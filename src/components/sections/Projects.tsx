import { motion, AnimatePresence } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { projects } from "../../data/portfolio";
import { fadeInUp, staggerContainer } from "../../utils/animations";
import { useState } from "react";
import { 
  FolderGit2, 
  Smartphone, 
  Bot, 
  CheckCircle2, 
  ExternalLink, 
  ArrowUpRight,
  Layers,
  Sparkles
} from "lucide-react";
import { Github } from "../icons/GithubIcon";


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
          width: "min(500px, 80vw)",
          height: "min(500px, 80vw)",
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
          <motion.div variants={fadeInUp} style={{ textAlign: "center", marginBottom: "clamp(36px, 6vw, 64px)" }}>
            <span className="section-badge" style={{ marginBottom: "16px", display: "inline-flex" }}>
              <FolderGit2 size={14} />
              <span>Production Portfolio</span>
            </span>
            <h2 className="section-title" style={{ marginBottom: "14px", display: "block" }}>
              Featured <span className="gradient-text">Projects</span>
            </h2>
            <p style={{ color: "#cbd5e1", fontSize: "clamp(0.92rem, 2vw, 1.02rem)", maxWidth: "520px", margin: "0 auto clamp(24px, 4vw, 40px)" }}>
              Commercial-grade mobile applications and automated backend systems built with Clean Architecture
            </p>

            {/* Category Filter Tabs */}
            <div style={{ display: "flex", gap: "8px", justifyContent: "center", flexWrap: "wrap" }}>
              {categories.map((cat) => {
                const count = cat === "All" ? projects.length : projects.filter((p) => p.category === cat).length;
                const isActive = activeCategory === cat;
                return (
                  <button
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    style={{
                      padding: "8px clamp(16px, 3vw, 22px)",
                      borderRadius: "100px",
                      border: isActive ? "1px solid rgba(167, 139, 250, 0.5)" : "1px solid rgba(255, 255, 255, 0.08)",
                      background: isActive ? "linear-gradient(135deg, #7c3aed, #4f46e5)" : "rgba(255, 255, 255, 0.03)",
                      color: isActive ? "#ffffff" : "#cbd5e1",
                      fontSize: "clamp(0.8rem, 2vw, 0.86rem)",
                      fontWeight: 600,
                      fontFamily: "'Space Grotesk', sans-serif",
                      cursor: "pointer",
                      transition: "all 0.25s ease",
                    }}
                  >
                    {cat} ({count})
                  </button>
                );
              })}
            </div>
          </motion.div>

          {/* Projects Grid */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCategory}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 340px), 1fr))",
                gap: "clamp(18px, 3vw, 28px)",
              }}
            >
              {filtered.map((project, i) => {
                const Icon = project.category === "Mobile App" ? Smartphone : Bot;
                return (
                  <motion.div
                    key={project.id}
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.08, duration: 0.45, ease: "easeOut" }}
                    onMouseEnter={() => setHoveredProject(project.id)}
                    onMouseLeave={() => setHoveredProject(null)}
                    className="glass-card"
                    style={{
                      borderRadius: "20px",
                      overflow: "hidden",
                      transition: "all 0.35s ease",
                      display: "flex",
                      flexDirection: "column",
                      borderColor: hoveredProject === project.id ? `${project.accentColor}50` : "rgba(255, 255, 255, 0.08)",
                    }}
                  >
                    {/* Top Accent Band */}
                    <div
                      style={{
                        height: "4px",
                        background: `linear-gradient(90deg, ${project.accentColor}, ${project.accentColor}30)`,
                      }}
                    />

                    {/* Card Header */}
                    <div
                      style={{
                        padding: "clamp(20px, 3.5vw, 28px) clamp(18px, 3vw, 26px) 14px",
                        display: "flex",
                        alignItems: "flex-start",
                        gap: "14px",
                      }}
                    >
                      {/* Icon */}
                      <div
                        style={{
                          width: "48px",
                          height: "48px",
                          borderRadius: "14px",
                          background: `${project.accentColor}18`,
                          border: `1px solid ${project.accentColor}40`,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          color: project.accentColor,
                          flexShrink: 0,
                        }}
                      >
                        <Icon size={22} />
                      </div>

                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div style={{ display: "flex", alignItems: "center", gap: "6px", marginBottom: "6px", flexWrap: "wrap" }}>
                          <span
                            style={{
                              padding: "2px 9px",
                              background: `${project.accentColor}18`,
                              border: `1px solid ${project.accentColor}35`,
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
                              padding: "2px 9px",
                              background: "rgba(74, 222, 128, 0.1)",
                              border: "1px solid rgba(74, 222, 128, 0.25)",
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
                            fontSize: "clamp(1.1rem, 2.5vw, 1.25rem)",
                            fontWeight: 700,
                            color: "#f8fafc",
                            letterSpacing: "-0.01em",
                            lineHeight: 1.25,
                            marginBottom: "2px",
                          }}
                        >
                          {project.title}
                        </h3>
                        <p style={{ fontSize: "0.78rem", color: "#a78bfa", fontWeight: 500 }}>
                          {project.tagline}
                        </p>
                      </div>
                    </div>

                    {/* Card Body */}
                    <div style={{ padding: "0 clamp(18px, 3vw, 26px) clamp(16px, 2.5vw, 22px)", flex: 1 }}>
                      <p style={{ color: "#cbd5e1", fontSize: "clamp(0.83rem, 1.8vw, 0.89rem)", lineHeight: 1.7, marginBottom: "18px" }}>
                        {project.description}
                      </p>

                      {/* Feature Bullet Points */}
                      <div style={{ marginBottom: "18px" }}>
                        <p style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.7rem", color: "#94a3b8", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: "8px" }}>
                          Architecture & Key Deliverables
                        </p>
                        <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                          {project.features.slice(0, 4).map((feature) => (
                            <div
                              key={feature}
                              style={{
                                display: "flex",
                                alignItems: "flex-start",
                                gap: "8px",
                                fontSize: "0.78rem",
                                color: "#cbd5e1",
                                lineHeight: 1.4,
                              }}
                            >
                              <CheckCircle2 size={13} style={{ color: project.accentColor, flexShrink: 0, marginTop: "2px" }} />
                              <span>{feature}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Card Footer */}
                    <div
                      style={{
                        padding: "14px clamp(18px, 3vw, 26px)",
                        borderTop: "1px solid rgba(255, 255, 255, 0.06)",
                        background: "rgba(255, 255, 255, 0.01)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        gap: "10px",
                        flexWrap: "wrap",
                      }}
                    >
                      <div style={{ display: "flex", flexWrap: "wrap", gap: "6px", flex: 1 }}>
                        {project.tech.map((t) => (
                          <span
                            key={t}
                            style={{
                              padding: "2px 8px",
                              background: "rgba(255, 255, 255, 0.03)",
                              border: "1px solid rgba(255, 255, 255, 0.07)",
                              borderRadius: "6px",
                              fontSize: "0.7rem",
                              fontWeight: 500,
                              color: "#cbd5e1",
                              fontFamily: "'JetBrains Mono', monospace",
                            }}
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                      
                      <motion.a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ scale: 1.04 }}
                        whileTap={{ scale: 0.96 }}
                        style={{
                          padding: "6px 14px",
                          background: `${project.accentColor}18`,
                          border: `1px solid ${project.accentColor}40`,
                          borderRadius: "8px",
                          color: project.accentColor,
                          fontSize: "0.8rem",
                          fontWeight: 600,
                          fontFamily: "'Space Grotesk', sans-serif",
                          textDecoration: "none",
                          display: "inline-flex",
                          alignItems: "center",
                          gap: "5px",
                          whiteSpace: "nowrap",
                        }}
                      >
                        <Github size={13} />
                        <span>Source ↗</span>
                      </motion.a>
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>
          </AnimatePresence>

          {/* GitHub Action Footer */}
          <motion.div
            variants={fadeInUp}
            style={{
              marginTop: "clamp(40px, 6vw, 60px)",
              textAlign: "center",
            }}
          >
            <a
              href="https://github.com/rehman1783"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary"
              style={{
                display: "inline-flex",
                padding: "13px clamp(24px, 4vw, 36px)",
                fontSize: "0.92rem",
              }}
            >
              <Github size={16} />
              <span>Explore All Open Source Repositories</span>
              <ArrowUpRight size={16} />
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}


