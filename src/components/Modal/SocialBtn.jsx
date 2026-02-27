import { useState } from "react";

export default function SocialBtn({ children, onClick, dark }) {
  const [hov, setHov] = useState(false);
  return (
    <button
      type="button"
      onClick={onClick}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        flex: 1,
        padding: "10px 12px",
        borderRadius: 12,
        border: `1.5px solid ${dark ? "rgba(255,255,255,0.1)" : "#ede9fe"}`,
        background: hov
          ? dark
            ? "rgba(255,255,255,0.08)"
            : "#f5f3ff"
          : dark
            ? "rgba(255,255,255,0.04)"
            : "#fafbff",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: 8,
        cursor: "pointer",
        fontFamily: "Poppins",
        fontSize: 13,
        fontWeight: 600,
        color: dark ? "#d1d5db" : "#374151",
        transition: "all 0.2s ease",
        transform: hov ? "translateY(-1px)" : "none",
      }}
    >
      {children}
    </button>
  );
}