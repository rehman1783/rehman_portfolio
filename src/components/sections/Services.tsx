import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { services } from "../../data/portfolio";
import { fadeInUp, staggerContainer } from "../../utils/animations";

export default function Services() {
  const [ref, inView] = useInView({ threshold: 0.05, triggerOnce: true });

  return (
    <section id="services" ref={ref} className="section-padding" style={{ position: "relative" }}>
      {/* Background */}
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
          <motion.div variants={fadeInUp} style={{ textAlign: "center", marginBottom: "80px" }}>
            <span className="section-badge" style={{ marginBottom: "20px", display: "inline-flex" }}>🛠️ Services</span>
            <h2 className="section-title" style={{ color: "#f1f5f9", marginBottom: "16px", display: "block" }}>
              What I <span className="gradient-text">Offer</span>
            </h2>
            <p style={{ color: "rgba(148,163,184,0.7)", fontSize: "1rem", maxWidth: "480px", margin: "0 auto" }}>
              End-to-end development services tailored to your needs
            </p>
          </motion.div>

          {/* Services Grid */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
              gap: "20px",
            }}
          >
            {services.map((service, i) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                transition={{ delay: i * 0.07, duration: 0.5, ease: "easeOut" }}
                whileHover={{ y: -6 }}
                style={{
                  padding: "28px",
                  background: "rgba(10,10,20,0.6)",
                  backdropFilter: "blur(20px)",
                  border: "1px solid rgba(139,92,246,0.1)",
                  borderRadius: "16px",
                  position: "relative",
                  overflow: "hidden",
                  transition: "all 0.4s ease",
                  cursor: "default",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.borderColor = "rgba(139,92,246,0.3)";
                  (e.currentTarget as HTMLElement).style.background = "rgba(139,92,246,0.06)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.borderColor = "rgba(139,92,246,0.1)";
                  (e.currentTarget as HTMLElement).style.background = "rgba(10,10,20,0.6)";
                }}
              >
                {/* Bottom border animation */}
                <div
                  style={{
                    position: "absolute",
                    bottom: 0,
                    left: 0,
                    right: 0,
                    height: "2px",
                    background: "linear-gradient(90deg, #8b5cf6, #38bdf8)",
                    transform: "scaleX(0)",
                    transformOrigin: "left",
                    transition: "transform 0.4s ease",
                  }}
                  className="service-bottom-line"
                />

                {/* Icon */}
                <div
                  style={{
                    width: "52px",
                    height: "52px",
                    borderRadius: "14px",
                    background: "rgba(139,92,246,0.1)",
                    border: "1px solid rgba(139,92,246,0.2)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "1.5rem",
                    marginBottom: "20px",
                  }}
                >
                  {service.icon}
                </div>

                <h3
                  style={{
                    fontFamily: "'Space Grotesk', sans-serif",
                    fontSize: "1rem",
                    fontWeight: 700,
                    color: "#f1f5f9",
                    marginBottom: "10px",
                    letterSpacing: "-0.01em",
                  }}
                >
                  {service.title}
                </h3>
                <p
                  style={{
                    color: "rgba(148,163,184,0.7)",
                    fontSize: "0.85rem",
                    lineHeight: 1.7,
                  }}
                >
                  {service.description}
                </p>
              </motion.div>
            ))}
          </div>

          {/* CTA */}
          <motion.div variants={fadeInUp} style={{ marginTop: "64px", textAlign: "center" }}>
            <div
              className="glass-card"
              style={{
                borderRadius: "20px",
                padding: "48px",
                maxWidth: "680px",
                margin: "0 auto",
                background: "linear-gradient(135deg, rgba(139,92,246,0.08), rgba(56,189,248,0.04))",
                border: "1px solid rgba(139,92,246,0.2)",
              }}
            >
              <div style={{ fontSize: "3rem", marginBottom: "20px" }}>🤝</div>
              <h3
                style={{
                  fontFamily: "'Space Grotesk', sans-serif",
                  fontSize: "1.6rem",
                  fontWeight: 700,
                  color: "#f1f5f9",
                  marginBottom: "12px",
                  letterSpacing: "-0.02em",
                }}
              >
                Let's Build Something <span className="gradient-text">Amazing</span>
              </h3>
              <p style={{ color: "rgba(148,163,184,0.7)", fontSize: "0.95rem", lineHeight: 1.7, marginBottom: "32px" }}>
                Have a project in mind? I'd love to hear about it. Let's discuss how I can help bring your vision to life.
              </p>
              <div style={{ display: "flex", gap: "16px", justifyContent: "center", flexWrap: "wrap" }}>
                <a
                  href="mailto:abdulrehman78ali@gmail.com"
                  style={{
                    padding: "12px 28px",
                    background: "linear-gradient(135deg, #7c3aed, #4f46e5)",
                    borderRadius: "12px",
                    color: "white",
                    fontSize: "0.9rem",
                    fontWeight: 600,
                    fontFamily: "'Space Grotesk', sans-serif",
                    textDecoration: "none",
                    boxShadow: "0 0 30px rgba(139,92,246,0.3)",
                  }}
                >
                  Start a Project 🚀
                </a>
                <a
                  href="https://github.com/rehman1783"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    padding: "12px 28px",
                    background: "transparent",
                    border: "1px solid rgba(139,92,246,0.35)",
                    borderRadius: "12px",
                    color: "#a78bfa",
                    fontSize: "0.9rem",
                    fontWeight: 600,
                    fontFamily: "'Space Grotesk', sans-serif",
                    textDecoration: "none",
                  }}
                >
                  View My Work
                </a>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
