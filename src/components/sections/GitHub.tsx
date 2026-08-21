import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { fadeInUp, staggerContainer } from "../../utils/animations";

// Generate mock contribution data
function generateContributions() {
  const weeks = 52;
  const days = 7;
  const data: number[][] = [];
  for (let w = 0; w < weeks; w++) {
    const week: number[] = [];
    for (let d = 0; d < days; d++) {
      // Simulate realistic contribution patterns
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
  TypeScript: "#2b7489",
  JavaScript: "#f1e05a",
  Shell: "#89e051",
};

const languages = [
  { name: "Dart", percent: 65, color: "#00B4AB" },
  { name: "Python", percent: 20, color: "#3572A5" },
  { name: "TypeScript", percent: 10, color: "#2b7489" },
  { name: "Other", percent: 5, color: "#555" },
];

const repos = [
  { name: "flutter-ecommerce-app", desc: "Full-featured eCommerce app built with Flutter & Firebase", lang: "Dart", stars: 12, forks: 4 },
  { name: "educational-app-flutter", desc: "E-learning platform with video lessons and quizzes", lang: "Dart", stars: 8, forks: 2 },
  { name: "ai-whatsapp-chatbot", desc: "Intelligent WhatsApp chatbot powered by OpenAI GPT", lang: "Python", stars: 15, forks: 6 },
  { name: "ai-automation-system", desc: "Business automation platform with FastAPI & Docker", lang: "Python", stars: 7, forks: 3 },
  { name: "flutter-clean-architecture", desc: "Boilerplate for Flutter apps with Clean Architecture", lang: "Dart", stars: 21, forks: 9 },
  { name: "flutter-getx-starter", desc: "GetX state management starter template", lang: "Dart", stars: 11, forks: 5 },
];

const intensityColors = [
  "rgba(255,255,255,0.04)",
  "rgba(139,92,246,0.25)",
  "rgba(139,92,246,0.45)",
  "rgba(139,92,246,0.65)",
  "rgba(139,92,246,0.85)",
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
            <span className="section-badge" style={{ marginBottom: "16px", display: "inline-flex" }}>⭐ GitHub</span>
            <h2 className="section-title" style={{ color: "#f1f5f9", marginBottom: "14px", display: "block" }}>
              GitHub <span className="gradient-text">Activity</span>
            </h2>
            <p style={{ color: "rgba(148,163,184,0.75)", fontSize: "clamp(0.9rem, 2vw, 1rem)", maxWidth: "480px", margin: "0 auto" }}>
              Open source contributions and project repositories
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
                background: "linear-gradient(135deg, rgba(139,92,246,0.06), rgba(56,189,248,0.03))",
                border: "1px solid rgba(139,92,246,0.15)",
              }}
            >
              {/* Avatar */}
              <div
                style={{
                  width: "clamp(60px, 8vw, 80px)",
                  height: "clamp(60px, 8vw, 80px)",
                  borderRadius: "50%",
                  background: "linear-gradient(135deg, #7c3aed, #4f46e5, #2563eb)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "clamp(1.6rem, 3vw, 2rem)",
                  boxShadow: "0 0 30px rgba(139,92,246,0.3)",
                  flexShrink: 0,
                }}
              >
                👨‍💻
              </div>

              <div style={{ flex: 1, minWidth: "180px" }}>
                <h3 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "clamp(1.2rem, 3vw, 1.4rem)", fontWeight: 700, color: "#f1f5f9", marginBottom: "2px" }}>
                  Abdul Rehman
                </h3>
                <p style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.8rem", color: "#a78bfa", marginBottom: "8px" }}>
                  @rehman1783
                </p>
                <p style={{ color: "rgba(148,163,184,0.75)", fontSize: "clamp(0.82rem, 1.8vw, 0.9rem)" }}>
                  Flutter Developer | Building cross-platform mobile apps 📱
                </p>
              </div>

              {/* Stats */}
              <div style={{ display: "flex", gap: "clamp(16px, 3vw, 32px)", flexWrap: "wrap" }}>
                {[
                  { label: "Repos", value: "15+" },
                  { label: "Commits", value: "500+" },
                  { label: "Stars", value: "74+" },
                ].map((stat) => (
                  <div key={stat.label} style={{ textAlign: "center" }}>
                    <div style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "clamp(1.2rem, 3vw, 1.5rem)", fontWeight: 800, background: "linear-gradient(135deg, #a78bfa, #38bdf8)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
                      {stat.value}
                    </div>
                    <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.68rem", color: "rgba(148,163,184,0.5)", textTransform: "uppercase", letterSpacing: "0.08em" }}>
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>

              <a
                href="https://github.com/rehman1783"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  padding: "10px clamp(16px, 3vw, 24px)",
                  background: "linear-gradient(135deg, #7c3aed, #4f46e5)",
                  borderRadius: "10px",
                  color: "white",
                  fontSize: "0.85rem",
                  fontWeight: 600,
                  fontFamily: "'Space Grotesk', sans-serif",
                  textDecoration: "none",
                  whiteSpace: "nowrap",
                  boxShadow: "0 0 20px rgba(139,92,246,0.3)",
                }}
              >
                View Profile ↗
              </a>
            </div>
          </motion.div>

          {/* Contribution Graph */}
          <motion.div variants={fadeInUp} style={{ marginBottom: "clamp(24px, 4vw, 40px)" }}>
            <div
              className="glass-card custom-scrollbar"
              style={{ borderRadius: "20px", padding: "clamp(20px, 3.5vw, 32px)", overflowX: "auto" }}
            >
              <h3 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "clamp(0.95rem, 2vw, 1rem)", fontWeight: 700, color: "#f1f5f9", marginBottom: "20px", display: "flex", alignItems: "center", gap: "10px", flexWrap: "wrap" }}>
                <span>📊 Contribution Graph</span>
                <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.72rem", color: "rgba(148,163,184,0.5)", fontWeight: 400 }}>
                  (Last 52 weeks • Swipe to explore)
                </span>
              </h3>

              <div style={{ display: "flex", gap: "3px", width: "max-content", paddingBottom: "8px" }}>
                {contributions.map((week, wi) => (
                  <div key={wi} style={{ display: "flex", flexDirection: "column", gap: "3px" }}>
                    {week.map((day, di) => (
                      <motion.div
                        key={di}
                        initial={{ opacity: 0, scale: 0 }}
                        animate={inView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0 }}
                        transition={{ delay: (wi * 7 + di) * 0.002, duration: 0.2 }}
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
              <div style={{ display: "flex", alignItems: "center", gap: "8px", marginTop: "12px" }}>
                <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.68rem", color: "rgba(148,163,184,0.4)" }}>Less</span>
                {intensityColors.map((c, i) => (
                  <div key={i} style={{ width: "10px", height: "10px", borderRadius: "2px", background: c }} />
                ))}
                <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.68rem", color: "rgba(148,163,184,0.4)" }}>More</span>
              </div>
            </div>
          </motion.div>

          {/* Languages & Repos Grid */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 280px), 1fr))", gap: "clamp(16px, 3vw, 24px)", marginBottom: "clamp(24px, 4vw, 40px)" }}>
            {/* Language Stats */}
            <motion.div variants={fadeInUp}>
              <div className="glass-card" style={{ borderRadius: "20px", padding: "clamp(20px, 3.5vw, 32px)", height: "100%" }}>
                <h3 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "clamp(0.95rem, 2vw, 1rem)", fontWeight: 700, color: "#f1f5f9", marginBottom: "20px" }}>
                  🎨 Top Languages
                </h3>

                {/* Color bar */}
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
                      <span style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "0.85rem", color: "rgba(226,232,240,0.85)", flex: "1 1 auto", minWidth: "60px" }}>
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
                      <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.72rem", color: "rgba(148,163,184,0.6)", minWidth: "28px", textAlign: "right" }}>
                        {lang.percent}%
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* GitHub Stats */}
            <motion.div variants={fadeInUp}>
              <div className="glass-card" style={{ borderRadius: "20px", padding: "clamp(20px, 3.5vw, 32px)", height: "100%" }}>
                <h3 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "clamp(0.95rem, 2vw, 1rem)", fontWeight: 700, color: "#f1f5f9", marginBottom: "20px" }}>
                  📈 GitHub Stats
                </h3>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 110px), 1fr))", gap: "clamp(10px, 2vw, 16px)" }}>
                  {[
                    { label: "Total Stars", value: "74+", icon: "⭐" },
                    { label: "Total Forks", value: "29+", icon: "🍴" },
                    { label: "Contributions", value: "500+", icon: "📊" },
                    { label: "Repositories", value: "15+", icon: "📦" },
                    { label: "Pull Requests", value: "40+", icon: "🔃" },
                    { label: "Issues Closed", value: "25+", icon: "✅" },
                  ].map((stat) => (
                    <div
                      key={stat.label}
                      style={{
                        padding: "clamp(10px, 2vw, 16px)",
                        background: "rgba(255,255,255,0.02)",
                        border: "1px solid rgba(255,255,255,0.04)",
                        borderRadius: "12px",
                        textAlign: "center",
                      }}
                    >
                      <div style={{ fontSize: "1.2rem", marginBottom: "4px" }}>{stat.icon}</div>
                      <div style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "clamp(1rem, 2.5vw, 1.2rem)", fontWeight: 800, color: "#a78bfa", marginBottom: "2px" }}>
                        {stat.value}
                      </div>
                      <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.62rem", color: "rgba(148,163,184,0.45)", textTransform: "uppercase", letterSpacing: "0.06em" }}>
                        {stat.label}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>

          {/* Repositories */}
          <motion.div variants={fadeInUp}>
            <h3 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "clamp(1rem, 2.5vw, 1.1rem)", fontWeight: 700, color: "#f1f5f9", marginBottom: "20px" }}>
              📁 Latest Repositories
            </h3>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 260px), 1fr))",
                gap: "clamp(12px, 2vw, 16px)",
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
                  transition={{ delay: i * 0.06 + 0.2, duration: 0.5, ease: "easeOut" }}
                  whileHover={{ y: -4, borderColor: "rgba(139,92,246,0.3)" }}
                  style={{
                    padding: "clamp(14px, 2.5vw, 20px)",
                    background: "rgba(10,10,20,0.6)",
                    backdropFilter: "blur(20px)",
                    border: "1px solid rgba(139,92,246,0.1)",
                    borderRadius: "14px",
                    textDecoration: "none",
                    display: "flex",
                    flexDirection: "column",
                    gap: "8px",
                    transition: "all 0.3s ease",
                    cursor: "pointer",
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                    <span style={{ fontSize: "1rem" }}>📦</span>
                    <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.8rem", fontWeight: 600, color: "#a78bfa", wordBreak: "break-all" }}>
                      {repo.name}
                    </span>
                  </div>
                  <p style={{ color: "rgba(148,163,184,0.75)", fontSize: "0.8rem", lineHeight: 1.6 }}>
                    {repo.desc}
                  </p>
                  <div style={{ display: "flex", alignItems: "center", gap: "12px", marginTop: "auto", flexWrap: "wrap" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "4px" }}>
                      <div style={{ width: "8px", height: "8px", borderRadius: "50%", background: langColors[repo.lang] || "#666" }} />
                      <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.7rem", color: "rgba(148,163,184,0.5)" }}>
                        {repo.lang}
                      </span>
                    </div>
                    <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.7rem", color: "rgba(148,163,184,0.5)" }}>
                      ⭐ {repo.stars}
                    </span>
                    <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.7rem", color: "rgba(148,163,184,0.5)" }}>
                      🍴 {repo.forks}
                    </span>
                  </div>
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* GitHub CTA */}
          <motion.div variants={fadeInUp} style={{ marginTop: "clamp(36px, 6vw, 48px)", textAlign: "center" }}>
            <a
              href="https://github.com/rehman1783"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "10px",
                padding: "13px clamp(20px, 4vw, 32px)",
                background: "linear-gradient(135deg, #7c3aed, #4f46e5)",
                borderRadius: "12px",
                color: "white",
                fontSize: "0.92rem",
                fontWeight: 600,
                fontFamily: "'Space Grotesk', sans-serif",
                textDecoration: "none",
                boxShadow: "0 0 30px rgba(139,92,246,0.3)",
              }}
            >
              <span>⭐</span>
              <span>Follow on GitHub</span>
              <span>↗</span>
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

