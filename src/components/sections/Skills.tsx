import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { primarySkills, additionalSkills, techStack } from "../../data/portfolio";
import { fadeInUp, staggerContainer } from "../../utils/animations";

function SkillCard({ skill, index, inView }: {
  skill: { name: string; level: number; icon: string; color: string };
  index: number;
  inView: boolean;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
      transition={{ delay: index * 0.05 + 0.15, duration: 0.5, ease: "easeOut" }}
      whileHover={{ y: -4 }}
      style={{
        padding: "clamp(14px, 2.5vw, 20px)",
        background: "rgba(10,10,20,0.6)",
        backdropFilter: "blur(20px)",
        border: "1px solid rgba(139,92,246,0.1)",
        borderRadius: "16px",
        transition: "border-color 0.3s ease, box-shadow 0.3s ease",
        cursor: "default",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "10px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          <span style={{ fontSize: "1.15rem" }}>{skill.icon}</span>
          <span style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "clamp(0.82rem, 2vw, 0.9rem)", fontWeight: 600, color: "#e2e8f0" }}>
            {skill.name}
          </span>
        </div>
        <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.75rem", fontWeight: 600, color: skill.color }}>
          {skill.level}%
        </span>
      </div>
      <div className="skill-bar">
        <motion.div
          initial={{ width: "0%" }}
          animate={inView ? { width: `${skill.level}%` } : { width: "0%" }}
          transition={{ delay: index * 0.05 + 0.4, duration: 1, ease: "easeOut" }}
          style={{
            height: "100%",
            borderRadius: "100px",
            background: `linear-gradient(90deg, ${skill.color}cc, ${skill.color})`,
            position: "relative",
            overflow: "hidden",
          }}
        />
      </div>
    </motion.div>
  );
}

export default function Skills() {
  const [ref, inView] = useInView({ threshold: 0.05, triggerOnce: true });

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

      {/* Dot grid */}
      <div className="dot-grid-bg" style={{ position: "absolute", inset: 0, opacity: 0.3, pointerEvents: "none" }} />

      <div style={{ maxWidth: "1280px", margin: "0 auto", position: "relative", zIndex: 1 }}>
        <motion.div variants={staggerContainer} initial="hidden" animate={inView ? "visible" : "hidden"}>
          {/* Header */}
          <motion.div variants={fadeInUp} style={{ textAlign: "center", marginBottom: "clamp(40px, 6vw, 72px)" }}>
            <span className="section-badge" style={{ marginBottom: "16px", display: "inline-flex" }}>⚡ Skills</span>
            <h2 className="section-title" style={{ color: "#f1f5f9", marginBottom: "14px", display: "block" }}>
              Technical <span className="gradient-text">Expertise</span>
            </h2>
            <p style={{ color: "rgba(148,163,184,0.75)", fontSize: "clamp(0.9rem, 2vw, 1rem)", maxWidth: "480px", margin: "0 auto" }}>
              Tools and technologies I use to bring ideas to life
            </p>
          </motion.div>

          {/* Primary Skills */}
          <motion.div variants={fadeInUp}>
            <h3 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "clamp(0.95rem, 2.5vw, 1.1rem)", fontWeight: 700, color: "#a78bfa", marginBottom: "20px", display: "flex", alignItems: "center", gap: "10px" }}>
              <span style={{ width: "24px", height: "1px", background: "linear-gradient(90deg, #8b5cf6, transparent)" }} />
              Primary Skills
              <span style={{ width: "24px", height: "1px", background: "linear-gradient(90deg, transparent, #8b5cf6)" }} />
            </h3>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 240px), 1fr))",
                gap: "14px",
                marginBottom: "clamp(36px, 5vw, 48px)",
              }}
            >
              {primarySkills.map((skill, i) => (
                <SkillCard key={skill.name} skill={skill} index={i} inView={inView} />
              ))}
            </div>
          </motion.div>

          {/* Additional Skills */}
          <motion.div variants={fadeInUp}>
            <h3 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "clamp(0.95rem, 2.5vw, 1.1rem)", fontWeight: 700, color: "#38bdf8", marginBottom: "20px", display: "flex", alignItems: "center", gap: "10px" }}>
              <span style={{ width: "24px", height: "1px", background: "linear-gradient(90deg, #38bdf8, transparent)" }} />
              Additional Skills
              <span style={{ width: "24px", height: "1px", background: "linear-gradient(90deg, transparent, #38bdf8)" }} />
            </h3>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 240px), 1fr))",
                gap: "14px",
                marginBottom: "clamp(40px, 6vw, 64px)",
              }}
            >
              {additionalSkills.map((skill, i) => (
                <SkillCard key={skill.name} skill={skill} index={i + primarySkills.length} inView={inView} />
              ))}
            </div>
          </motion.div>

          {/* Tech Stack Pills */}
          <motion.div variants={fadeInUp}>
            <div
              className="glass-card"
              style={{ borderRadius: "20px", padding: "clamp(20px, 4vw, 40px)" }}
            >
              <h3 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "clamp(0.95rem, 2.5vw, 1.1rem)", fontWeight: 700, color: "#f1f5f9", marginBottom: "20px", textAlign: "center" }}>
                Full Tech Stack
              </h3>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "10px", justifyContent: "center" }}>
                {techStack.map((tech, i) => (
                  <motion.div
                    key={tech.name}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={inView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
                    transition={{ delay: i * 0.03 + 0.4, duration: 0.4, ease: "easeOut" }}
                    whileHover={{ scale: 1.06, y: -2 }}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "8px",
                      padding: "6px clamp(10px, 2vw, 16px)",
                      background: "rgba(255,255,255,0.03)",
                      border: "1px solid rgba(255,255,255,0.07)",
                      borderRadius: "100px",
                      cursor: "default",
                      transition: "all 0.25s ease",
                    }}
                  >
                    <span
                      style={{
                        width: "18px",
                        height: "18px",
                        borderRadius: "5px",
                        background: `${tech.color}25`,
                        border: `1px solid ${tech.color}40`,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontSize: "0.5rem",
                        fontWeight: 800,
                        fontFamily: "'JetBrains Mono', monospace",
                        color: tech.color,
                        flexShrink: 0,
                      }}
                    >
                      {tech.glyph.slice(0, 1)}
                    </span>
                    <span
                      style={{
                        fontFamily: "'Space Grotesk', sans-serif",
                        fontSize: "clamp(0.75rem, 1.8vw, 0.8rem)",
                        fontWeight: 500,
                        color: "rgba(226,232,240,0.85)",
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

