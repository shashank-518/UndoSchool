import { useState } from "react";
import {TAG_PALETTE} from "../../Data/NewFeatureData/TagPalette.js"

export default function CourseCard({ course, dark = false }) {
  const [hovered, setHovered] = useState(false);
  const [imgHov, setImgHov] = useState(false);
  const [cartHov, setCartHov] = useState(false);

  const shadow = hovered
    ? dark
      ? "0 22px 56px rgba(139,92,246,0.45)"
      : "0 22px 56px rgba(124,58,237,0.18)"
    : dark
      ? "0 4px 24px rgba(109,40,217,0.16)"
      : "0 2px 16px rgba(0,0,0,0.06)";

  return (
    <article
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        width: 240,
        minWidth: 240,
        borderRadius: 20,
        overflow: "hidden",
        background: dark ? "#1e1b4b" : "#fff",
        border: dark ? "1px solid rgba(139,92,246,0.2)" : "1px solid #ede9fe",
        boxShadow: shadow,
        flexShrink: 0,
        fontFamily: "'Nunito', sans-serif",
        transform: hovered
          ? "translateY(-10px) scale(1.025)"
          : "translateY(0) scale(1)",
        transition:
          "transform 0.3s cubic-bezier(.34,1.56,.64,1), box-shadow 0.3s ease",
        cursor: "pointer",
      }}
    >
      <div
        style={{
          position: "relative",
          height: 148,
          overflow: "hidden",
          background: dark ? "#2e1f6e" : "#ede9fe",
        }}
      >
        <img
          src={course.image}
          alt={course.title}
          onMouseEnter={() => setImgHov(true)}
          onMouseLeave={() => setImgHov(false)}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            display: "block",
            transform: imgHov || hovered ? "scale(1.08)" : "scale(1)",
            transition: "transform 0.5s ease",
          }}
          onError={(e) => {
            e.target.style.display = "none";
          }}
        />
        {/* Gradient overlay */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(to top,rgba(0,0,0,0.22) 0%,transparent 55%)",
            pointerEvents: "none",
          }}
        />

        {course.badge && (
          <span
            style={{
              position: "absolute",
              top: 10,
              left: 10,
              zIndex: 2,
              background: "linear-gradient(90deg,#f59e0b,#f97316)",
              color: "#fff",
              fontSize: 10,
              fontWeight: 800,
              padding: "4px 10px",
              borderRadius: 20,
              boxShadow: "0 2px 10px rgba(245,158,11,0.45)",
              letterSpacing: "0.03em",
            }}
          >
            {course.badge}
          </span>
        )}

        <span
          style={{
            position: "absolute",
            top: 10,
            right: 10,
            zIndex: 2,
            background: "rgba(255,255,255,0.93)",
            backdropFilter: "blur(6px)",
            borderRadius: 20,
            padding: "3px 9px",
            fontSize: 10,
            fontWeight: 700,
            color: "#374151",
            display: "flex",
            alignItems: "center",
            gap: 3,
            boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
          }}
        >
          <span style={{ color: "#f59e0b" }}>★</span>
          {course.rating} | {course.learners} learners
        </span>
      </div>

      <div style={{ padding: "12px 14px 14px" }}>
        <div
          style={{ display: "flex", gap: 5, flexWrap: "wrap", marginBottom: 8 }}
        >
          {course.tags.map((tag, i) => {
            const p = TAG_PALETTE[i % TAG_PALETTE.length];
            return (
              <span
                key={i}
                style={{
                  background: dark ? p.bg.dark : p.bg.light,
                  color: p.color,
                  fontSize: 10,
                  fontWeight: 700,
                  padding: "3px 9px",
                  borderRadius: 20,
                }}
              >
                {tag}
              </span>
            );
          })}
        </div>

        <p
          style={{
            fontSize: 13,
            fontWeight: 800,
            color: dark ? "#f3f4f6" : "#111827",
            lineHeight: 1.45,
            margin: "0 0 5px",
          }}
        >
          {course.title}
        </p>

        <p
          style={{
            fontSize: 11,
            lineHeight: 1.5,
            margin: "0 0 12px",
            color: dark ? "#9ca3af" : "#6b7280",
          }}
        >
          {course.desc}
        </p>

        <hr
          style={{
            border: "none",
            borderTop: `1px solid ${dark ? "rgba(255,255,255,0.07)" : "#f3f4f6"}`,
            margin: "0 0 10px",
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
              display: "flex",
              alignItems: "center",
              gap: 4,
              fontSize: 11,
              color: dark ? "#9ca3af" : "#6b7280",
            }}
          >
            <svg
              width="12"
              height="12"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" />
              <circle cx="9" cy="7" r="4" />
              <path d="M23 21v-2a4 4 0 00-3-3.87" />
              <path d="M16 3.13a4 4 0 010 7.75" />
            </svg>
            {course.age}
          </span>

         
          <span
            style={{
              display: "flex",
              alignItems: "center",
              gap: 3,
              fontSize: 11,
              color: dark ? "#9ca3af" : "#6b7280",
            }}
          >
            <svg width="11" height="11" viewBox="0 0 24 24" fill="#f87171">
              <path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z" />
            </svg>
            {course.likes}
          </span>

          <span
            style={{
              fontWeight: 900,
              fontSize: 14,
              color: dark ? "#a78bfa" : "#7c3aed",
            }}
          >
            ₹{course.price}
          </span>

          <button
            type="button"
            onMouseEnter={() => setCartHov(true)}
            onMouseLeave={() => setCartHov(false)}
            style={{
              width: 28,
              height: 28,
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
                ? "0 4px 18px rgba(124,58,237,0.6)"
                : "0 2px 8px rgba(124,58,237,0.3)",
              transform: cartHov
                ? "scale(1.18) rotate(8deg)"
                : "scale(1) rotate(0deg)",
              transition: "all 0.2s cubic-bezier(.34,1.56,.64,1)",
            }}
          >
            <svg
              width="13"
              height="13"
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
