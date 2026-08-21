import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { developerInfo } from "../../data/portfolio";
import { fadeInUp, staggerContainer } from "../../utils/animations";
import { 
  User, 
  Smartphone, 
  Layers, 
  Cpu, 
  ShieldCheck, 
  Terminal, 
  MapPin, 
  Clock, 
  CheckCircle2, 
  Globe2,
  Workflow,
  Code2
} from "lucide-react";

const coreHighlights = [
  { label: "Flutter & Dart", icon: Smartphone, color: "#38bdf8" },
  { label: "Clean Architecture", icon: Layers, color: "#a78bfa" },
  { label: "Firebase & Cloud", icon: Cpu, color: "#fbbf24" },
  { label: "GetX & Riverpod", icon: Workflow, color: "#c084fc" },
  { label: "REST APIs & Caching", icon: Globe2, color: "#34d399" },
  { label: "AI & FastAPIs", icon: Terminal, color: "#f97316" },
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
          width: "min(500px, 80vw)",
          height: "min(500px, 80vw)",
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
            style={{ textAlign: "center", marginBottom: "clamp(40px, 6vw, 72px)" }}
          >
            <span className="section-badge" style={{ marginBottom: "16px", display: "inline-flex" }}>
              <User size={14} />
              <span>Engineering Background</span>
            </span>
            <h2 className="section-title" style={{ marginBottom: "14px", display: "block" }}>
              About <span className="gradient-text">Me</span>
            </h2>
            <p style={{ color: "#cbd5e1", maxWidth: "560px", margin: "0 auto", fontSize: "clamp(0.92rem, 2vw, 1.02rem)", lineHeight: 1.7 }}>
              Dedicated mobile engineer committed to building scalable, production-ready applications
            </p>
          </motion.div>

          {/* Content Grid */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 300px), 1fr))", gap: "clamp(24px, 4vw, 48px)", alignItems: "start" }}>
            {/* Left Column: Bio & Architecture Code */}
            <motion.div variants={fadeInUp}>
              {/* Bio Card */}
              <div className="glass-card" style={{ borderRadius: "20px", padding: "clamp(20px, 3.5vw, 32px)", marginBottom: "20px", position: "relative", overflow: "hidden" }}>
                <div style={{ position: "absolute", width: "140px", height: "140px", borderRadius: "50%", background: "radial-gradient(circle, rgba(139,92,246,0.15) 0%, transparent 70%)", top: "-40px", right: "-40px", pointerEvents: "none" }} />
                
                <div style={{ width: "56px", height: "56px", borderRadius: "16px", background: "linear-gradient(135deg, #7c3aed, #4f46e5)", display: "flex", alignItems: "center", justifyContent: "center", color: "white", marginBottom: "20px", boxShadow: "0 0 25px rgba(124,58,237,0.35)" }}>
                  <Code2 size={28} />
                </div>
                
                <h3 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "clamp(1.3rem, 3vw, 1.5rem)", fontWeight: 700, color: "#f8fafc", marginBottom: "4px", letterSpacing: "-0.02em" }}>
                  {developerInfo.name}
                </h3>
                <p style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.8rem", color: "#a78bfa", marginBottom: "16px", fontWeight: 500 }}>
                  {developerInfo.role}
                </p>
                <p style={{ color: "#cbd5e1", lineHeight: 1.8, fontSize: "clamp(0.88rem, 2vw, 0.95rem)" }}>
                  {developerInfo.about.split("\n\n")[0]}
                </p>
              </div>

              {/* Code snippet */}
              <div className="glass-card custom-scrollbar" style={{ borderRadius: "16px", padding: "clamp(16px, 3vw, 24px)", fontFamily: "'JetBrains Mono', monospace", fontSize: "clamp(0.72rem, 2vw, 0.8rem)", lineHeight: 1.85, overflowX: "auto" }}>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "14px" }}>
                  <div style={{ display: "flex", gap: "6px" }}>
                    {["#ef4444", "#eab308", "#22c55e"].map((c) => (
                      <div key={c} style={{ width: "9px", height: "9px", borderRadius: "50%", background: c }} />
                    ))}
                  </div>
                  <span style={{ fontSize: "0.7rem", color: "#94a3b8" }}>flutter_clean_architecture.dart</span>
                </div>
                <div>
                  <span style={{ color: "#c084fc" }}>abstract class </span>
                  <span style={{ color: "#38bdf8" }}>MobileRepository </span>
                  <span style={{ color: "#f1f5f9" }}>{"{"}</span>
                </div>
                <div style={{ paddingLeft: "14px" }}>
                  <span style={{ color: "#94a3b8" }}>{"// Clean Architecture Data Contract"}</span>
                </div>
                <div style={{ paddingLeft: "14px" }}>
                  <span style={{ color: "#38bdf8" }}>Future</span>
                  <span style={{ color: "#f1f5f9" }}>&lt;</span>
                  <span style={{ color: "#38bdf8" }}>Either</span>
                  <span style={{ color: "#f1f5f9" }}>&lt;</span>
                  <span style={{ color: "#f87171" }}>Failure</span>
                  <span style={{ color: "#f1f5f9" }}>, </span>
                  <span style={{ color: "#4ade80" }}>List&lt;Project&gt;</span>
                  <span style={{ color: "#f1f5f9" }}>&gt;&gt; </span>
                  <span style={{ color: "#fbbf24" }}>fetchFeed</span>
                  <span style={{ color: "#f1f5f9" }}>();</span>
                </div>
                <div><span style={{ color: "#f1f5f9" }}>{"}"}</span></div>
                <div style={{ marginTop: "8px" }}>
                  <span style={{ color: "#c084fc" }}>class </span>
                  <span style={{ color: "#38bdf8" }}>EngineerProfile </span>
                  <span style={{ color: "#f1f5f9" }}>{"{"}</span>
                </div>
                <div style={{ paddingLeft: "14px" }}>
                  <span style={{ color: "#a78bfa" }}>final </span>
                  <span style={{ color: "#34d399" }}>bool </span>
                  <span style={{ color: "#f1f5f9" }}>focusesOnCleanArchitecture = </span>
                  <span style={{ color: "#4ade80" }}>true</span>
                  <span style={{ color: "#f1f5f9" }}>;</span>
                </div>
                <div><span style={{ color: "#f1f5f9" }}>{"}"}</span></div>
              </div>
            </motion.div>

            {/* Right Column: Approach, Competencies, Quick Facts */}
            <motion.div variants={fadeInUp}>
              {/* Engineering Philosophy */}
              <div className="glass-card" style={{ borderRadius: "20px", padding: "clamp(20px, 3.5vw, 32px)", marginBottom: "20px" }}>
                <h4 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "clamp(1.05rem, 2.5vw, 1.15rem)", fontWeight: 700, color: "#f8fafc", marginBottom: "14px", display: "flex", alignItems: "center", gap: "8px" }}>
                  <ShieldCheck size={18} style={{ color: "#a78bfa" }} />
                  <span>Engineering Philosophy</span>
                </h4>
                <p style={{ color: "#cbd5e1", lineHeight: 1.8, fontSize: "clamp(0.88rem, 2vw, 0.95rem)", marginBottom: "14px" }}>
                  {developerInfo.about.split("\n\n")[1]}
                </p>
                <p style={{ color: "#cbd5e1", lineHeight: 1.8, fontSize: "clamp(0.88rem, 2vw, 0.95rem)" }}>
                  {developerInfo.about.split("\n\n")[2]}
                </p>
              </div>

              {/* Core Competencies Grid */}
              <div className="glass-card" style={{ borderRadius: "20px", padding: "clamp(20px, 3.5vw, 32px)", marginBottom: "20px" }}>
                <h4 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "clamp(0.95rem, 2.5vw, 1.05rem)", fontWeight: 700, color: "#f8fafc", marginBottom: "16px" }}>
                  Core Competencies
                </h4>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(130px, 1fr))", gap: "10px" }}>
                  {coreHighlights.map((h) => {
                    const Icon = h.icon;
                    return (
                      <div
                        key={h.label}
                        style={{ display: "flex", alignItems: "center", gap: "8px", padding: "10px 12px", background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)", borderRadius: "10px" }}
                      >
                        <Icon size={16} style={{ color: h.color, flexShrink: 0 }} />
                        <span style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "0.8rem", fontWeight: 500, color: "#e2e8f0", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{h.label}</span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Quick Facts */}
              <div className="glass-card" style={{ borderRadius: "20px", padding: "clamp(18px, 3vw, 24px) clamp(20px, 3.5vw, 32px)" }}>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(120px, 1fr))", gap: "clamp(12px, 2.5vw, 20px)" }}>
                  {[
                    { label: "Location", value: "Pakistan", icon: MapPin, color: "#38bdf8" },
                    { label: "Experience", value: "2+ Years", icon: Clock, color: "#a78bfa" },
                    { label: "Availability", value: "Immediate", icon: CheckCircle2, color: "#4ade80" },
                    { label: "Languages", value: "English, Urdu", icon: Globe2, color: "#fb923c" },
                  ].map((fact) => {
                    const Icon = fact.icon;
                    return (
                      <div key={fact.label}>
                        <p style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.68rem", color: "#94a3b8", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: "4px", display: "flex", alignItems: "center", gap: "5px" }}>
                          <Icon size={12} style={{ color: fact.color }} />
                          <span>{fact.label}</span>
                        </p>
                        <p style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "0.9rem", fontWeight: 600, color: "#f8fafc" }}>
                          {fact.value}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}


