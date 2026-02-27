export default function Divider({ dark }) {
  return (
    <div style={{ maxWidth: 1060, margin: "0 auto", padding: "0 clamp(16px, 3vw, 48px)" }}>
      <div
        style={{
          height: 1,
          background: dark ? "rgba(139,92,246,0.15)" : "#ede9fe",
        }}
      />
    </div>
  );
}