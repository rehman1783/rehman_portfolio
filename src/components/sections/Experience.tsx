import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { experience, achievements } from "../../data/portfolio";
import { fadeInUp, staggerContainer } from "../../utils/animations";
import { useEffect, useState } from "react";

function AnimatedCounter({ value, suffix, inView }: { value: number; suffix: string; inView: boolean }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const duration = 2000;
    const step = Math.max(1, Math.ceil(value / (duration / 16)));
    const timer = setInterval(() => {
      start += step;
      if (start >= value) {
        setCount(value);
        clearInterval(timer);
      } else {
        setCount(start);
      }
    }, 16);
    return () => clearInterval(timer);
  }, [inView, value]);

  return <span>{count}{suffix}</span>;
}

export default function Experience() {
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true });
  const [counterRef, counterInView] = useInView({ threshold: 0.3, triggerOnce: true });

  return (
    <section id="experience" ref={ref} className="section-padding" style={{ position: "relative" }}>
      <div
        style={{
          position: "absolute",
          width: "min(400px, 80vw)",
          height: "min(400px, 80vw)",
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(56,189,248,0.06) 0%, transparent 70%)",
          left: "-100px",
          top: "30%",
          pointerEvents: "none",
        }}
      />

      <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
        <motion.div variants={staggerContainer} initial="hidden" animate={inView ? "visible" : "hidden"}>
          {/* Header */}
          <motion.div variants={fadeInUp} style={{ textAlign: "center", marginBottom: "clamp(40px, 6vw, 72px)" }}>
            <span className="section-badge" style={{ marginBottom: "16px", display: "inline-flex" }}>
              💼 Experience
            </span>
            <h2 className="section-title" style={{ color: "#f1f5f9", marginBottom: "14px", display: "block" }}>
              Professional <span className="gradient-text">Journey</span>
            </h2>
            <p style={{ color: "rgba(148,163,184,0.75)", fontSize: "clamp(0.9rem, 2vw, 1rem)", maxWidth: "480px", margin: "0 auto" }}>
              Building impactful applications with dedication and passion
            </p>
          </motion.div>

          {/* Achievements */}
          <motion.div
            variants={fadeInUp}
            ref={counterRef}
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 140px), 1fr))",
              gap: "clamp(12px, 2.5vw, 24px)",
              marginBottom: "clamp(48px, 8vw, 80px)",
            }}
          >
            {achievements.map((ach, i) => (
              <motion.div
                key={ach.label}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                transition={{ delay: i * 0.1 + 0.3, duration: 0.6, ease: "easeOut" }}
                style={{
                  position: "relative",
                  textAlign: "center",
                  padding: "clamp(24px, 4vw, 40px) clamp(12px, 2.5vw, 24px)",
                  background: "rgba(10,10,20,0.6)",
                  backdropFilter: "blur(20px)",
                  border: "1px solid rgba(139,92,246,0.12)",
                  borderRadius: "20px",
                  overflow: "hidden",
                  transition: "all 0.4s ease",
                }}
                whileHover={{ y: -6, borderColor: "rgba(139,92,246,0.3)", boxShadow: "0 20px 60px rgba(139,92,246,0.15)" }}
              >
                {/* Spinning gradient ring */}
                <div style={{ position: "absolute", inset: 0, borderRadius: "20px", background: "conic-gradient(transparent 0deg, rgba(139,92,246,0.08) 60deg, transparent 120deg)", animation: "spin-slow 8s linear infinite", pointerEvents: "none" }} />

                <div style={{ fontSize: "clamp(1.6rem, 3.5vw, 2rem)", marginBottom: "10px" }}>{ach.icon}</div>
                <div
                  style={{
                    fontFamily: "'Space Grotesk', sans-serif",
                    fontSize: "clamp(1.75rem, 4.5vw, 2.8rem)",
                    fontWeight: 800,
                    background: "linear-gradient(135deg, #a78bfa, #38bdf8)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                    lineHeight: 1,
                    marginBottom: "8px",
                  }}
                >
                  <AnimatedCounter value={ach.value} suffix={ach.suffix} inView={counterInView} />
                </div>
                <p style={{ color: "rgba(148,163,184,0.75)", fontSize: "clamp(0.75rem, 1.8vw, 0.85rem)", fontWeight: 500 }}>
                  {ach.label}
                </p>
              </motion.div>
            ))}
          </motion.div>

          {/* Timeline */}
          <motion.div variants={fadeInUp} style={{ position: "relative" }}>
            <h3 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "clamp(1.2rem, 3vw, 1.5rem)", fontWeight: 700, color: "#f1f5f9", marginBottom: "clamp(24px, 4vw, 40px)", textAlign: "center" }}>
              Work Experience
            </h3>
            <div className="timeline-wrapper" style={{ position: "relative", paddingLeft: "clamp(36px, 6vw, 60px)", maxWidth: "800px", margin: "0 auto" }}>
              {/* Timeline line */}
              <div className="timeline-line" style={{ left: "clamp(15px, 2.5vw, 20px)" }} />

              {/* Timeline item */}
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
                transition={{ delay: 0.4, duration: 0.7, ease: "easeOut" }}
              >
                {/* Dot */}
                <div className="timeline-dot" style={{ position: "absolute", left: 0, top: 0, width: "clamp(32px, 4vw, 40px)", height: "clamp(32px, 4vw, 40px)" }}>
                  <span style={{ fontSize: "clamp(0.85rem, 2vw, 1rem)" }}>💼</span>
                </div>

                {/* Card */}
                <div
                  className="glass-card"
                  style={{
                    borderRadius: "20px",
                    padding: "clamp(20px, 3.5vw, 32px)",
                    marginBottom: "32px",
                  }}
                >
                  {/* Header */}
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: "12px", marginBottom: "20px" }}>
                    <div>
                      <h4 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "clamp(1.1rem, 2.5vw, 1.3rem)", fontWeight: 700, color: "#f1f5f9", marginBottom: "4px" }}>
                        {experience.title}
                      </h4>
                      <p style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.78rem", color: "#a78bfa" }}>
                        {experience.period}
                      </p>
                    </div>
                    <span
                      style={{
                        padding: "5px 14px",
                        background: "rgba(74,222,128,0.1)",
                        border: "1px solid rgba(74,222,128,0.25)",
                        borderRadius: "100px",
                        fontSize: "0.72rem",
                        fontWeight: 600,
                        color: "#4ade80",
                        fontFamily: "'JetBrains Mono', monospace",
                        whiteSpace: "nowrap",
                      }}
                    >
                      ● Current
                    </span>
                  </div>

                  {/* Responsibilities */}
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 250px), 1fr))", gap: "10px" }}>
                    {experience.responsibilities.map((resp, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, x: -10 }}
                        animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -10 }}
                        transition={{ delay: 0.5 + i * 0.05, duration: 0.4, ease: "easeOut" }}
                        style={{
                          display: "flex",
                          alignItems: "flex-start",
                          gap: "10px",
                          padding: "10px 14px",
                          background: "rgba(139,92,246,0.04)",
                          border: "1px solid rgba(139,92,246,0.08)",
                          borderRadius: "10px",
                        }}
                      >
                        <span style={{ color: "#a78bfa", fontSize: "0.9rem", lineHeight: "1.5", flexShrink: 0, marginTop: "1px" }}>▹</span>
                        <span style={{ color: "rgba(148,163,184,0.85)", fontSize: "0.84rem", lineHeight: 1.5 }}>{resp}</span>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </motion.div>

              {/* Future item placeholder */}
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
                transition={{ delay: 0.7, duration: 0.7, ease: "easeOut" }}
                style={{ position: "relative" }}
              >
                <div style={{ position: "absolute", left: "calc(-1 * clamp(36px, 6vw, 60px))", top: "16px" }}>
                  <div style={{ width: "clamp(32px, 4vw, 40px)", height: "clamp(32px, 4vw, 40px)", borderRadius: "50%", background: "rgba(56,189,248,0.1)", border: "1px solid rgba(56,189,248,0.2)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "0.95rem" }}>
                    🚀
                  </div>
                </div>
                <div
                  className="glass-card"
                  style={{
                    borderRadius: "16px",
                    padding: "clamp(18px, 3vw, 24px) clamp(18px, 3.5vw, 32px)",
                    display: "flex",
                    alignItems: "center",
                    gap: "16px",
                    flexWrap: "wrap",
                  }}
                >
                  <div
                    style={{
                      width: "44px",
                      height: "44px",
                      borderRadius: "12px",
                      background: "linear-gradient(135deg, rgba(56,189,248,0.2), rgba(139,92,246,0.2))",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: "1.3rem",
                      flexShrink: 0,
                    }}
                  >
                    🔮
                  </div>
                  <div style={{ flex: 1, minWidth: "180px" }}>
                    <h4 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "0.95rem", fontWeight: 700, color: "#e2e8f0", marginBottom: "3px" }}>
                      Open to New Opportunities
                    </h4>
                    <p style={{ color: "rgba(148,163,184,0.65)", fontSize: "0.82rem" }}>
                      Looking for exciting Flutter projects and collaborations
                    </p>
                  </div>
                  <a
                    href="mailto:abdulrehman78ali@gmail.com"
                    style={{
                      marginLeft: "auto",
                      padding: "8px 18px",
                      background: "linear-gradient(135deg, #7c3aed, #4f46e5)",
                      borderRadius: "10px",
                      color: "white",
                      fontSize: "0.84rem",
                      fontWeight: 600,
                      textDecoration: "none",
                      whiteSpace: "nowrap",
                      flexShrink: 0,
                    }}
                  >
                    Hire Me
                  </a>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

