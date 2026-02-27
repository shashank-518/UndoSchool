import { useState } from "react";
import Carousel from "./Carousel.jsx";
import { CATEGORIES } from "../../Data/PopularCatogeries/Categories.jsx";
import { COURSES } from "../../Data/PopularCatogeries/Courses";


export default function PopularCategories({ dark }) {
  const [active, setActive] = useState("coding");
  const filtered = COURSES.filter((c) => c.category === active);
  const activeCat = CATEGORIES.find((c) => c.id === active);

  return (
    <div
      style={{
        minHeight: "100vh",
        background: dark
          ? "linear-gradient(135deg,#0f0a1e 0%,#1a0a3c 55%,#0f172a 100%)"
          : "linear-gradient(180deg,#f5f3ff 0%,#faf9ff 60%,#fff 100%)",
        transition: "background 0.4s ease",
      }}
    >
      <div style={{ textAlign: "center", padding: "40px 0 32px" }}>
        <h2
          style={{
            fontFamily: "Poppins",
            fontSize: "40px",
            fontWeight: 400,
            margin: "0 0 8px",
            color: dark ? "#f3f4f6" : "#111827",
            letterSpacing: "-0.02em",
          }}
        >
          Popular Categories
        </h2>
        <p
          style={{
            fontFamily: "Poppins",
            fontSize: 16,
            color: dark ? "#9ca3af" : "#6b7280",
            margin: 0,
          }}
        >
          Pick what you love most! These categories have everything you need to
          learn something awesome ⚡
        </p>
      </div>
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: 14,
          flexWrap: "wrap",
          marginBottom: 40,
          padding: "0 32px",
        }}
      >
        {CATEGORIES.map((cat) => {
          const isActive = active === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              className="cat-pill"
              onClick={() => setActive(cat.id)}
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 10,
                padding: "18px 22px",
                borderRadius: 22,
                background: isActive
                  ? cat.color
                  : dark
                    ? "rgba(255,255,255,0.05)"
                    : "white",
                boxShadow: isActive
                  ? `0 10px 28px ${cat.color}55`
                  : dark
                    ? "0 2px 12px rgba(0,0,0,0.25)"
                    : "0 2px 14px rgba(0,0,0,0.07)",
                minWidth: 108,
                fontFamily: "'Nunito',sans-serif",
              }}
            >
              <div
                style={{
                  width: 76,
                  height: 76,
                  borderRadius: "50%",
                  background: isActive
                    ? "rgba(255,255,255,0.2)"
                    : dark
                      ? "rgba(255,255,255,0.06)"
                      : "#f5f5f5",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  boxShadow: isActive
                    ? "inset 0 0 0 2px rgba(255,255,255,0.35)"
                    : "none",
                }}
              >
                {cat.icon}
              </div>
              <span
                style={{
                  fontSize: 13,
                  fontWeight: 800,
                  color: isActive ? "white" : dark ? "#e5e7eb" : "#374151",
                  textAlign: "center",
                  whiteSpace: "pre-line",
                  lineHeight: 1.3,
                }}
              >
                {cat.label}
              </span>
            </button>
          );
        })}
      </div>
      <div
        style={{
          maxWidth: 1060,
          margin: "0 auto 16px",
          padding: "0 64px",
          display: "flex",
          alignItems: "center",
          gap: 10,
        }}
      >
        <span
          style={{
            fontSize: 13,
            fontWeight: 700,
            padding: "4px 14px",
            borderRadius: 20,
            background: (activeCat?.color ?? "#7c3aed") + "22",
            color: activeCat?.color ?? "#7c3aed",
          }}
        >
          {activeCat?.label.replace("\n", " ")}
        </span>
        <span style={{ fontSize: 13, color: dark ? "#9ca3af" : "#6b7280" }}>
          {filtered.length} course{filtered.length !== 1 ? "s" : ""}
        </span>
      </div>

      
      <div style={{ maxWidth: 1060, margin: "0 auto", padding: "0 64px" }}>
        <Carousel courses={filtered} dark={dark} />
      </div>
    </div>
  );
}
