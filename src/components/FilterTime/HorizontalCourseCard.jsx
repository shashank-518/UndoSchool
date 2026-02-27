import { useState } from "react";
import { TAG_COLORS } from "../../Data/FilterTimeData/Tag_Colors";



export default function HorizontalCourseCard({ course, dark }) {
  const [hov, setHov] = useState(false);
  const [cartHov, setCartHov] = useState(false);

  return (
    <article
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        display: "flex",
        minWidth: 340,
        maxWidth: 340,
        borderRadius: 18,
        overflow: "hidden",
        flexShrink: 0,
        background: dark
          ? hov
            ? "#1e1b4b"
            : "#181540"
          : hov
            ? "#fff"
            : "#fafbff",
        border: `1.5px solid ${hov ? (dark ? "rgba(167,139,250,0.5)" : "#c4b5fd") : dark ? "rgba(139,92,246,0.12)" : "#ede9fe"}`,
        boxShadow: hov
          ? dark
            ? "0 18px 48px rgba(139,92,246,0.38)"
            : "0 18px 48px rgba(124,58,237,0.14)"
          : dark
            ? "0 2px 12px rgba(0,0,0,0.22)"
            : "0 2px 14px rgba(0,0,0,0.06)",
        transform: hov
          ? "translateY(-6px) scale(1.02)"
          : "translateY(0) scale(1)",
        transition: "all 0.3s cubic-bezier(.34,1.56,.64,1)",
        cursor: "pointer",
        fontFamily: "'Nunito',sans-serif",
      }}
    >
      
      <div
        style={{
          position: "relative",
          width: 128,
          minWidth: 128,
          overflow: "hidden",
          background: dark ? "#2e1f6e" : "#ede9fe",
        }}
      >
        <img
          src={course.image}
          alt={course.title}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            display: "block",
            transform: hov ? "scale(1.08)" : "scale(1)",
            transition: "transform 0.5s ease",
          }}
          onError={(e) => (e.target.style.display = "none")}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(to right,transparent 60%,rgba(0,0,0,0.15))",
            pointerEvents: "none",
          }}
        />
        {course.badge && (
          <span
            style={{
              position: "absolute",
              top: 8,
              left: 0,
              zIndex: 2,
              background: "linear-gradient(90deg,#f59e0b,#f97316)",
              color: "#fff",
              fontSize: 9,
              fontWeight: 800,
              padding: "4px 8px 4px 10px",
              borderRadius: "0 12px 12px 0",
              boxShadow: "0 2px 8px rgba(245,158,11,0.4)",
            }}
          >
            {course.badge}
          </span>
        )}
      </div>

      <div
        style={{
          flex: 1,
          padding: "12px 14px 12px",
          display: "flex",
          flexDirection: "column",
          gap: 6,
          minWidth: 0,
        }}
      >
       
        <div style={{ display: "flex", gap: 4, flexWrap: "wrap" }}>
          {course.tags.map((t, i) => {
            const p = TAG_COLORS[i % TAG_COLORS.length];
            return (
              <span
                key={i}
                style={{
                  background: p.bg,
                  color: p.color,
                  fontSize: 9,
                  fontWeight: 700,
                  padding: "2px 7px",
                  borderRadius: 20,
                }}
              >
                {t}
              </span>
            );
          })}
        </div>

        
        <p
          style={{
            fontSize: 12,
            fontWeight: 800,
            lineHeight: 1.45,
            margin: 0,
            color: dark ? "#f3f4f6" : "#111827",
            display: "-webkit-box",
            WebkitLineClamp: 3,
            WebkitBoxOrient: "vertical",
            overflow: "hidden",
          }}
        >
          {course.title}
        </p>

       
        <div style={{ display: "flex", alignItems: "center", gap: 5 }}>
          <div
            style={{
              width: 18,
              height: 18,
              borderRadius: "50%",
              background: "linear-gradient(135deg,#7c3aed,#ec4899)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 8,
              color: "white",
              fontWeight: 800,
              flexShrink: 0,
            }}
          >
            {course.teacher.charAt(0)}
          </div>
          <span
            style={{
              fontSize: 10,
              color: dark ? "#9ca3af" : "#6b7280",
              fontWeight: 600,
            }}
          >
            By {course.teacher}
          </span>
          <span style={{ fontSize: 10, color: "#f59e0b", marginLeft: 2 }}>
            ★
          </span>
          <span
            style={{
              fontSize: 10,
              fontWeight: 700,
              color: dark ? "#d1d5db" : "#374151",
            }}
          >
            {course.rating}
          </span>
          <span style={{ fontSize: 10, color: dark ? "#6b7280" : "#9ca3af" }}>
            | {course.learners} learners
          </span>
        </div>

        <hr
          style={{
            border: "none",
            borderTop: `1px solid ${dark ? "rgba(255,255,255,0.07)" : "#f3f4f6"}`,
            margin: "2px 0",
          }}
        />

        
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <span
            style={{
              fontSize: 10,
              color: dark ? "#9ca3af" : "#6b7280",
              display: "flex",
              alignItems: "center",
              gap: 3,
            }}
          >
            <svg
              width="10"
              height="10"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" />
              <circle cx="9" cy="7" r="4" />
            </svg>
            {course.age}
          </span>
          <span
            style={{
              fontSize: 10,
              color: dark ? "#9ca3af" : "#6b7280",
              display: "flex",
              alignItems: "center",
              gap: 2,
            }}
          >
            <svg width="10" height="10" viewBox="0 0 24 24" fill="#f87171">
              <path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z" />
            </svg>
            {course.likes}
          </span>
          <span
            style={{
              fontWeight: 900,
              fontSize: 13,
              color: dark ? "#a78bfa" : "#7c3aed",
            }}
          >
            ₹ {course.price}
          </span>
          <button
            type="button"
            onMouseEnter={() => setCartHov(true)}
            onMouseLeave={() => setCartHov(false)}
            style={{
              width: 26,
              height: 26,
              borderRadius: "50%",
              border: "none",
              background: cartHov
                ? "linear-gradient(135deg,#ec4899,#7c3aed)"
                : "linear-gradient(135deg,#7c3aed,#ec4899)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              cursor: "pointer",
              boxShadow: cartHov
                ? "0 4px 14px rgba(124,58,237,0.55)"
                : "0 2px 6px rgba(124,58,237,0.25)",
              transform: cartHov ? "scale(1.2) rotate(8deg)" : "scale(1)",
              transition: "all 0.2s cubic-bezier(.34,1.56,.64,1)",
            }}
          >
            <svg
              width="11"
              height="11"
              viewBox="0 0 24 24"
              fill="none"
              stroke="white"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
              <line x1="3" y1="6" x2="21" y2="6" />
              <path d="M16 10a4 4 0 01-8 0" />
            </svg>
          </button>
        </div>
      </div>
    </article>
  );
}