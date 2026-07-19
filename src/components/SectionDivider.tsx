export default function SectionDivider() {
  return (
    <div
      style={{
        width: "100%",
        height: "1px",
        background: "linear-gradient(to right, transparent, rgba(139,92,246,0.15) 20%, rgba(56,189,248,0.1) 50%, rgba(139,92,246,0.15) 80%, transparent)",
        position: "relative",
      }}
    >
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: "50%",
          transform: "translate(-50%, -50%)",
          width: "6px",
          height: "6px",
          borderRadius: "50%",
          background: "rgba(139,92,246,0.5)",
          boxShadow: "0 0 10px rgba(139,92,246,0.4)",
        }}
      />
    </div>
  );
}
