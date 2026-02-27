import { useState } from "react";

export default function TeacherCard({ teacher, dark = false }) {
  const [hovered, setHovered] = useState(false);
  const [followed, setFollowed] = useState(false);
  const [subHov, setSubHov] = useState(null);

  return (
    <article
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        width: 220,
        minWidth: 220,
        borderRadius: 24,
        overflow: "visible",
        background: dark
          ? hovered
            ? "linear-gradient(145deg,#1e1b4b,#2d1a4a)"
            : "#1a1740"
          : hovered
            ? "#ffffff"
            : "#f9f8ff",
        border: `1.5px solid ${hovered ? (dark ? "rgba(167,139,250,0.5)" : "#c4b5fd") : dark ? "rgba(139,92,246,0.15)" : "#ede9fe"}`,
        boxShadow: hovered
          ? dark
            ? "0 24px 64px rgba(139,92,246,0.35)"
            : "0 24px 64px rgba(124,58,237,0.15)"
          : dark
            ? "0 4px 20px rgba(0,0,0,0.3)"
            : "0 2px 16px rgba(139,92,246,0.06)",
        transform: hovered
          ? "translateY(-12px) scale(1.04)"
          : "translateY(0) scale(1)",
        transition: "all 0.35s cubic-bezier(.34,1.56,.64,1)",
        cursor: "pointer",
        fontFamily: "'Nunito',sans-serif",
        padding: "28px 20px 22px",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        position: "relative",
        flexShrink: 0,
      }}
    >
      
      <div
        style={{
          position: "absolute",
          top: 14,
          width: 96,
          height: 96,
          borderRadius: "50%",
          background: "linear-gradient(135deg,#7c3aed,#ec4899)",
          opacity: hovered ? 0.38 : 0,
          filter: "blur(18px)",
          transition: "opacity 0.4s ease",
          pointerEvents: "none",
        }}
      />

      
      <div
        style={{
          position: "relative",
          width: 88,
          height: 88,
          marginBottom: 14,
          flexShrink: 0,
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: -3,
            borderRadius: "50%",
            background: hovered
              ? "linear-gradient(135deg,#7c3aed,#ec4899,#f59e0b,#7c3aed)"
              : dark
                ? "rgba(139,92,246,0.3)"
                : "#ede9fe",
            animation: hovered ? "tc-spin 3s linear infinite" : "none",
            transition: "background 0.3s ease",
          }}
        />
        <img
          src={teacher.image}
          alt={teacher.name}
          style={{
            position: "absolute",
            inset: 3,
            width: "calc(100% - 6px)",
            height: "calc(100% - 6px)",
            borderRadius: "50%",
            objectFit: "cover",
            border: `3px solid ${dark ? "#1a1740" : "#fff"}`,
            transform: hovered ? "scale(1.06)" : "scale(1)",
            transition: "transform 0.35s ease",
          }}
          onError={(e) => (e.target.style.display = "none")}
        />
        <div
          style={{
            position: "absolute",
            bottom: 5,
            right: 5,
            width: 13,
            height: 13,
            borderRadius: "50%",
            background: "#22c55e",
            border: `2.5px solid ${dark ? "#1a1740" : "#fff"}`,
            boxShadow: "0 0 7px rgba(34,197,94,0.65)",
          }}
        />
      </div>

      <h3
        style={{
          margin: "0 0 6px",
          fontSize: 17,
          fontWeight: 800,
          color: dark ? "#f3f4f6" : "#111827",
          letterSpacing: "-0.02em",
          textAlign: "center",
        }}
      >
        {teacher.name}
      </h3>
      <p
        style={{
          margin: "0 0 4px",
          fontSize: 12,
          color: dark ? "#9ca3af" : "#6b7280",
          textAlign: "center",
          display: "flex",
          alignItems: "center",
          gap: 6,
        }}
      >
        <span>{teacher.qualification}</span>
        <span style={{ color: dark ? "rgba(167,139,250,0.4)" : "#d1d5db" }}>
          |
        </span>
        <span>{teacher.experience}</span>
      </p>
      <p
        style={{
          margin: "0 0 14px",
          fontSize: 12,
          fontWeight: 700,
          color: dark ? "#a78bfa" : "#7c3aed",
          textAlign: "center",
        }}
      >
        {teacher.students} Students
      </p>

      <div
        style={{
          width: "100%",
          height: 1,
          background: dark ? "rgba(255,255,255,0.07)" : "#f3f4f6",
          marginBottom: 14,
        }}
      />

      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: 6,
          justifyContent: "center",
          marginBottom: 16,
        }}
      >
        {teacher.subjects.map((sub, i) => (
          <span
            key={i}
            onMouseEnter={() => setSubHov(i)}
            onMouseLeave={() => setSubHov(null)}
            style={{
              padding: "5px 12px",
              borderRadius: 20,
              fontSize: 11,
              fontWeight: 700,
              border: `1.5px solid ${subHov === i ? "#7c3aed" : dark ? "rgba(139,92,246,0.3)" : "#ede9fe"}`,
              background:
                subHov === i
                  ? "linear-gradient(135deg,#7c3aed,#ec4899)"
                  : dark
                    ? "rgba(139,92,246,0.08)"
                    : "#fff",
              color: subHov === i ? "white" : dark ? "#c4b5fd" : "#7c3aed",
              transform: subHov === i ? "scale(1.07)" : "scale(1)",
              transition: "all 0.18s cubic-bezier(.34,1.56,.64,1)",
              cursor: "default",
              boxShadow:
                subHov === i ? "0 3px 10px rgba(124,58,237,0.35)" : "none",
            }}
          >
            {sub}
          </span>
        ))}
      </div>

      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          setFollowed((f) => !f);
        }}
        style={{
          width: "100%",
          padding: "9px 0",
          borderRadius: 30,
          border: "none",
          background: followed
            ? "linear-gradient(135deg,#7c3aed,#ec4899)"
            : dark
              ? "rgba(139,92,246,0.12)"
              : "#ede9fe",
          color: followed ? "white" : dark ? "#a78bfa" : "#7c3aed",
          fontSize: 13,
          fontWeight: 800,
          cursor: "pointer",
          fontFamily: "'Nunito',sans-serif",
          boxShadow: followed ? "0 4px 16px rgba(124,58,237,0.4)" : "none",
          transform: hovered ? "scale(1.02)" : "scale(1)",
          transition: "all 0.2s cubic-bezier(.34,1.56,.64,1)",
        }}
      >
        {followed ? "✓ Following" : "Follow Teacher"}
      </button>

      <div
        style={{ display: "flex", alignItems: "center", gap: 4, marginTop: 12 }}
      >
        {[1, 2, 3, 4, 5].map((s) => (
          <svg
            key={s}
            width="13"
            height="13"
            viewBox="0 0 24 24"
            fill={
              s <= Math.round(teacher.rating)
                ? "#f59e0b"
                : dark
                  ? "rgba(255,255,255,0.1)"
                  : "#e5e7eb"
            }
          >
            <path d="M12 2l2.4 7.4H22l-6.2 4.5 2.4 7.4L12 17l-6.2 4.3 2.4-7.4L2 9.4h7.6z" />
          </svg>
        ))}
        <span
          style={{
            fontSize: 11,
            fontWeight: 700,
            color: dark ? "#9ca3af" : "#6b7280",
            marginLeft: 2,
          }}
        >
          {teacher.rating}
        </span>
      </div>
    </article>
  );
}
