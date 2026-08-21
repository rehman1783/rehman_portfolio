import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { techStack } from "../../data/portfolio";
import { fadeInUp, staggerContainer } from "../../utils/animations";
import { Cpu, Boxes } from "lucide-react";

// Infinite marquee rows
const row1 = techStack.slice(0, 8);
const row2 = techStack.slice(8, 16);

function MarqueeRow({ items, direction = "left", speed = 40 }: {
  items: typeof techStack;
  direction?: "left" | "right";
  speed?: number;
}) {
  const doubled = [...items, ...items];
  return (
    <div style={{ overflow: "hidden", width: "100%", maskImage: "linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)", WebkitMaskImage: "linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)" }}>
      <motion.div
        animate={{ x: direction === "left" ? [0, `-${50}%`] : [`-${50}%`, 0] }}
        transition={{ duration: speed, repeat: Infinity, ease: "linear" }}
        style={{ display: "flex", gap: "clamp(10px, 2vw, 16px)", width: "max-content" }}
      >
        {doubled.map((tech, i) => (
          <div
            key={`${tech.name}-${i}`}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              padding: "clamp(8px, 1.5vw, 10px) clamp(14px, 2.5vw, 20px)",
              background: "rgba(10, 14, 25, 0.85)",
              backdropFilter: "blur(12px)",
              border: "1px solid rgba(255, 255, 255, 0.08)",
              borderRadius: "100px",
              whiteSpace: "nowrap",
              flexShrink: 0,
            }}
          >
            <div
              style={{
                width: "24px",
                height: "24px",
                borderRadius: "6px",
                background: `${tech.color}20`,
                border: `1px solid ${tech.color}40`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: "0.6rem",
                fontWeight: 700,
                color: tech.color,
              }}
            >
              {tech.glyph.slice(0, 2)}
            </div>
            <span
              style={{
                fontFamily: "'Space Grotesk', sans-serif",
                fontSize: "clamp(0.82rem, 1.8vw, 0.88rem)",
                fontWeight: 600,
                color: "#f8fafc",
              }}
            >
              {tech.name}
            </span>
          </div>
        ))}
      </motion.div>
    </div>
  );
}

export default function TechStack() {
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true });

  return (
    <section ref={ref} style={{ padding: "clamp(48px, 6vw, 72px) 0", position: "relative", overflow: "hidden" }}>
      {/* Background ambient lighting */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "linear-gradient(to bottom, transparent, rgba(139,92,246,0.03) 50%, transparent)",
          pointerEvents: "none",
        }}
      />

      <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 clamp(16px, 3vw, 24px)", position: "relative", zIndex: 1 }}>
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
        >
          <motion.div variants={fadeInUp} style={{ textAlign: "center", marginBottom: "clamp(32px, 5vw, 48px)" }}>
            <span className="section-badge" style={{ marginBottom: "16px", display: "inline-flex" }}>
              <Cpu size={14} />
              <span>Core Tooling & SDKs</span>
            </span>
            <h2
              style={{
                fontFamily: "'Space Grotesk', sans-serif",
                fontSize: "clamp(1.4rem, 3.5vw, 2rem)",
                fontWeight: 700,
                color: "#f8fafc",
                letterSpacing: "-0.02em",
              }}
            >
              Technologies I <span className="gradient-text">Work With</span>
            </h2>
          </motion.div>
        </motion.div>
      </div>

      {/* Marquee rows */}
      <div style={{ display: "flex", flexDirection: "column", gap: "clamp(10px, 2vw, 16px)" }}>
        <MarqueeRow items={row1} direction="left" speed={35} />
        <MarqueeRow items={row2.length > 0 ? row2 : row1} direction="right" speed={30} />
      </div>
    </section>
  );
}


