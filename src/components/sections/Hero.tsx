import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { developerInfo } from "../../data/portfolio";

const ROLES = developerInfo.roles;

function FloatingIcon({ item, index }: { item: typeof floatingIconsData[0]; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0 }}
      animate={{
        opacity: 0.6,
        scale: 1,
        y: [0, -15, 0],
        rotate: [0, 5, -5, 0],
      }}
      transition={{
        opacity: { delay: 2.6 + item.delay, duration: 0.5 },
        scale: { delay: 2.6 + item.delay, duration: 0.5 },
        y: { duration: 4 + index * 0.5, repeat: Infinity, ease: "easeInOut", delay: item.delay },
        rotate: { duration: 4 + index * 0.5, repeat: Infinity, ease: "easeInOut", delay: item.delay },
      }}
      style={{
        position: "absolute",
        left: item.x,
        top: item.y,
        fontSize: item.size,
        pointerEvents: "none",
        zIndex: 1,
        filter: "drop-shadow(0 0 10px rgba(139,92,246,0.3))",
      }}
    >
      {item.icon}
    </motion.div>
  );
}

const floatingIconsData = [
  { icon: "📱", x: "8%", y: "20%", delay: 0, size: "2rem" },
  { icon: "⚡", x: "88%", y: "15%", delay: 0.5, size: "1.8rem" },
  { icon: "🔥", x: "5%", y: "70%", delay: 1, size: "1.6rem" },
  { icon: "🎯", x: "92%", y: "65%", delay: 1.5, size: "1.7rem" },
  { icon: "🚀", x: "15%", y: "45%", delay: 0.8, size: "1.5rem" },
  { icon: "💜", x: "80%", y: "40%", delay: 1.2, size: "1.4rem" },
  { icon: "🧩", x: "75%", y: "80%", delay: 0.3, size: "1.6rem" },
  { icon: "⚙️", x: "25%", y: "85%", delay: 0.9, size: "1.5rem" },
];

const floatingIcons = floatingIconsData;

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
      timeout = setTimeout(() => setIsDeleting(true), 2200);
    } else if (isDeleting && displayText === "") {
      setIsDeleting(false);
      setRoleIndex((i) => (i + 1) % ROLES.length);
    } else {
      const speed = isDeleting ? 40 : 70;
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

    for (let i = 0; i < 60; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        size: Math.random() * 1.5 + 0.5,
        alpha: Math.random() * 0.5 + 0.1,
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

        // Draw connections
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[j].x - p.x;
          const dy = particles[j].y - p.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 100) {
            ctx.beginPath();
            ctx.strokeStyle = `rgba(139,92,246,${0.06 * (1 - dist / 100)})`;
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
        paddingTop: "80px",
        paddingBottom: "40px",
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

      {/* Background orbs */}
      <div
        className="hero-orb"
        style={{
          width: "600px",
          height: "600px",
          background: "radial-gradient(circle, rgba(139,92,246,0.12) 0%, transparent 70%)",
          top: "-100px",
          left: "-100px",
          animationDuration: "10s",
        }}
      />
      <div
        className="hero-orb"
        style={{
          width: "500px",
          height: "500px",
          background: "radial-gradient(circle, rgba(56,189,248,0.08) 0%, transparent 70%)",
          bottom: "-50px",
          right: "-50px",
          animationDuration: "12s",
          animationDelay: "-4s",
        }}
      />
      <div
        className="hero-orb"
        style={{
          width: "300px",
          height: "300px",
          background: "radial-gradient(circle, rgba(236,72,153,0.06) 0%, transparent 70%)",
          top: "40%",
          left: "60%",
          animationDuration: "8s",
          animationDelay: "-2s",
        }}
      />

      {/* Grid background */}
      <div
        className="grid-bg"
        style={{
          position: "absolute",
          inset: 0,
          opacity: 0.4,
          pointerEvents: "none",
          zIndex: 0,
        }}
      />

      {/* Floating Icons */}
      {floatingIcons.map((item, i) => (
        <FloatingIcon key={i} item={item} index={i} />
      ))}

      {/* Main Content */}
      <div
        style={{
          position: "relative",
          zIndex: 2,
          maxWidth: "1000px",
          margin: "0 auto",
          padding: "0 24px",
          textAlign: "center",
        }}
      >
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.4, duration: 0.6 }}
          style={{ marginBottom: "32px" }}
        >
          <span className="section-badge">
            <span
              style={{
                width: "6px",
                height: "6px",
                borderRadius: "50%",
                background: "#4ade80",
                display: "inline-block",
                boxShadow: "0 0 8px #4ade80",
                animation: "pulse-glow 2s ease-in-out infinite",
              }}
            />
            Available for Work
          </span>
        </motion.div>

        {/* Name */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.55, duration: 0.7, ease: [0.23, 1, 0.32, 1] }}
          style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontSize: "clamp(2.8rem, 8vw, 5.5rem)",
            fontWeight: 800,
            lineHeight: 1.05,
            letterSpacing: "-0.04em",
            marginBottom: "16px",
            color: "#f1f5f9",
          }}
        >
          Hi, I'm{" "}
          <span
            style={{
              background: "linear-gradient(135deg, #a78bfa 0%, #38bdf8 50%, #ec4899 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            Abdul Rehman
          </span>
        </motion.h1>

        {/* Typing Role */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.7, duration: 0.6 }}
          style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: "clamp(1rem, 2.5vw, 1.4rem)",
            fontWeight: 500,
            color: "rgba(167,139,250,0.9)",
            marginBottom: "28px",
            minHeight: "2em",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "4px",
          }}
        >
          <span style={{ color: "rgba(56,189,248,0.6)" }}>{"// "}</span>
          {displayText}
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

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.85, duration: 0.6 }}
          style={{
            fontSize: "clamp(0.95rem, 2vw, 1.1rem)",
            color: "rgba(148,163,184,0.8)",
            lineHeight: 1.8,
            maxWidth: "680px",
            margin: "0 auto 48px",
            fontWeight: 400,
          }}
        >
          Passionate Flutter Developer with{" "}
          <span style={{ color: "#a78bfa", fontWeight: 600 }}>2+ years</span> of
          experience building scalable, high-performance cross-platform mobile
          applications with{" "}
          <span style={{ color: "#38bdf8", fontWeight: 600 }}>
            Clean Architecture
          </span>{" "}
          and modern state management.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 3.0, duration: 0.6 }}
          style={{
            display: "flex",
            gap: "16px",
            justifyContent: "center",
            flexWrap: "wrap",
            marginBottom: "64px",
          }}
        >
          <motion.button
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => scrollToSection("projects")}
            style={{
              padding: "14px 32px",
              background: "linear-gradient(135deg, #7c3aed, #4f46e5)",
              border: "1px solid rgba(139,92,246,0.4)",
              borderRadius: "12px",
              color: "white",
              fontSize: "0.95rem",
              fontWeight: 600,
              fontFamily: "'Space Grotesk', sans-serif",
              cursor: "pointer",
              boxShadow: "0 0 30px rgba(139,92,246,0.3)",
              letterSpacing: "0.02em",
            }}
          >
            View My Work 🚀
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => scrollToSection("contact")}
            style={{
              padding: "14px 32px",
              background: "transparent",
              border: "1px solid rgba(139,92,246,0.35)",
              borderRadius: "12px",
              color: "#a78bfa",
              fontSize: "0.95rem",
              fontWeight: 600,
              fontFamily: "'Space Grotesk', sans-serif",
              cursor: "pointer",
              letterSpacing: "0.02em",
            }}
          >
            Contact Me
          </motion.button>

          <motion.a
            href="https://github.com/rehman1783"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.98 }}
            style={{
              padding: "14px 32px",
              background: "rgba(255,255,255,0.04)",
              border: "1px solid rgba(255,255,255,0.08)",
              borderRadius: "12px",
              color: "#e2e8f0",
              fontSize: "0.95rem",
              fontWeight: 600,
              fontFamily: "'Space Grotesk', sans-serif",
              cursor: "pointer",
              textDecoration: "none",
              display: "inline-block",
              letterSpacing: "0.02em",
            }}
          >
            GitHub ⭐
          </motion.a>
        </motion.div>

        {/* Quick Contact Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 3.15, duration: 0.6 }}
          style={{
            display: "flex",
            gap: "12px",
            justifyContent: "center",
            flexWrap: "wrap",
          }}
        >
          {[
            {
              icon: "📧",
              label: "Email",
              value: "abdulrehman78ali@gmail.com",
              type: "email",
            },
            {
              icon: "📞",
              label: "Phone",
              value: "+92 305 4000178",
              type: "phone",
            },
            {
              icon: "📍",
              label: "Location",
              value: "Pakistan",
              type: "location",
            },
          ].map((item) => (
            <motion.button
              key={item.type}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => {
                if (item.type !== "location") {
                  copyToClipboard(item.value, item.type);
                }
              }}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "8px",
                padding: "10px 18px",
                background: "rgba(255,255,255,0.03)",
                border: "1px solid rgba(255,255,255,0.06)",
                borderRadius: "100px",
                color: "rgba(148,163,184,0.7)",
                fontSize: "0.8rem",
                fontFamily: "'Space Grotesk', sans-serif",
                cursor: item.type !== "location" ? "pointer" : "default",
                transition: "all 0.25s ease",
              }}
            >
              <span>{item.icon}</span>
              <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.75rem" }}>
                {copied === item.type ? "✅ Copied!" : item.value}
              </span>
            </motion.button>
          ))}
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 3.5, duration: 0.5 }}
          style={{
            marginTop: "80px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "8px",
          }}
        >
          <p
            style={{
              fontSize: "0.7rem",
              fontFamily: "'JetBrains Mono', monospace",
              color: "rgba(148,163,184,0.4)",
              letterSpacing: "0.15em",
              textTransform: "uppercase",
            }}
          >
            Scroll to explore
          </p>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            style={{
              width: "24px",
              height: "40px",
              border: "1.5px solid rgba(139,92,246,0.3)",
              borderRadius: "100px",
              display: "flex",
              alignItems: "flex-start",
              justifyContent: "center",
              padding: "6px",
            }}
          >
            <div
              style={{
                width: "4px",
                height: "8px",
                background: "rgba(139,92,246,0.6)",
                borderRadius: "100px",
              }}
            />
          </motion.div>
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
      `}</style>
    </section>
  );
}
