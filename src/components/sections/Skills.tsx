import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { skillsList, skillCategories, techStack, SkillItem } from "../../data/portfolio";
import { fadeInUp, staggerContainer } from "../../utils/animations";
import { 
  Cpu, 
  Smartphone, 
  Layers, 
  Server, 
  Bot, 
  Terminal, 
  Sparkles,
  CheckCircle2,
  Code2
} from "lucide-react";

const categoryIconMap = {
  mobile: Smartphone,
  architecture: Layers,
  backend: Server,
  ai: Bot,
};

function SkillCard({ skill, index, inView }: {
  skill: SkillItem;
  index: number;
  inView: boolean;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
      transition={{ delay: index * 0.04 + 0.1, duration: 0.4, ease: "easeOut" }}
      className="glass-card"
      style={{
        padding: "clamp(16px, 2.5vw, 22px)",
        borderRadius: "16px",
        cursor: "default",
      }}
      whileHover={{ y: -3, borderColor: "rgba(139,92,246,0.3)" }}
    >
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "12px" }}>
        <span style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "clamp(0.86rem, 2vw, 0.94rem)", fontWeight: 600, color: "#f8fafc" }}>
          {skill.name}
        </span>
        <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.78rem", fontWeight: 600, color: skill.color }}>
          {skill.level}%
        </span>
      </div>
      <div className="skill-bar" style={{ height: "5px", background: "rgba(255, 255, 255, 0.05)" }}>
        <motion.div
          initial={{ width: "0%" }}
          animate={inView ? { width: `${skill.level}%` } : { width: "0%" }}
          transition={{ delay: index * 0.04 + 0.25, duration: 0.9, ease: "easeOut" }}
          style={{
            height: "100%",
            borderRadius: "100px",
            background: `linear-gradient(90deg, ${skill.color}99, ${skill.color})`,
            position: "relative",
            overflow: "hidden",
            boxShadow: `0 0 10px ${skill.color}40`,
          }}
        />
      </div>
    </motion.div>
  );
}

export default function Skills() {
  const [ref, inView] = useInView({ threshold: 0.05, triggerOnce: true });
  const [activeCategory, setActiveCategory] = useState<string>("all");

  const filteredSkills = activeCategory === "all"
    ? skillsList
    : skillsList.filter((s) => s.category === activeCategory);

  return (
    <section id="skills" ref={ref} className="section-padding" style={{ position: "relative" }}>
      <div
        style={{
          position: "absolute",
          width: "min(600px, 90vw)",
          height: "min(600px, 90vw)",
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(139,92,246,0.05) 0%, transparent 70%)",
          right: "-200px",
          top: "50%",
          transform: "translateY(-50%)",
          pointerEvents: "none",
        }}
      />

      <div className="dot-grid-bg" style={{ position: "absolute", inset: 0, opacity: 0.25, pointerEvents: "none" }} />

      <div style={{ maxWidth: "1280px", margin: "0 auto", position: "relative", zIndex: 1 }}>
        <motion.div variants={staggerContainer} initial="hidden" animate={inView ? "visible" : "hidden"}>
          {/* Header */}
          <motion.div variants={fadeInUp} style={{ textAlign: "center", marginBottom: "clamp(36px, 5vw, 56px)" }}>
            <span className="section-badge" style={{ marginBottom: "16px", display: "inline-flex" }}>
              <Cpu size={14} />
              <span>Technical Arsenal</span>
            </span>
            <h2 className="section-title" style={{ marginBottom: "14px", display: "block" }}>
              Skills & <span className="gradient-text">Proficiencies</span>
            </h2>
            <p style={{ color: "#cbd5e1", fontSize: "clamp(0.92rem, 2vw, 1.02rem)", maxWidth: "520px", margin: "0 auto" }}>
              Core frameworks, architectures, and development tools leveraged in production systems
            </p>
          </motion.div>

          {/* Category Filter Pills */}
          <motion.div
            variants={fadeInUp}
            style={{
              display: "flex",
              justifyContent: "center",
              flexWrap: "wrap",
              gap: "8px",
              marginBottom: "clamp(32px, 5vw, 48px)",
            }}
          >
            <button
              onClick={() => setActiveCategory("all")}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "6px",
                padding: "8px 18px",
                borderRadius: "100px",
                fontSize: "0.82rem",
                fontFamily: "'Space Grotesk', sans-serif",
                fontWeight: 600,
                cursor: "pointer",
                border: activeCategory === "all" ? "1px solid rgba(167, 139, 250, 0.5)" : "1px solid rgba(255, 255, 255, 0.08)",
                background: activeCategory === "all" ? "linear-gradient(135deg, #7c3aed, #4f46e5)" : "rgba(255, 255, 255, 0.03)",
                color: activeCategory === "all" ? "#ffffff" : "#cbd5e1",
                transition: "all 0.25s ease",
              }}
            >
              <Code2 size={14} />
              <span>All Competencies ({skillsList.length})</span>
            </button>

            {skillCategories.map((cat) => {
              const Icon = categoryIconMap[cat.id as keyof typeof categoryIconMap] || Code2;
              const count = skillsList.filter((s) => s.category === cat.id).length;
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "6px",
                    padding: "8px 18px",
                    borderRadius: "100px",
                    fontSize: "0.82rem",
                    fontFamily: "'Space Grotesk', sans-serif",
                    fontWeight: 600,
                    cursor: "pointer",
                    border: isActive ? "1px solid rgba(167, 139, 250, 0.5)" : "1px solid rgba(255, 255, 255, 0.08)",
                    background: isActive ? "linear-gradient(135deg, #7c3aed, #4f46e5)" : "rgba(255, 255, 255, 0.03)",
                    color: isActive ? "#ffffff" : "#cbd5e1",
                    transition: "all 0.25s ease",
                  }}
                >
                  <Icon size={14} />
                  <span>{cat.label} ({count})</span>
                </button>
              );
            })}
          </motion.div>

          {/* Filtered Skills Grid */}
          <motion.div
            layout
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 260px), 1fr))",
              gap: "14px",
              marginBottom: "clamp(48px, 7vw, 72px)",
            }}
          >
            <AnimatePresence mode="popLayout">
              {filteredSkills.map((skill, i) => (
                <SkillCard key={skill.name} skill={skill} index={i} inView={inView} />
              ))}
            </AnimatePresence>
          </motion.div>

          {/* Tech Stack Chips Overview */}
          <motion.div variants={fadeInUp}>
            <div
              className="glass-card"
              style={{ borderRadius: "20px", padding: "clamp(24px, 4vw, 40px)" }}
            >
              <h3 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "clamp(1rem, 2.5vw, 1.15rem)", fontWeight: 700, color: "#f8fafc", marginBottom: "20px", textAlign: "center" }}>
                Production Tooling & Libraries
              </h3>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "10px", justifyContent: "center" }}>
                {techStack.map((tech, i) => (
                  <motion.div
                    key={tech.name}
                    initial={{ opacity: 0, scale: 0.85 }}
                    animate={inView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.85 }}
                    transition={{ delay: i * 0.02 + 0.3, duration: 0.35, ease: "easeOut" }}
                    whileHover={{ scale: 1.05, y: -2 }}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "8px",
                      padding: "7px clamp(12px, 2vw, 16px)",
                      background: "rgba(255, 255, 255, 0.03)",
                      border: "1px solid rgba(255, 255, 255, 0.08)",
                      borderRadius: "100px",
                      cursor: "default",
                      transition: "all 0.25s ease",
                    }}
                  >
                    <span
                      style={{
                        width: "20px",
                        height: "20px",
                        borderRadius: "6px",
                        background: `${tech.color}20`,
                        border: `1px solid ${tech.color}50`,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontSize: "0.62rem",
                        fontWeight: 800,
                        fontFamily: "'JetBrains Mono', monospace",
                        color: tech.color,
                        flexShrink: 0,
                      }}
                    >
                      {tech.glyph}
                    </span>
                    <span
                      style={{
                        fontFamily: "'Space Grotesk', sans-serif",
                        fontSize: "clamp(0.78rem, 1.8vw, 0.84rem)",
                        fontWeight: 500,
                        color: "#e2e8f0",
                        whiteSpace: "nowrap",
                      }}
                    >
                      {tech.name}
                    </span>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}


