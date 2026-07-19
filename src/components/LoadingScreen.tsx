import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function LoadingScreen() {
  const [visible, setVisible] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((p) => {
        if (p >= 100) {
          clearInterval(interval);
          return 100;
        }
        return p + Math.random() * 15 + 5;
      });
    }, 100);

    const timer = setTimeout(() => setVisible(false), 2200);
    return () => {
      clearInterval(interval);
      clearTimeout(timer);
    };
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="loading-screen"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.05 }}
          transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
        >
          {/* Background orbs */}
          <div
            style={{
              position: "absolute",
              width: "400px",
              height: "400px",
              borderRadius: "50%",
              background: "radial-gradient(circle, rgba(139,92,246,0.15) 0%, transparent 70%)",
              top: "20%",
              left: "30%",
              filter: "blur(60px)",
              pointerEvents: "none",
            }}
          />

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            style={{ textAlign: "center" }}
          >
            {/* Animated logo */}
            <motion.div
              className="loading-logo"
              animate={{ opacity: [0.7, 1, 0.7] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            >
              &lt;AR /&gt;
            </motion.div>

            {/* Name */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: "0.75rem",
                color: "rgba(148,163,184,0.6)",
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                marginBottom: "40px",
              }}
            >
              Abdul Rehman
            </motion.p>

            {/* Progress bar */}
            <div className="loading-bar-track">
              <motion.div
                style={{
                  height: "100%",
                  background: "linear-gradient(90deg, #8b5cf6, #38bdf8, #ec4899)",
                  borderRadius: "100px",
                  originX: 0,
                }}
                initial={{ scaleX: 0 }}
                animate={{ scaleX: Math.min(progress, 100) / 100 }}
                transition={{ duration: 0.3, ease: "easeOut" }}
              />
            </div>

            {/* Percentage */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: "0.7rem",
                color: "rgba(139,92,246,0.6)",
                marginTop: "16px",
                letterSpacing: "0.1em",
              }}
            >
              {Math.min(Math.round(progress), 100)}%
            </motion.p>
          </motion.div>

          {/* Spinning ring */}
          <motion.div
            style={{
              position: "absolute",
              width: "200px",
              height: "200px",
              border: "1px solid rgba(139,92,246,0.1)",
              borderRadius: "50%",
              borderTopColor: "rgba(139,92,246,0.5)",
            }}
            animate={{ rotate: 360 }}
            transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
          />
          <motion.div
            style={{
              position: "absolute",
              width: "280px",
              height: "280px",
              border: "1px solid rgba(56,189,248,0.06)",
              borderRadius: "50%",
              borderBottomColor: "rgba(56,189,248,0.3)",
            }}
            animate={{ rotate: -360 }}
            transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
