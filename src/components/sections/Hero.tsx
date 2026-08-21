import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { developerInfo } from "../../data/portfolio";
import { 
  Sparkles, 
  Smartphone, 
  Layers, 
  ArrowRight, 
  Mail, 
  Phone, 
  MapPin, 
  CheckCircle2, 
  Download,
  Terminal,
  Cpu,
  Award,
  Calendar
} from "lucide-react";
import { Github } from "../icons/GithubIcon";

const ROLES = developerInfo.roles;

const engineeringHighlights = [
  { label: "Flutter & Dart", icon: Smartphone, color: "#38bdf8" },
  { label: "Clean Architecture", icon: Layers, color: "#a78bfa" },
  { label: "Firebase & Cloud", icon: Cpu, color: "#fbbf24" },
  { label: "AI & Automation", icon: Terminal, color: "#34d399" },
];

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [copied, setCopied] = useState<string | null>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animRef = useRef<number>(0);

  // Typing effect
  useEffect(() => {
    const currentRole = ROLES[roleIndex];
    let timeout: ReturnType<typeof setTimeout>;

    if (!isDeleting && displayText === currentRole) {
      timeout = setTimeout(() => setIsDeleting(true), 2400);
    } else if (isDeleting && displayText === "") {
      setIsDeleting(false);
      setRoleIndex((i) => (i + 1) % ROLES.length);
    } else {
      const speed = isDeleting ? 35 : 65;
      timeout = setTimeout(() => {
        setDisplayText(
          isDeleting
            ? currentRole.slice(0, displayText.length - 1)
            : currentRole.slice(0, displayText.length + 1)
        );
      }, speed);
    }

    return () => clearTimeout(timeout);
  }, [displayText, isDeleting, roleIndex]);

  // Particle canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const particles: {
      x: number; y: number; vx: number; vy: number;
      size: number; alpha: number; color: string;
    }[] = [];

    const colors = ["rgba(139,92,246,", "rgba(56,189,248,", "rgba(236,72,153,"];
    const count = window.innerWidth < 768 ? 25 : 50;

    for (let i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.25,
        vy: (Math.random() - 0.5) * 0.25,
        size: Math.random() * 1.5 + 0.5,
        alpha: Math.random() * 0.4 + 0.1,
        color: colors[Math.floor(Math.random() * colors.length)],
      });
    }

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particles.forEach((p, i) => {
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `${p.color}${p.alpha})`;
        ctx.fill();

        // Draw subtle connections
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[j].x - p.x;
          const dy = particles[j].y - p.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 90) {
            ctx.beginPath();
            ctx.strokeStyle = `rgba(139,92,246,${0.05 * (1 - dist / 90)})`;
            ctx.lineWidth = 0.5;
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }
      });

      animRef.current = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(animRef.current);
    };
  }, []);

  const copyToClipboard = (text: string, type: string) => {
    navigator.clipboard.writeText(text).then(() => {
      setCopied(type);
      setTimeout(() => setCopied(null), 2000);
    });
  };

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      style={{
        position: "relative",
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        overflow: "hidden",
        paddingTop: "clamp(90px, 14vh, 130px)",
        paddingBottom: "clamp(48px, 8vh, 72px)",
      }}
    >
      {/* Particle Canvas */}
      <canvas
        ref={canvasRef}
        style={{
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
          zIndex: 0,
        }}
      />

      {/* Background radial orbs */}
      <div
        className="hero-orb"
        style={{
          width: "min(650px, 90vw)",
          height: "min(650px, 90vw)",
          background: "radial-gradient(circle, rgba(139,92,246,0.1) 0%, transparent 70%)",
          top: "-120px",
          left: "-100px",
          animationDuration: "12s",
        }}
      />
      <div
        className="hero-orb"
        style={{
          width: "min(550px, 80vw)",
          height: "min(550px, 80vw)",
          background: "radial-gradient(circle, rgba(56,189,248,0.08) 0%, transparent 70%)",
          bottom: "-80px",
          right: "-60px",
          animationDuration: "14s",
          animationDelay: "-4s",
        }}
      />

      {/* Subtle grid background */}
      <div
        className="grid-bg"
        style={{
          position: "absolute",
          inset: 0,
          opacity: 0.35,
          pointerEvents: "none",
          zIndex: 0,
        }}
      />

      {/* Main Content */}
      <div
        style={{
          position: "relative",
          zIndex: 2,
          maxWidth: "1000px",
          width: "100%",
          margin: "0 auto",
          padding: "0 clamp(16px, 4vw, 24px)",
          textAlign: "center",
        }}
      >
        {/* Availability Badge */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.3, duration: 0.5 }}
          style={{ marginBottom: "clamp(16px, 3vh, 24px)" }}
        >
          <span className="section-badge" style={{ gap: "10px" }}>
            <span
              style={{
                width: "8px",
                height: "8px",
                borderRadius: "50%",
                background: "#4ade80",
                display: "inline-block",
                boxShadow: "0 0 10px #4ade80",
                animation: "pulse-glow 2s ease-in-out infinite",
              }}
            />
            <span>Available for Opportunities & Projects</span>
          </span>
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.45, duration: 0.65, ease: [0.23, 1, 0.32, 1] }}
          style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontSize: "clamp(2.2rem, 6.5vw, 4.8rem)",
            fontWeight: 800,
            lineHeight: 1.12,
            letterSpacing: "-0.03em",
            marginBottom: "14px",
            color: "#f8fafc",
            wordBreak: "break-word",
          }}
        >
          Abdul Rehman
        </motion.h1>

        {/* Typing Role Banner */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.6, duration: 0.5 }}
          style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: "clamp(0.95rem, 2.8vw, 1.35rem)",
            fontWeight: 600,
            color: "#c4b5fd",
            marginBottom: "clamp(16px, 2.5vh, 24px)",
            minHeight: "1.8em",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "6px",
            flexWrap: "wrap",
          }}
        >
          <span style={{ color: "#38bdf8", opacity: 0.8 }}>❯</span>
          <span className="gradient-text">{displayText}</span>
          <span
            style={{
              display: "inline-block",
              width: "2px",
              height: "1.2em",
              background: "#8b5cf6",
              marginLeft: "2px",
              animation: "blink 1s step-end infinite",
            }}
          />
        </motion.div>

        {/* Clear Professional Value Proposition */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.75, duration: 0.55 }}
          style={{
            fontSize: "clamp(0.95rem, 2vw, 1.1rem)",
            color: "#cbd5e1",
            lineHeight: 1.8,
            maxWidth: "720px",
            margin: "0 auto clamp(24px, 4vh, 36px)",
            fontWeight: 400,
          }}
        >
          Specializing in building robust, high-performance cross-platform mobile applications for <strong style={{ color: "#ffffff" }}>iOS & Android</strong> with <span style={{ color: "#a78bfa", fontWeight: 600 }}>Clean Architecture</span>, modern state management (GetX, BLoC, Riverpod), and AI-driven automation workflows.
        </motion.p>

        {/* Key Competency Pills */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.9, duration: 0.5 }}
          style={{
            display: "flex",
            gap: "8px",
            justifyContent: "center",
            flexWrap: "wrap",
            marginBottom: "clamp(28px, 4.5vh, 44px)",
          }}
        >
          {engineeringHighlights.map((item) => {
            const Icon = item.icon;
            return (
              <span
                key={item.label}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "6px",
                  padding: "6px 14px",
                  background: "rgba(255, 255, 255, 0.03)",
                  border: "1px solid rgba(255, 255, 255, 0.08)",
                  borderRadius: "100px",
                  fontSize: "0.8rem",
                  fontWeight: 500,
                  color: "#e2e8f0",
                  fontFamily: "'Space Grotesk', sans-serif",
                }}
              >
                <Icon size={14} style={{ color: item.color }} />
                <span>{item.label}</span>
              </span>
            );
          })}
        </motion.div>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 3.05, duration: 0.55 }}
          className="hero-cta-group"
          style={{
            display: "flex",
            gap: "12px",
            justifyContent: "center",
            flexWrap: "wrap",
            marginBottom: "clamp(32px, 5vh, 52px)",
          }}
        >
          <motion.button
            whileHover={{ scale: 1.03, y: -2 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => scrollToSection("projects")}
            className="btn-primary hero-cta-btn"
          >
            <span>Explore Featured Work</span>
            <ArrowRight size={16} />
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.03, y: -2 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => scrollToSection("contact")}
            className="btn-secondary hero-cta-btn"
          >
            <Mail size={16} />
            <span>Contact Developer</span>
          </motion.button>

          <motion.a
            href="https://github.com/rehman1783"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.03, y: -2 }}
            whileTap={{ scale: 0.97 }}
            className="btn-secondary hero-cta-btn"
          >
            <Github size={16} />
            <span>GitHub Profile</span>
          </motion.a>
        </motion.div>

        {/* Quick Contact & Verified Channels */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 3.2, duration: 0.5 }}
          style={{
            display: "flex",
            gap: "10px",
            justifyContent: "center",
            flexWrap: "wrap",
            width: "100%",
          }}
        >
          {[
            {
              icon: Mail,
              label: "Email",
              value: developerInfo.email,
              type: "email",
            },
            {
              icon: Phone,
              label: "Phone",
              value: developerInfo.phone,
              type: "phone",
            },
            {
              icon: MapPin,
              label: "Location",
              value: developerInfo.location,
              type: "location",
            },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <motion.button
                key={item.type}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => {
                  if (item.type !== "location") {
                    copyToClipboard(item.value, item.type);
                  }
                }}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  padding: "7px clamp(12px, 2.5vw, 16px)",
                  background: "rgba(255, 255, 255, 0.03)",
                  border: "1px solid rgba(255, 255, 255, 0.08)",
                  borderRadius: "100px",
                  color: "#cbd5e1",
                  fontSize: "clamp(0.75rem, 1.8vw, 0.82rem)",
                  fontFamily: "'Space Grotesk', sans-serif",
                  cursor: item.type !== "location" ? "pointer" : "default",
                  transition: "all 0.25s ease",
                  maxWidth: "100%",
                }}
              >
                <Icon size={14} style={{ color: "#a78bfa", flexShrink: 0 }} />
                <span
                  style={{
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: "clamp(0.72rem, 1.8vw, 0.78rem)",
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                    whiteSpace: "nowrap",
                  }}
                >
                  {copied === item.type ? "✓ Copied to clipboard" : item.value}
                </span>
              </motion.button>
            );
          })}
        </motion.div>
      </div>

      <style>{`
        @keyframes blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0; }
        }
        @keyframes pulse-glow {
          0%, 100% { box-shadow: 0 0 6px #4ade80; }
          50% { box-shadow: 0 0 12px #4ade80, 0 0 20px rgba(74,222,128,0.3); }
        }
        @media (max-width: 480px) {
          .hero-cta-group {
            flex-direction: column;
            width: 100%;
          }
          .hero-cta-btn {
            width: 100%;
            text-align: center;
          }
        }
      `}</style>
    </section>
  );
}


