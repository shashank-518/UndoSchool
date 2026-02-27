import { useState } from "react";

export default function ArrowButton({ direction, onClick, disabled, dark = { dark } }) {
  const [hov, setHov] = useState(false);
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      aria-label={direction === "prev" ? "Previous" : "Next"}
      style={{
        width: 44,
        height: 44,
        borderRadius: "50%",
        border: "none",
        background: disabled
          ? dark
            ? "rgba(255,255,255,0.05)"
            : "#f3f4f6"
          : hov
            ? "linear-gradient(135deg,#7c3aed,#ec4899)"
            : dark
              ? "rgba(255,255,255,0.08)"
              : "white",
        boxShadow:
          disabled || !hov
            ? dark
              ? "0 2px 12px rgba(0,0,0,0.3)"
              : "0 2px 12px rgba(0,0,0,0.08)"
            : "0 6px 20px rgba(124,58,237,0.45)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        cursor: disabled ? "not-allowed" : "pointer",
        opacity: disabled ? 0.3 : 1,
        transform: hov && !disabled ? "scale(1.12)" : "scale(1)",
        transition: "all 0.2s cubic-bezier(.34,1.56,.64,1)",
        flexShrink: 0,
      }}
    >
      <svg
        width="16"
        height="16"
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