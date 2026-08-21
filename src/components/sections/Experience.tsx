import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { experience, achievements } from "../../data/portfolio";
import { fadeInUp, staggerContainer } from "../../utils/animations";
import { useEffect, useState } from "react";
import { 
  Briefcase, 
  Award, 
  CheckCircle2, 
  Smartphone, 
  Sparkles, 
  Calendar, 
  Mail,
  ChevronRight,
  TrendingUp
} from "lucide-react";

function AnimatedCounter({ value, suffix, inView }: { value: number; suffix: string; inView: boolean }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const duration = 1800;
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

const achievementIcons = [Award, Smartphone, TrendingUp, CheckCircle2];

export default function Experience() {
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true });
  const [counterRef, counterInView] = useInView({ threshold: 0.25, triggerOnce: true });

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
              <Briefcase size={14} />
              <span>Career History</span>
            </span>
            <h2 className="section-title" style={{ marginBottom: "14px", display: "block" }}>
              Work & <span className="gradient-text">Experience</span>
            </h2>
            <p style={{ color: "#cbd5e1", fontSize: "clamp(0.92rem, 2vw, 1.02rem)", maxWidth: "520px", margin: "0 auto" }}>
              Track record of delivering production cross-platform applications and high-impact engineering solutions
            </p>
          </motion.div>

          {/* Metric Stats Cards */}
          <motion.div
            variants={fadeInUp}
            ref={counterRef}
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 160px), 1fr))",
              gap: "clamp(12px, 2.5vw, 24px)",
              marginBottom: "clamp(48px, 8vw, 72px)",
            }}
          >
            {achievements.map((ach, i) => {
              const Icon = achievementIcons[i % achievementIcons.length];
              return (
                <motion.div
                  key={ach.label}
                  initial={{ opacity: 0, y: 24 }}
                  animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
                  transition={{ delay: i * 0.08 + 0.2, duration: 0.5, ease: "easeOut" }}
                  className="glass-card"
                  style={{
                    position: "relative",
                    textAlign: "center",
                    padding: "clamp(24px, 4vw, 36px) clamp(14px, 2.5vw, 20px)",
                    borderRadius: "20px",
                    overflow: "hidden",
                  }}
                  whileHover={{ y: -4, borderColor: "rgba(139,92,246,0.35)" }}
                >
                  <div
                    style={{
                      width: "44px",
                      height: "44px",
                      borderRadius: "12px",
                      background: "rgba(139,92,246,0.1)",
                      border: "1px solid rgba(139,92,246,0.2)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      margin: "0 auto 14px",
                      color: "#c4b5fd",
                    }}
                  >
                    <Icon size={20} />
                  </div>
                  
                  <div
                    style={{
                      fontFamily: "'Space Grotesk', sans-serif",
                      fontSize: "clamp(1.8rem, 4.5vw, 2.6rem)",
                      fontWeight: 800,
                      background: "linear-gradient(135deg, #c4b5fd, #38bdf8)",
                      WebkitBackgroundClip: "text",
                      WebkitTextFillColor: "transparent",
                      backgroundClip: "text",
                      lineHeight: 1,
                      marginBottom: "8px",
                    }}
                  >
                    <AnimatedCounter value={ach.value} suffix={ach.suffix} inView={counterInView} />
                  </div>
                  <p style={{ color: "#f8fafc", fontSize: "clamp(0.82rem, 1.8vw, 0.9rem)", fontWeight: 600, marginBottom: "4px" }}>
                    {ach.label}
                  </p>
                  <p style={{ color: "#94a3b8", fontSize: "0.74rem", lineHeight: 1.4 }}>
                    {ach.description}
                  </p>
                </motion.div>
              );
            })}
          </motion.div>

          {/* Timeline */}
          <motion.div variants={fadeInUp} style={{ position: "relative" }}>
            <div className="timeline-wrapper" style={{ position: "relative", paddingLeft: "clamp(36px, 6vw, 60px)", maxWidth: "880px", margin: "0 auto" }}>
              {/* Timeline line */}
              <div className="timeline-line" style={{ left: "clamp(15px, 2.5vw, 20px)" }} />

              {/* Main Role Item */}
              <motion.div
                initial={{ opacity: 0, x: -24 }}
                animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -24 }}
                transition={{ delay: 0.35, duration: 0.6, ease: "easeOut" }}
              >
                {/* Timeline Node */}
                <div className="timeline-dot" style={{ position: "absolute", left: 0, top: 0, width: "clamp(32px, 4vw, 40px)", height: "clamp(32px, 4vw, 40px)", background: "rgba(139,92,246,0.15)", border: "1px solid rgba(139,92,246,0.4)" }}>
                  <Briefcase size={16} style={{ color: "#c4b5fd" }} />
                </div>

                {/* Main Experience Card */}
                <div
                  className="glass-card"
                  style={{
                    borderRadius: "20px",
                    padding: "clamp(20px, 3.5vw, 32px)",
                    marginBottom: "32px",
                  }}
                >
                  {/* Role Header */}
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: "12px", marginBottom: "20px" }}>
                    <div>
                      <h3 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "clamp(1.15rem, 2.5vw, 1.35rem)", fontWeight: 700, color: "#f8fafc", marginBottom: "4px" }}>
                        {experience.title}
                      </h3>
                      <p style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.8rem", color: "#a78bfa", display: "flex", alignItems: "center", gap: "6px" }}>
                        <Calendar size={13} />
                        <span>{experience.period}</span>
                      </p>
                    </div>
                    <span
                      style={{
                        padding: "5px 14px",
                        background: "rgba(74, 222, 128, 0.1)",
                        border: "1px solid rgba(74, 222, 128, 0.25)",
                        borderRadius: "100px",
                        fontSize: "0.74rem",
                        fontWeight: 600,
                        color: "#4ade80",
                        fontFamily: "'JetBrains Mono', monospace",
                        whiteSpace: "nowrap",
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "6px",
                      }}
                    >
                      <span style={{ width: "6px", height: "6px", borderRadius: "50%", background: "#4ade80" }} />
                      Active Position
                    </span>
                  </div>

                  {/* Highlights / Responsibilities */}
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 280px), 1fr))", gap: "10px" }}>
                    {experience.highlights.map((item, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, x: -8 }}
                        animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -8 }}
                        transition={{ delay: 0.4 + i * 0.04, duration: 0.35, ease: "easeOut" }}
                        style={{
                          display: "flex",
                          alignItems: "flex-start",
                          gap: "10px",
                          padding: "12px 14px",
                          background: "rgba(255, 255, 255, 0.02)",
                          border: "1px solid rgba(255, 255, 255, 0.06)",
                          borderRadius: "12px",
                        }}
                      >
                        <ChevronRight size={15} style={{ color: "#38bdf8", flexShrink: 0, marginTop: "2px" }} />
                        <span style={{ color: "#cbd5e1", fontSize: "0.85rem", lineHeight: 1.55 }}>{item}</span>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </motion.div>

              {/* Opportunity Callout Banner */}
              <motion.div
                initial={{ opacity: 0, x: -24 }}
                animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -24 }}
                transition={{ delay: 0.6, duration: 0.6, ease: "easeOut" }}
                style={{ position: "relative" }}
              >
                <div style={{ position: "absolute", left: "calc(-1 * clamp(36px, 6vw, 60px))", top: "16px" }}>
                  <div style={{ width: "clamp(32px, 4vw, 40px)", height: "clamp(32px, 4vw, 40px)", borderRadius: "50%", background: "rgba(56,189,248,0.15)", border: "1px solid rgba(56,189,248,0.3)", display: "flex", alignItems: "center", justifyContent: "center", color: "#38bdf8" }}>
                    <Sparkles size={16} />
                  </div>
                </div>
                <div
                  className="glass-card"
                  style={{
                    borderRadius: "16px",
                    padding: "clamp(18px, 3vw, 24px) clamp(18px, 3.5vw, 28px)",
                    display: "flex",
                    alignItems: "center",
                    gap: "16px",
                    flexWrap: "wrap",
                  }}
                >
                  <div style={{ flex: 1, minWidth: "200px" }}>
                    <h4 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "0.98rem", fontWeight: 700, color: "#f8fafc", marginBottom: "3px" }}>
                      Available for High-Impact Projects & Teams
                    </h4>
                    <p style={{ color: "#94a3b8", fontSize: "0.83rem" }}>
                      Open to senior contract, freelance, and full-time remote mobile engineering roles.
                    </p>
                  </div>
                  <a
                    href="mailto:abdulrehman78ali@gmail.com"
                    className="btn-primary"
                    style={{
                      padding: "10px 20px",
                      fontSize: "0.85rem",
                      whiteSpace: "nowrap",
                    }}
                  >
                    <Mail size={14} />
                    <span>Initiate Contact</span>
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

