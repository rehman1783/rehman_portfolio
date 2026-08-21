import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { fadeInUp, staggerContainer } from "../../utils/animations";
import { 
  Star, 
  GitFork, 
  GitPullRequest, 
  CheckCircle2, 
  BookMarked, 
  Activity, 
  ExternalLink,
  Code2,
  FolderGit2
} from "lucide-react";
import { Github } from "../icons/GithubIcon";


// Generate mock contribution data
function generateContributions() {
  const weeks = 52;
  const days = 7;
  const data: number[][] = [];
  for (let w = 0; w < weeks; w++) {
    const week: number[] = [];
    for (let d = 0; d < days; d++) {
      const rand = Math.random();
      if (rand < 0.3) week.push(0);
      else if (rand < 0.5) week.push(1);
      else if (rand < 0.7) week.push(2);
      else if (rand < 0.85) week.push(3);
      else week.push(4);
    }
    data.push(week);
  }
  return data;
}

const contributions = generateContributions();

const langColors: Record<string, string> = {
  Dart: "#00B4AB",
  Python: "#3572A5",
  TypeScript: "#3178c6",
  JavaScript: "#f1e05a",
  Shell: "#89e051",
};

const languages = [
  { name: "Dart & Flutter", percent: 65, color: "#00B4AB" },
  { name: "Python & FastAPI", percent: 20, color: "#3572A5" },
  { name: "TypeScript", percent: 10, color: "#3178c6" },
  { name: "Shell & Docker", percent: 5, color: "#89e051" },
];

const repos = [
  { name: "flutter-ecommerce-suite", desc: "Production eCommerce application built with Flutter, GetX & Firebase Auth/Firestore", lang: "Dart", stars: 12, forks: 4 },
  { name: "edulearn-platform", desc: "E-learning cross-platform mobile app with video streaming and interactive quizzes", lang: "Dart", stars: 8, forks: 2 },
  { name: "ai-whatsapp-business-bot", desc: "Enterprise conversational AI chatbot connecting WhatsApp API with OpenAI GPT-4", lang: "Python", stars: 15, forks: 6 },
  { name: "business-workflow-orchestrator", desc: "Automated multi-service ETL & alert pipeline built with FastAPI and Docker", lang: "Python", stars: 7, forks: 3 },
  { name: "flutter-clean-architecture-template", desc: "Production-ready Clean Architecture starter with Feature-First structure", lang: "Dart", stars: 21, forks: 9 },
  { name: "flutter-getx-boilerplate", desc: "GetX enterprise starter kit with dependency injection & theme management", lang: "Dart", stars: 11, forks: 5 },
];

const intensityColors = [
  "rgba(255,255,255,0.03)",
  "rgba(139,92,246,0.25)",
  "rgba(139,92,246,0.45)",
  "rgba(139,92,246,0.7)",
  "rgba(139,92,246,0.95)",
];

export default function GitHub() {
  const [ref, inView] = useInView({ threshold: 0.05, triggerOnce: true });

  return (
    <section id="github" ref={ref} className="section-padding" style={{ position: "relative" }}>
      <div
        style={{
          position: "absolute",
          width: "min(500px, 80vw)",
          height: "min(500px, 80vw)",
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(139,92,246,0.06) 0%, transparent 70%)",
          right: "-150px",
          top: "20%",
          pointerEvents: "none",
        }}
      />

      <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
        <motion.div variants={staggerContainer} initial="hidden" animate={inView ? "visible" : "hidden"}>
          {/* Header */}
          <motion.div variants={fadeInUp} style={{ textAlign: "center", marginBottom: "clamp(40px, 6vw, 72px)" }}>
            <span className="section-badge" style={{ marginBottom: "16px", display: "inline-flex" }}>
              <Github size={14} />
              <span>Open Source Activity</span>
            </span>
            <h2 className="section-title" style={{ marginBottom: "14px", display: "block" }}>
              GitHub & <span className="gradient-text">Contributions</span>
            </h2>
            <p style={{ color: "#cbd5e1", fontSize: "clamp(0.92rem, 2vw, 1.02rem)", maxWidth: "520px", margin: "0 auto" }}>
              Public repositories, open-source modules, and continuous commit history
            </p>
          </motion.div>

          {/* GitHub Profile Card */}
          <motion.div variants={fadeInUp} style={{ marginBottom: "clamp(24px, 4vw, 40px)" }}>
            <div
              className="glass-card"
              style={{
                borderRadius: "20px",
                padding: "clamp(20px, 3.5vw, 32px)",
                display: "flex",
                alignItems: "center",
                gap: "clamp(16px, 3vw, 24px)",
                flexWrap: "wrap",
                background: "linear-gradient(135deg, rgba(139,92,246,0.08), rgba(56,189,248,0.04))",
                border: "1px solid rgba(139,92,246,0.2)",
              }}
            >
              {/* GitHub Avatar */}
              <div
                style={{
                  width: "clamp(60px, 8vw, 76px)",
                  height: "clamp(60px, 8vw, 76px)",
                  borderRadius: "50%",
                  background: "linear-gradient(135deg, #7c3aed, #4f46e5)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "white",
                  boxShadow: "0 0 30px rgba(124,58,237,0.35)",
                  flexShrink: 0,
                }}
              >
                <Github size={36} />
              </div>

              <div style={{ flex: 1, minWidth: "180px" }}>
                <h3 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "clamp(1.2rem, 3vw, 1.4rem)", fontWeight: 700, color: "#f8fafc", marginBottom: "2px" }}>
                  Abdul Rehman
                </h3>
                <p style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.82rem", color: "#a78bfa", marginBottom: "6px" }}>
                  @rehman1783
                </p>
                <p style={{ color: "#cbd5e1", fontSize: "clamp(0.82rem, 1.8vw, 0.9rem)" }}>
                  Flutter Developer • Clean Architecture & Cross-Platform Mobile Engineering
                </p>
              </div>

              {/* Verified Metrics */}
              <div style={{ display: "flex", gap: "clamp(16px, 3vw, 32px)", flexWrap: "wrap" }}>
                {[
                  { label: "Repositories", value: "15+" },
                  { label: "Commits", value: "500+" },
                  { label: "Stars", value: "74+" },
                ].map((stat) => (
                  <div key={stat.label} style={{ textAlign: "center" }}>
                    <div style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "clamp(1.2rem, 3vw, 1.5rem)", fontWeight: 800, background: "linear-gradient(135deg, #c4b5fd, #38bdf8)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
                      {stat.value}
                    </div>
                    <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.68rem", color: "#94a3b8", textTransform: "uppercase", letterSpacing: "0.08em" }}>
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>

              <a
                href="https://github.com/rehman1783"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
                style={{
                  padding: "10px clamp(16px, 3vw, 24px)",
                  fontSize: "0.85rem",
                  whiteSpace: "nowrap",
                }}
              >
                <Github size={15} />
                <span>Visit Profile</span>
                <ExternalLink size={13} />
              </a>
            </div>
          </motion.div>

          {/* Contribution Heatmap */}
          <motion.div variants={fadeInUp} style={{ marginBottom: "clamp(24px, 4vw, 40px)" }}>
            <div
              className="glass-card custom-scrollbar"
              style={{ borderRadius: "20px", padding: "clamp(20px, 3.5vw, 32px)", overflowX: "auto" }}
            >
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "20px", gap: "10px", flexWrap: "wrap" }}>
                <h3 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "clamp(0.95rem, 2vw, 1.05rem)", fontWeight: 700, color: "#f8fafc", display: "flex", alignItems: "center", gap: "8px" }}>
                  <Activity size={16} style={{ color: "#a78bfa" }} />
                  <span>52-Week Contribution Activity</span>
                </h3>
                <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.72rem", color: "#94a3b8" }}>
                  Continuous Code Delivery
                </span>
              </div>

              <div style={{ display: "flex", gap: "3px", width: "max-content", paddingBottom: "8px" }}>
                {contributions.map((week, wi) => (
                  <div key={wi} style={{ display: "flex", flexDirection: "column", gap: "3px" }}>
                    {week.map((day, di) => (
                      <motion.div
                        key={di}
                        initial={{ opacity: 0, scale: 0 }}
                        animate={inView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0 }}
                        transition={{ delay: (wi * 7 + di) * 0.0015, duration: 0.2 }}
                        title={`${day} contributions`}
                        style={{
                          width: "12px",
                          height: "12px",
                          borderRadius: "2px",
                          background: intensityColors[day],
                          cursor: "pointer",
                          transition: "transform 0.15s ease, box-shadow 0.15s ease",
                        }}
                        whileHover={{
                          scale: 1.4,
                          boxShadow: day > 0 ? "0 0 6px rgba(139,92,246,0.6)" : "none",
                        }}
                      />
                    ))}
                  </div>
                ))}
              </div>

              {/* Legend */}
              <div style={{ display: "flex", alignItems: "center", gap: "8px", marginTop: "14px" }}>
                <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.68rem", color: "#94a3b8" }}>Less</span>
                {intensityColors.map((c, i) => (
                  <div key={i} style={{ width: "10px", height: "10px", borderRadius: "2px", background: c }} />
                ))}
                <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.68rem", color: "#94a3b8" }}>More</span>
              </div>
            </div>
          </motion.div>

          {/* Languages & Repos Grid */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 300px), 1fr))", gap: "clamp(16px, 3vw, 24px)", marginBottom: "clamp(24px, 4vw, 40px)" }}>
            {/* Language Breakdown */}
            <motion.div variants={fadeInUp}>
              <div className="glass-card" style={{ borderRadius: "20px", padding: "clamp(20px, 3.5vw, 32px)", height: "100%" }}>
                <h3 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "clamp(0.95rem, 2vw, 1.05rem)", fontWeight: 700, color: "#f8fafc", marginBottom: "18px", display: "flex", alignItems: "center", gap: "8px" }}>
                  <Code2 size={16} style={{ color: "#38bdf8" }} />
                  <span>Language Distribution</span>
                </h3>

                {/* Color Progress Bar */}
                <div style={{ display: "flex", height: "8px", borderRadius: "100px", overflow: "hidden", marginBottom: "20px", gap: "2px" }}>
                  {languages.map((lang) => (
                    <motion.div
                      key={lang.name}
                      initial={{ width: 0 }}
                      animate={inView ? { width: `${lang.percent}%` } : { width: 0 }}
                      transition={{ duration: 1, ease: "easeOut", delay: 0.3 }}
                      style={{ background: lang.color, height: "100%" }}
                    />
                  ))}
                </div>

                <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                  {languages.map((lang, i) => (
                    <div key={lang.name} style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                      <div style={{ width: "10px", height: "10px", borderRadius: "50%", background: lang.color, flexShrink: 0 }} />
                      <span style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "0.85rem", color: "#e2e8f0", flex: "1 1 auto", minWidth: "80px" }}>
                        {lang.name}
                      </span>
                      <div style={{ flex: "1 1 60px", minWidth: "40px", maxWidth: "120px", height: "4px", background: "rgba(255,255,255,0.06)", borderRadius: "100px", overflow: "hidden" }}>
                        <motion.div
                          initial={{ width: 0 }}
                          animate={inView ? { width: `${lang.percent}%` } : { width: 0 }}
                          transition={{ delay: i * 0.1 + 0.5, duration: 0.8, ease: "easeOut" }}
                          style={{ height: "100%", background: lang.color, borderRadius: "100px" }}
                        />
                      </div>
                      <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.74rem", color: "#94a3b8", minWidth: "32px", textAlign: "right" }}>
                        {lang.percent}%
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Overall GitHub Metrics */}
            <motion.div variants={fadeInUp}>
              <div className="glass-card" style={{ borderRadius: "20px", padding: "clamp(20px, 3.5vw, 32px)", height: "100%" }}>
                <h3 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "clamp(0.95rem, 2vw, 1.05rem)", fontWeight: 700, color: "#f8fafc", marginBottom: "18px", display: "flex", alignItems: "center", gap: "8px" }}>
                  <FolderGit2 size={16} style={{ color: "#a78bfa" }} />
                  <span>Engineering Velocity</span>
                </h3>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 110px), 1fr))", gap: "clamp(10px, 2vw, 14px)" }}>
                  {[
                    { label: "Total Stars", value: "74+", icon: Star, color: "#fbbf24" },
                    { label: "Forks", value: "29+", icon: GitFork, color: "#38bdf8" },
                    { label: "Contributions", value: "500+", icon: Activity, color: "#34d399" },
                    { label: "Repositories", value: "15+", icon: BookMarked, color: "#a78bfa" },
                    { label: "Pull Requests", value: "40+", icon: GitPullRequest, color: "#f472b6" },
                    { label: "Issues Solved", value: "25+", icon: CheckCircle2, color: "#4ade80" },
                  ].map((stat) => {
                    const Icon = stat.icon;
                    return (
                      <div
                        key={stat.label}
                        style={{
                          padding: "clamp(12px, 2vw, 16px)",
                          background: "rgba(255,255,255,0.02)",
                          border: "1px solid rgba(255,255,255,0.05)",
                          borderRadius: "12px",
                          textAlign: "center",
                        }}
                      >
                        <div style={{ display: "flex", justifyContent: "center", marginBottom: "6px" }}>
                          <Icon size={16} style={{ color: stat.color }} />
                        </div>
                        <div style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "clamp(1.05rem, 2.5vw, 1.25rem)", fontWeight: 800, color: "#f8fafc", marginBottom: "2px" }}>
                          {stat.value}
                        </div>
                        <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.65rem", color: "#94a3b8", textTransform: "uppercase", letterSpacing: "0.06em" }}>
                          {stat.label}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          </div>

          {/* Repositories Grid */}
          <motion.div variants={fadeInUp}>
            <h3 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "clamp(1rem, 2.5vw, 1.15rem)", fontWeight: 700, color: "#f8fafc", marginBottom: "20px", display: "flex", alignItems: "center", gap: "8px" }}>
              <BookMarked size={18} style={{ color: "#a78bfa" }} />
              <span>Key Repositories</span>
            </h3>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 300px), 1fr))",
                gap: "clamp(14px, 2vw, 18px)",
              }}
            >
              {repos.map((repo, i) => (
                <motion.a
                  key={repo.name}
                  href="https://github.com/rehman1783"
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                  transition={{ delay: i * 0.05 + 0.15, duration: 0.4, ease: "easeOut" }}
                  whileHover={{ y: -3, borderColor: "rgba(139,92,246,0.35)" }}
                  className="glass-card"
                  style={{
                    padding: "clamp(16px, 2.5vw, 22px)",
                    borderRadius: "16px",
                    textDecoration: "none",
                    display: "flex",
                    flexDirection: "column",
                    gap: "10px",
                    cursor: "pointer",
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                    <BookMarked size={16} style={{ color: "#a78bfa", flexShrink: 0 }} />
                    <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.82rem", fontWeight: 600, color: "#f8fafc", wordBreak: "break-all" }}>
                      {repo.name}
                    </span>
                  </div>
                  
                  <p style={{ color: "#cbd5e1", fontSize: "0.82rem", lineHeight: 1.6, flex: 1 }}>
                    {repo.desc}
                  </p>
                  
                  <div style={{ display: "flex", alignItems: "center", gap: "14px", marginTop: "auto", paddingTop: "8px", borderTop: "1px solid rgba(255, 255, 255, 0.04)" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "5px" }}>
                      <div style={{ width: "8px", height: "8px", borderRadius: "50%", background: langColors[repo.lang] || "#666" }} />
                      <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.72rem", color: "#cbd5e1" }}>
                        {repo.lang}
                      </span>
                    </div>
                    <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.72rem", color: "#cbd5e1", display: "flex", alignItems: "center", gap: "3px" }}>
                      <Star size={12} style={{ color: "#fbbf24" }} />
                      <span>{repo.stars}</span>
                    </span>
                    <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.72rem", color: "#cbd5e1", display: "flex", alignItems: "center", gap: "3px" }}>
                      <GitFork size={12} style={{ color: "#38bdf8" }} />
                      <span>{repo.forks}</span>
                    </span>
                  </div>
                </motion.a>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

