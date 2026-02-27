/* eslint-disable react-hooks/set-state-in-effect */
import { useState, useEffect, useRef } from "react";
import CourseCard from "./CourseCard";
import ArrowButton from "./ArrowButton";

const CARD_W = 240;
const GAP    = 18;

function getVisible(containerW) {
  if (containerW >= 1060) return 4;
  if (containerW >= 780)  return 3;
  if (containerW >= 520)  return 2;
  return 1;
}

export default function CourseCarousel({
  courses  = [],
  dark     = false,
  title    = "New Launches ⭐",
  subtitle = "Our most loved courses that kids absolutely adore!",
}) {
  const [current,      setCurrent]      = useState(0);
  const [visible,      setVisible]      = useState(4);
  const containerRef                   = useRef(null);

  useEffect(() => {
    if (!containerRef.current) return;
    const ro = new ResizeObserver(([entry]) => {
      const w = entry.contentRect.width;
      const inner = w - 104;
      setVisible(getVisible(inner));
      setCurrent(0);
    });
    ro.observe(containerRef.current);
    return () => ro.disconnect();
  }, []);

  const maxIndex = Math.max(0, courses.length - visible);

  useEffect(() => {
    setCurrent((c) => Math.min(c, maxIndex));
  }, [maxIndex]);

  const prev = () => setCurrent((c) => Math.max(0, c - 1));
  const next = () => setCurrent((c) => Math.min(maxIndex, c + 1));

  const trackW = visible * CARD_W + (visible - 1) * GAP;

  return (
    <section style={{ fontFamily:"Poppins", padding:"clamp(28px,4vw,48px) 0 clamp(32px,5vw,56px)" }}>
      <style>{`
        .cc-track { transition: transform 0.45s cubic-bezier(.4,0,.2,1); }
        .cc-dot   { transition: width 0.25s ease, background 0.25s ease, transform 0.2s ease; border:none; padding:0; cursor:pointer; }
        .cc-dot:hover { transform: scale(1.35); }
      `}</style>

      {/* Heading */}
      <div style={{ textAlign:"center", marginBottom:"clamp(16px,2.5vw,32px)", padding:"0 clamp(16px,4vw,48px)" }}>
        {title && (
          <h2 style={{ color:dark?"#f3f4f6":"#111827", fontFamily:"Poppins", fontWeight:400, fontSize:"clamp(22px,3.5vw,40px)", lineHeight:"100%", margin:0 }}>
            {title}
          </h2>
        )}
        {subtitle && (
          <p style={{ color:dark?"#9ca3af":"#6b7280", fontFamily:"Poppins", fontWeight:400, fontSize:"clamp(13px,1.4vw,16px)", marginTop:"12px", lineHeight:"100%" }}>
            {subtitle}
          </p>
        )}
      </div>

      
      <div
        ref={containerRef}
        style={{ maxWidth:1060, margin:"0 auto", padding:"0 clamp(12px,3vw,48px)", position:"relative", boxSizing:"border-box" }}
      >
        {/* Prev arrow */}
        <div style={{ position:"absolute", left:"clamp(0px,0.8vw,8px)", top:"50%", transform:"translateY(-60%)", zIndex:10 }}>
          <ArrowButton direction="prev" onClick={prev} disabled={current===0} dark={dark} />
        </div>

        
        <div style={{
          overflow: "hidden",
          borderRadius: 8,
          padding: "14px 4px 18px",
          margin: "0 auto",
          width: trackW || "100%",
          maxWidth: "100%",
          boxSizing: "content-box",
        }}>
          <div
            className="cc-track"
            style={{ display:"flex", gap:GAP, transform:`translateX(-${current*(CARD_W+GAP)}px)` }}
          >
            {courses.map((course, i) => (
              <CourseCard key={course.id ?? i} course={course} dark={dark} />
            ))}
          </div>
        </div>

        
        <div style={{ position:"absolute", right:"clamp(0px,0.8vw,8px)", top:"50%", transform:"translateY(-60%)", zIndex:10 }}>
          <ArrowButton direction="next" onClick={next} disabled={current>=maxIndex} dark={dark} />
        </div>
      </div>

      
      {maxIndex > 0 && (
        <div style={{ display:"flex", justifyContent:"center", gap:7, marginTop:24 }}>
          {Array.from({ length: maxIndex+1 }).map((_,i) => (
            <button key={i} className="cc-dot" onClick={()=>setCurrent(i)}
              style={{ height:8, borderRadius:8, width:current===i?28:8,
                background:current===i?"linear-gradient(90deg,#7c3aed,#ec4899)":dark?"rgba(255,255,255,0.2)":"#d1d5db" }}
            />
          ))}
        </div>
      )}
    </section>
  );
}