import { useState } from "react";
import { ages } from "../Data/ages";

export default function AgeSelector({ dark }) {
  const [selected, setSelected] = useState(null);
  const [hovered, setHovered] = useState(null);

  return (
    <section
      className="w-full"
      style={{
        background: dark ? "#0f0a1e" : "transparent",
        /* original: px-29 py-10.5 = padding 116px 42px
           responsive: scales down to 16px/24px on mobile */
        padding: "clamp(24px, 2.8vw, 42px) clamp(16px, 7.5vw, 116px)",
      }}
    >
      <div className="flex flex-col items-center gap-2.5">

        {/* Heading */}
        <div
          className="flex flex-col text-center w-full"
          style={{ maxWidth: "848px", gap: "4px" }}
        >
          <h2
            style={{
              fontFamily: "Poppins",
              fontWeight: 400,
              fontSize: "clamp(22px, 3.5vw, 40px)",
              lineHeight: "100%",
              textAlign: "center",
              color: dark ? "#f3f4f6" : "#171717",
              margin: 0,
            }}
          >
            How Old Are You? 🎯
          </h2>
          <p
            style={{
              fontFamily: "Poppins",
              fontWeight: "400",
              fontSize: "clamp(11px, 1.4vw, 16px)",
              marginTop: "12px",
              lineHeight: "100%",
              textAlign: "center",
              color: dark ? "#9ca3af" : "#171717",
            }}
          >
            Pick your age and find the perfect courses just for you! ✨
          </p>
        </div>

        {/* Chips */}
        <div className="w-full">
          <style>{`
            @keyframes chipPop {
              0%   { transform: scale(1) translateY(0); }
              40%  { transform: scale(1.18) translateY(-6px); }
              70%  { transform: scale(0.96) translateY(-2px); }
              100% { transform: scale(1.08) translateY(-4px); }
            }
            @keyframes chipIdle {
              0%, 100% { transform: scale(1) translateY(0); }
            }
            .chip-hover { animation: chipPop 0.35s cubic-bezier(.34,1.56,.64,1) forwards; }
            .chip-idle  { animation: chipIdle 0.2s ease forwards; transform: scale(1) translateY(0); }

            /* ── Grid layout per breakpoint ──
               ≥1024 desktop  : auto-fit → all chips in one row
               768-1023 tablet: 4 per row
               <768 mobile    : 3 per row  ← as requested
            */
            .age-grid {
              display: grid;
              justify-content: center;
              justify-items: center;
              gap: 8px;
              width: 100%;
              grid-template-columns: repeat(auto-fit, minmax(58px, 58px));
            }

            @media (max-width: 1023px) {
              .age-grid {
                grid-template-columns: repeat(4, 58px);
              }
            }

            @media (max-width: 767px) {
              .age-grid {
                /* 3 per row, chips stretch to fill evenly */
                grid-template-columns: repeat(3, 1fr);
                gap: 8px;
              }
              /* chip fills its grid cell width on mobile */
              .age-chip {
                width: 100% !important;
              }
            }
          `}</style>

          <div className="age-grid">
            {ages.map((age, i) => {
              const isSelected = selected === i;
              const isHovered  = hovered  === i;
              const lines      = age.label.split("\n");

              return (
                <button
                  key={i}
                  type="button"
                  className={`age-chip ${isHovered ? "chip-hover" : "chip-idle"}`}
                  onClick={() => setSelected(i === selected ? null : i)}
                  onMouseEnter={() => setHovered(i)}
                  onMouseLeave={() => setHovered(null)}
                  style={{
                    width: 58,
                    height: 54,
                    borderRadius: 12,
                    border: `2px solid ${age.color}`,
                    background:
                      isHovered || isSelected
                        ? age.color
                        : dark ? "#1a1740" : "white",
                    boxShadow: isHovered
                      ? `0 6px 20px ${age.color}55, 0 2px 8px ${age.color}33`
                      : isSelected
                      ? `0 2px 10px ${age.color}44`
                      : "none",
                    cursor: "pointer",
                    outline: "none",
                    lineHeight: 1.2,
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    transition: "background 0.2s ease, box-shadow 0.2s ease",
                  }}
                >
                  <span
                    style={{
                      fontFamily: "Poppins",
                      fontWeight: 400,
                      fontSize: "12px",
                      color: isHovered || isSelected ? "#ffffff" : dark ? "#e5e7eb" : "#000000",
                      lineHeight: "100%",
                      transition: "color 0.2s ease",
                    }}
                  >
                    {lines[0]}
                  </span>
                  <span
                    style={{
                      fontFamily: "Poppins",
                      fontWeight: 400,
                      fontSize: "12px",
                      color: isHovered || isSelected ? "#ffffff" : dark ? "#e5e7eb" : "#000000",
                      lineHeight: "100%",
                      transition: "color 0.2s ease",
                    }}
                  >
                    {lines[1]}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}