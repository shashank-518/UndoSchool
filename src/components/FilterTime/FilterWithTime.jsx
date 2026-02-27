import { useState } from "react";
import { TIME_SLOTS } from "../../Data/FilterTimeData/Time_Slots.jsx";
import { COURSES } from "../../Data/FilterTimeData/Courses";
import HorizontalCarousel from "./HorizontalCousel.jsx";

export default function FilterWithTime({ dark }) {
  const [active, setActive] = useState("morning");

  const filtered   = COURSES.filter((c) => c.slot === active);
  const activeSlot = TIME_SLOTS.find((s) => s.id === active);

  return (
    <div
      style={{
        width: "100%",
        background: dark
          ? "linear-gradient(135deg,#0f0a1e 0%,#1a0a3c 55%,#0f172a 100%)"
          : "linear-gradient(180deg,#eef2ff 0%,#f5f3ff 40%,#fafbff 100%)",
        transition: "background 0.4s ease",
      }}
    >
      <style>{`
        .ts-chip {
          transition: all 0.22s cubic-bezier(.34,1.56,.64,1);
          border: none; cursor: pointer;
        }
        .ts-chip:hover { transform: translateY(-3px) scale(1.04); }

        /* ── Time slot chips grid ──
           Desktop ≥768 : flex wrap (all in a row)
           Mobile  <768 : 2 per row grid
        */
        .ts-chips-wrap {
          display: flex;
          justify-content: center;
          gap: 14px;
          flex-wrap: wrap;
          margin-bottom: 36px;
          padding: 0 clamp(12px, 3vw, 32px);
        }
        @media (max-width: 767px) {
          .ts-chips-wrap {
            display: grid;
            grid-template-columns: repeat(2, 1fr);
            gap: 10px;
            padding: 0 clamp(12px, 4vw, 24px);
          }
          .ts-chip {
            min-width: unset !important;
            width: 100% !important;
            padding: 12px 16px !important;
          }
        }
      `}</style>

     
      <div style={{ textAlign:"center", padding:"clamp(22px,3.5vw,36px) clamp(16px,4vw,32px) clamp(20px,3vw,32px)" }}>
        <h2
          style={{
            fontFamily: "Poppins",
            fontSize: "clamp(22px, 3.5vw, 40px)",
            fontWeight: 400,
            margin: "0 0 8px",
            color: dark ? "#f3f4f6" : "#111827",
            letterSpacing: "-0.02em",
          }}
        >
          Filter with Time
        </h2>
        <p
          style={{
            fontFamily: "Poppins",
            fontSize: "clamp(13px, 1.4vw, 16px)",
            color: dark ? "#9ca3af" : "#6b7280",
            margin: 0,
          }}
        >
          Choose the perfect time that fits your child's schedule
        </p>
      </div>

      
      <div className="ts-chips-wrap">
        {TIME_SLOTS.map((slot) => {
          const isA = active === slot.id;
          return (
            <button
              key={slot.id}
              type="button"
              className="ts-chip"
              onClick={() => setActive(slot.id)}
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 8,
                padding: "16px 24px",
                borderRadius: 20,
                minWidth: 140,
                background: isA
                  ? dark ? "linear-gradient(135deg,#1e1b4b,#2d1a4a)" : "white"
                  : dark ? "rgba(255,255,255,0.04)" : "white",
                border: `1.5px solid ${
                  isA
                    ? dark ? "rgba(167,139,250,0.6)" : "#c4b5fd"
                    : dark ? "rgba(255,255,255,0.08)" : "#f0f0f0"
                }`,
                boxShadow: isA
                  ? dark ? "0 8px 28px rgba(139,92,246,0.3)" : "0 8px 28px rgba(124,58,237,0.12)"
                  : dark ? "0 1px 8px rgba(0,0,0,0.2)" : "0 1px 8px rgba(0,0,0,0.05)",
                fontFamily: "'Nunito',sans-serif",
              }}
            >
              <div style={{ opacity: isA ? 1 : dark ? 0.7 : 0.8 }}>{slot.icon}</div>
              <div style={{ textAlign:"center" }}>
                <div style={{ fontSize:13, fontWeight:800, color: isA ? dark?"#c4b5fd":"#7c3aed" : dark?"#d1d5db":"#374151" }}>
                  {slot.label}
                </div>
                <div style={{ fontSize:11, color: dark?"#6b7280":"#9ca3af", marginTop:1 }}>
                  {slot.time}
                </div>
              </div>
              {isA && (
                <div style={{ width:6, height:6, borderRadius:"50%", background:"linear-gradient(135deg,#7c3aed,#ec4899)" }} />
              )}
            </button>
          );
        })}
      </div>
      <div
        style={{
          maxWidth: 1100,
          margin: "0 auto 14px",
          padding: "0 clamp(16px, 4vw, 64px)",
          display: "flex",
          alignItems: "center",
          gap: 10,
          flexWrap: "wrap",
        }}
      >
        <span style={{ fontSize:13, fontWeight:700, padding:"4px 14px", borderRadius:20, background: dark?"rgba(167,139,250,0.15)":"#ede9fe", color: dark?"#a78bfa":"#7c3aed" }}>
          {activeSlot?.label}
        </span>
        <span style={{ fontSize:13, color: dark?"#9ca3af":"#6b7280" }}>
          {filtered.length} course{filtered.length !== 1 ? "s" : ""}
        </span>
        <span style={{ fontSize:12, color: dark?"#6b7280":"#9ca3af" }}>
          · {activeSlot?.time}
        </span>
      </div>

      <div style={{ maxWidth:1100, margin:"0 auto", padding:"0 clamp(8px,3vw,64px)", paddingBottom:"clamp(32px,5vw,64px)" }}>
        <HorizontalCarousel courses={filtered} dark={dark} />
      </div>
    </div>
  );
}