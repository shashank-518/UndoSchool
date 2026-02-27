import { useState } from "react";

export default function ArrowButton({ direction, onClick, disabled, dark }) {
  const [hov, setHov] = useState(false);
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        width: 38,
        height: 38,
        borderRadius: "50%",
        border: "none",
        flexShrink: 0,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: disabled
          ? dark
            ? "rgba(255,255,255,0.04)"
            : "#f3f4f6"
          : hov
            ? "linear-gradient(135deg,#7c3aed,#ec4899)"
            : dark
              ? "rgba(255,255,255,0.08)"
              : "white",
        boxShadow:
          hov && !disabled
            ? "0 5px 18px rgba(124,58,237,0.4)"
            : dark
              ? "0 2px 8px rgba(0,0,0,0.28)"
              : "0 2px 8px rgba(0,0,0,0.08)",
        cursor: disabled ? "not-allowed" : "pointer",
        opacity: disabled ? 0.3 : 1,
        transform: hov && !disabled ? "scale(1.12)" : "scale(1)",
        transition: "all 0.2s cubic-bezier(.34,1.56,.64,1)",
      }}
    >
      <svg
        width="14"
        height="14"
        viewBox="0 0 24 24"
        fill="none"
        stroke={hov && !disabled ? "white" : dark ? "#a78bfa" : "#7c3aed"}
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {direction === "prev" ? (
          <polyline points="15 18 9 12 15 6" />
        ) : (
          <polyline points="9 18 15 12 9 6" />
        )}
      </svg>
    </button>
  );
}