import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { developerInfo } from "../../data/portfolio";
import { fadeInUp, staggerContainer } from "../../utils/animations";

const highlights = [
  { label: "Flutter", icon: "📱", color: "#54c5f8" },
  { label: "Clean Architecture", icon: "🏛️", color: "#a78bfa" },
  { label: "Firebase", icon: "🔥", color: "#ffca28" },
  { label: "GetX / BLoC", icon: "⚡", color: "#8b5cf6" },
  { label: "REST APIs", icon: "🌐", color: "#34d399" },
  { label: "AI Automation", icon: "🤖", color: "#f59e0b" },
];

export default function About() {
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true });

  return (
    <section
      id="about"
      ref={ref}
      className="section-padding"
      style={{
        position: "relative",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          width: "500px",
          height: "500px",
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(139,92,246,0.06) 0%, transparent 70%)",
          right: "-100px",
          top: "50%",
          transform: "translateY(-50%)",
          pointerEvents: "none",
        }}
      />

      <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
        >
          {/* Section Header */}
          <motion.div
            variants={fadeInUp}
            style={{ textAlign: "center", marginBottom: "72px" }}
          >
            <span className="section-badge" style={{ marginBottom: "20px", display: "inline-flex" }}>
              👤 About Me
            </span>
            <h2 className="section-title" style={{ color: "#f1f5f9", marginBottom: "16px", display: "block" }}>
              Who I <span className="gradient-text">Am</span>
            </h2>
            <p style={{ color: "rgba(148,163,184,0.7)", maxWidth: "540px", margin: "0 auto", fontSize: "1rem", lineHeight: 1.7 }}>
              A passionate developer dedicated to crafting exceptional mobile experiences
            </p>
          </motion.div>

          {/* Content Grid */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(340px, 1fr))", gap: "48px", alignItems: "start" }}>
            {/* Left */}
            <motion.div variants={fadeInUp}>
              {/* Bio Card */}
              <div className="glass-card" style={{ borderRadius: "20px", padding: "32px", marginBottom: "24px", position: "relative", overflow: "hidden" }}>
                <div style={{ position: "absolute", width: "120px", height: "120px", borderRadius: "50%", background: "radial-gradient(circle, rgba(139,92,246,0.2) 0%, transparent 70%)", top: "-30px", right: "-30px", pointerEvents: "none" }} />
                <div style={{ width: "80px", height: "80px", borderRadius: "20px", background: "linear-gradient(135deg, #7c3aed, #4f46e5, #2563eb)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "2rem", marginBottom: "20px", boxShadow: "0 0 30px rgba(139,92,246,0.3)" }}>
                  👨‍💻
                </div>
                <h3 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "1.5rem", fontWeight: 700, color: "#f1f5f9", marginBottom: "8px", letterSpacing: "-0.02em" }}>
                  {developerInfo.name}
                </h3>
                <p style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.8rem", color: "#a78bfa", marginBottom: "20px" }}>
                  {developerInfo.role}
                </p>
                <p style={{ color: "rgba(148,163,184,0.8)", lineHeight: 1.8, fontSize: "0.95rem" }}>
                  {developerInfo.about.split("\n\n")[0]}
                </p>
              </div>

              {/* Code snippet */}
              <div className="glass-card" style={{ borderRadius: "16px", padding: "24px", fontFamily: "'JetBrains Mono', monospace", fontSize: "0.8rem", lineHeight: 1.9 }}>
                <div style={{ display: "flex", gap: "6px", marginBottom: "16px" }}>
                  {["#ff5f57", "#febc2e", "#28c840"].map((c) => (
                    <div key={c} style={{ width: "10px", height: "10px", borderRadius: "50%", background: c }} />
                  ))}
                </div>
                <div style={{ color: "rgba(148,163,184,0.5)", marginBottom: "4px" }}>{"// developer.dart"}</div>
                <div>
                  <span style={{ color: "#c084fc" }}>class </span>
                  <span style={{ color: "#38bdf8" }}>AbdulRehman </span>
                  <span style={{ color: "#f1f5f9" }}>{"{"}</span>
                </div>
                <div style={{ paddingLeft: "16px" }}>
                  <span style={{ color: "#a78bfa" }}>final </span>
                  <span style={{ color: "#34d399" }}>String </span>
                  <span style={{ color: "#f1f5f9" }}>role = </span>
                  <span style={{ color: "#fb923c" }}>'Flutter Developer'</span>
                  <span style={{ color: "#f1f5f9" }}>;</span>
                </div>
                <div style={{ paddingLeft: "16px" }}>
                  <span style={{ color: "#a78bfa" }}>final </span>
                  <span style={{ color: "#34d399" }}>int </span>
                  <span style={{ color: "#f1f5f9" }}>experience = </span>
                  <span style={{ color: "#f472b6" }}>2</span>
                  <span style={{ color: "#f1f5f9" }}>;</span>
                </div>
                <div style={{ paddingLeft: "16px" }}>
                  <span style={{ color: "#a78bfa" }}>final </span>
                  <span style={{ color: "#34d399" }}>bool </span>
                  <span style={{ color: "#f1f5f9" }}>available = </span>
                  <span style={{ color: "#4ade80" }}>true</span>
                  <span style={{ color: "#f1f5f9" }}>;</span>
                </div>
                <div><span style={{ color: "#f1f5f9" }}>{"}"}</span></div>
              </div>
            </motion.div>

            {/* Right */}
            <motion.div variants={fadeInUp}>
              <div className="glass-card" style={{ borderRadius: "20px", padding: "32px", marginBottom: "24px" }}>
                <h4 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "1.1rem", fontWeight: 700, color: "#a78bfa", marginBottom: "16px", display: "flex", alignItems: "center", gap: "8px" }}>
                  🎯 My Approach
                </h4>
                <p style={{ color: "rgba(148,163,184,0.8)", lineHeight: 1.8, fontSize: "0.95rem", marginBottom: "20px" }}>
                  {developerInfo.about.split("\n\n")[1]}
                </p>
                <p style={{ color: "rgba(148,163,184,0.8)", lineHeight: 1.8, fontSize: "0.95rem" }}>
                  {developerInfo.about.split("\n\n")[2]}
                </p>
              </div>

              {/* Core Expertise */}
              <div className="glass-card" style={{ borderRadius: "20px", padding: "32px", marginBottom: "24px" }}>
                <h4 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "1rem", fontWeight: 700, color: "#f1f5f9", marginBottom: "20px" }}>
                  Core Expertise
                </h4>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
                  {highlights.map((h) => (
                    <div
                      key={h.label}
                      style={{ display: "flex", alignItems: "center", gap: "10px", padding: "10px 14px", background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.05)", borderRadius: "10px" }}
                    >
                      <span style={{ fontSize: "1.1rem" }}>{h.icon}</span>
                      <span style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "0.82rem", fontWeight: 600, color: "rgba(148,163,184,0.9)" }}>{h.label}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Quick facts */}
              <div className="glass-card" style={{ borderRadius: "20px", padding: "24px 32px" }}>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px" }}>
                  {[
                    { label: "Location", value: "Pakistan 🇵🇰", icon: "📍" },
                    { label: "Experience", value: "2+ Years", icon: "⏱️" },
                    { label: "Availability", value: "Open to work", icon: "✅" },
                    { label: "Languages", value: "English, Urdu", icon: "🌍" },
                  ].map((fact) => (
                    <div key={fact.label}>
                      <p style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.7rem", color: "rgba(148,163,184,0.4)", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: "4px" }}>
                        {fact.icon} {fact.label}
                      </p>
                      <p style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "0.9rem", fontWeight: 600, color: "#e2e8f0" }}>
                        {fact.value}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
