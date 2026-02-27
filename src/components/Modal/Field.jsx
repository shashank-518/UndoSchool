import { useState } from "react";


export default function Field({
  label,
  type = "text",
  value,
  onChange,
  error,
  placeholder,
  dark,
}) {
  const [show, setShow] = useState(false);
  const isPassword = type === "password";
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 5 }}>
      <label
        style={{
          fontSize: 12,
          fontWeight: 700,
          color: dark ? "#a78bfa" : "#7c3aed",
          fontFamily: "Poppins",
        }}
      >
        {label}
      </label>
      <div style={{ position: "relative" }}>
        <input
          type={isPassword ? (show ? "text" : "password") : type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          style={{
            width: "100%",
            padding: isPassword ? "11px 40px 11px 14px" : "11px 14px",
            borderRadius: 12,
            border: `1.5px solid ${error ? "#f87171" : dark ? "rgba(139,92,246,0.3)" : "#ede9fe"}`,
            background: dark ? "rgba(255,255,255,0.05)" : "#fafbff",
            color: dark ? "#f3f4f6" : "#111827",
            fontFamily: "Poppins",
            fontSize: 14,
            outline: "none",
            boxSizing: "border-box",
            transition: "border 0.2s ease, box-shadow 0.2s ease",
          }}
          onFocus={(e) =>
            (e.target.style.boxShadow = "0 0 0 3px rgba(124,58,237,0.15)")
          }
          onBlur={(e) => (e.target.style.boxShadow = "none")}
        />
        {isPassword && (
          <button
            type="button"
            onClick={() => setShow((s) => !s)}
            style={{
              position: "absolute",
              right: 12,
              top: "50%",
              transform: "translateY(-50%)",
              background: "none",
              border: "none",
              cursor: "pointer",
              color: dark ? "#6b7280" : "#9ca3af",
              padding: 0,
            }}
          >
            {show ? (
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M17.94 17.94A10.07 10.07 0 0112 20c-7 0-11-8-11-8a18.45 18.45 0 015.06-5.94" />
                <path d="M9.9 4.24A9.12 9.12 0 0112 4c7 0 11 8 11 8a18.5 18.5 0 01-2.16 3.19" />
                <line x1="1" y1="1" x2="23" y2="23" />
              </svg>
            ) : (
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                <circle cx="12" cy="12" r="3" />
              </svg>
            )}
          </button>
        )}
      </div>
      {error && (
        <span style={{ fontSize: 11, color: "#f87171", fontFamily: "Poppins" }}>
          {error}
        </span>
      )}
    </div>
  );
}