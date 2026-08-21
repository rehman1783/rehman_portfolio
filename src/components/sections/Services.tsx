import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { services } from "../../data/portfolio";
import { fadeInUp, staggerContainer } from "../../utils/animations";
import { 
  Wrench, 
  Smartphone, 
  Layers, 
  Cpu, 
  Globe2, 
  Bot, 
  Gauge, 
  Mail, 
  ArrowRight,
  Sparkles,
  ShieldCheck,
  CheckCircle2
} from "lucide-react";

const serviceIcons = [Smartphone, Layers, Cpu, Globe2, Bot, Gauge];

export default function Services() {
  const [ref, inView] = useInView({ threshold: 0.05, triggerOnce: true });

  return (
    <section id="services" ref={ref} className="section-padding" style={{ position: "relative" }}>
      {/* Background ambient lighting */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "linear-gradient(to bottom, transparent, rgba(139,92,246,0.02) 50%, transparent)",
          pointerEvents: "none",
        }}
      />
      <div className="grid-bg" style={{ position: "absolute", inset: 0, opacity: 0.2, pointerEvents: "none" }} />

      <div style={{ maxWidth: "1280px", margin: "0 auto", position: "relative", zIndex: 1 }}>
        <motion.div variants={staggerContainer} initial="hidden" animate={inView ? "visible" : "hidden"}>
          {/* Header */}
          <motion.div variants={fadeInUp} style={{ textAlign: "center", marginBottom: "clamp(40px, 6vw, 72px)" }}>
            <span className="section-badge" style={{ marginBottom: "16px", display: "inline-flex" }}>
              <Wrench size={14} />
              <span>Engineering Services</span>
            </span>
            <h2 className="section-title" style={{ marginBottom: "14px", display: "block" }}>
              What I <span className="gradient-text">Deliver</span>
            </h2>
            <p style={{ color: "#cbd5e1", fontSize: "clamp(0.92rem, 2vw, 1.02rem)", maxWidth: "520px", margin: "0 auto" }}>
              Full lifecycle mobile engineering and backend automation services tailored for startups and scaling teams
            </p>
          </motion.div>

          {/* Services Grid */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 320px), 1fr))",
              gap: "clamp(16px, 2.5vw, 24px)",
            }}
          >
            {services.map((service, i) => {
              const Icon = serviceIcons[i % serviceIcons.length];
              return (
                <motion.div
                  key={service.title}
                  initial={{ opacity: 0, y: 24 }}
                  animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
                  transition={{ delay: i * 0.06, duration: 0.45, ease: "easeOut" }}
                  whileHover={{ y: -4 }}
                  className="glass-card"
                  style={{
                    padding: "clamp(22px, 3vw, 30px)",
                    borderRadius: "20px",
                    position: "relative",
                    overflow: "hidden",
                    cursor: "default",
                    display: "flex",
                    flexDirection: "column",
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "16px" }}>
                    {/* Icon */}
                    <div
                      style={{
                        width: "48px",
                        height: "48px",
                        borderRadius: "14px",
                        background: "rgba(139, 92, 246, 0.12)",
                        border: "1px solid rgba(139, 92, 246, 0.25)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        color: "#c4b5fd",
                      }}
                    >
                      <Icon size={22} />
                    </div>

                    <span
                      style={{
                        padding: "3px 10px",
                        background: "rgba(255, 255, 255, 0.03)",
                        border: "1px solid rgba(255, 255, 255, 0.07)",
                        borderRadius: "100px",
                        fontSize: "0.68rem",
                        fontWeight: 600,
                        color: "#a78bfa",
                        fontFamily: "'JetBrains Mono', monospace",
                        textTransform: "uppercase",
                        letterSpacing: "0.06em",
                      }}
                    >
                      {service.category}
                    </span>
                  </div>

                  <h3
                    style={{
                      fontFamily: "'Space Grotesk', sans-serif",
                      fontSize: "clamp(1.05rem, 2vw, 1.15rem)",
                      fontWeight: 700,
                      color: "#f8fafc",
                      marginBottom: "10px",
                      letterSpacing: "-0.01em",
                      lineHeight: 1.3,
                    }}
                  >
                    {service.title}
                  </h3>
                  
                  <p
                    style={{
                      color: "#cbd5e1",
                      fontSize: "clamp(0.84rem, 1.8vw, 0.9rem)",
                      lineHeight: 1.7,
                      marginBottom: "20px",
                      flex: 1,
                    }}
                  >
                    {service.description}
                  </p>

                  {/* Key Skills Pills */}
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "6px", paddingTop: "12px", borderTop: "1px solid rgba(255, 255, 255, 0.05)" }}>
                    {service.skills.map((skill) => (
                      <span
                        key={skill}
                        style={{
                          padding: "3px 9px",
                          background: "rgba(139, 92, 246, 0.06)",
                          border: "1px solid rgba(139, 92, 246, 0.15)",
                          borderRadius: "6px",
                          fontSize: "0.72rem",
                          fontWeight: 500,
                          color: "#cbd5e1",
                          fontFamily: "'JetBrains Mono', monospace",
                        }}
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Direct Collaboration CTA */}
          <motion.div variants={fadeInUp} style={{ marginTop: "clamp(48px, 6vw, 72px)", textAlign: "center" }}>
            <div
              className="glass-card"
              style={{
                borderRadius: "24px",
                padding: "clamp(28px, 5vw, 52px)",
                maxWidth: "760px",
                margin: "0 auto",
                background: "linear-gradient(135deg, rgba(139,92,246,0.1), rgba(56,189,248,0.05))",
                border: "1px solid rgba(139,92,246,0.25)",
              }}
            >
              <div
                style={{
                  width: "56px",
                  height: "56px",
                  borderRadius: "16px",
                  background: "linear-gradient(135deg, #7c3aed, #4f46e5)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "white",
                  margin: "0 auto 20px",
                  boxShadow: "0 0 30px rgba(124,58,237,0.35)",
                }}
              >
                <Sparkles size={24} />
              </div>

              <h3
                style={{
                  fontFamily: "'Space Grotesk', sans-serif",
                  fontSize: "clamp(1.35rem, 3.5vw, 1.85rem)",
                  fontWeight: 700,
                  color: "#f8fafc",
                  marginBottom: "12px",
                  letterSpacing: "-0.02em",
                }}
              >
                Have a Mobile Application or Automation Project?
              </h3>
              <p style={{ color: "#cbd5e1", fontSize: "clamp(0.9rem, 2vw, 1rem)", lineHeight: 1.7, marginBottom: "28px", maxWidth: "560px", margin: "0 auto 28px" }}>
                Let's discuss technical requirements, architectural feasibility, and implementation roadmaps for your product.
              </p>
              
              <div style={{ display: "flex", gap: "12px", justifyContent: "center", flexWrap: "wrap" }}>
                <a
                  href="mailto:abdulrehman78ali@gmail.com"
                  className="btn-primary"
                  style={{
                    padding: "13px clamp(22px, 4vw, 32px)",
                    fontSize: "0.92rem",
                    whiteSpace: "nowrap",
                  }}
                >
                  <Mail size={16} />
                  <span>Start a Technical Discussion</span>
                </a>
                <a
                  href="https://github.com/rehman1783"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary"
                  style={{
                    padding: "13px clamp(20px, 4vw, 28px)",
                    fontSize: "0.92rem",
                    whiteSpace: "nowrap",
                  }}
                >
                  <span>Review Code Architecture</span>
                  <ArrowRight size={15} />
                </a>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}


