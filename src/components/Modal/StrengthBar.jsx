export default function StrengthBar({ password }) {
  const score = !password
    ? 0
    : [
        password.length >= 8,
        /[A-Z]/.test(password),
        /[0-9]/.test(password),
        /[^A-Za-z0-9]/.test(password),
      ].filter(Boolean).length;
  const labels = ["", "Weak", "Fair", "Good", "Strong"];
  const colors = ["#f87171", "#f87171", "#fbbf24", "#34d399", "#22c55e"];
  if (!password) return null;
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
      <div style={{ display: "flex", gap: 4 }}>
        {[1, 2, 3, 4].map((i) => (
          <div
            key={i}
            style={{
              flex: 1,
              height: 3,
              borderRadius: 3,
              background: i <= score ? colors[score] : "rgba(0,0,0,0.1)",
              transition: "background 0.3s ease",
            }}
          />
        ))}
      </div>
      <span
        style={{
          fontSize: 10,
          color: colors[score],
          fontFamily: "Poppins",
          fontWeight: 600,
        }}
      >
        {labels[score]}
      </span>
    </div>
  );
}