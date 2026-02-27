import { useState, useEffect, useRef } from "react";
import ArrowButton from "./Arrowbutton.jsx";
import HorizontalCourseCard from "./HorizontalCourseCard.jsx";

const CARD_W   = 340;
const CARD_GAP = 18;
const ARROW_W  = 38; 
const ARROW_GAP = 14;

function getVisible(availW) {
  if (availW >= 1020) return 3;
  if (availW >= 660)  return 2;
  return 1;
}

export default function HorizontalCarousel({ courses, dark }) {
  const [idx,     setIdx]     = useState(0);
  const [visible, setVisible] = useState(3);
  const rowRef                = useRef(null);

  
  useEffect(() => {
    if (!rowRef.current) return;
    const ro = new ResizeObserver(([entry]) => {
      const rowW  = entry.contentRect.width;
      const avail = rowW - (ARROW_W + ARROW_GAP) * 2;
      setVisible(getVisible(avail));
      setIdx(0);
    });
    ro.observe(rowRef.current);
    return () => ro.disconnect();
  }, []);

  const max = Math.max(0, courses.length - visible);

  
  useEffect(() => {
    
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setIdx((i) => Math.min(i, max));
  }, [max]);

  
  const [prevCourses, setPrevCourses] = useState(courses);
  if (courses !== prevCourses) {
    setIdx(0);
    setPrevCourses(courses);
  }

  
  const trackW = visible * CARD_W + (visible - 1) * CARD_GAP;

  return (
    <div>
      
      <div
        ref={rowRef}
        style={{ display:"flex", alignItems:"center", gap: ARROW_GAP }}
      >
        <ArrowButton
          direction="prev"
          onClick={() => setIdx((i) => Math.max(0, i - 1))}
          disabled={idx === 0}
          dark={dark}
        />

        
        <div style={{
          flex: 1,
          overflow: "hidden",
          padding: "14px 2px 18px",
          maxWidth: trackW,
          margin: "0 auto",
          boxSizing: "content-box",
        }}>
          <div
            style={{
              display: "flex",
              gap: CARD_GAP,
              transform: `translateX(-${idx * (CARD_W + CARD_GAP)}px)`,
              transition: "transform 0.42s cubic-bezier(.4,0,.2,1)",
            }}
          >
            {courses.map((c) => (
              <HorizontalCourseCard key={c.id} course={c} dark={dark} />
            ))}
          </div>
        </div>

        <ArrowButton
          direction="next"
          onClick={() => setIdx((i) => Math.min(max, i + 1))}
          disabled={idx >= max}
          dark={dark}
        />
      </div>

      
      {max > 0 && (
        <div style={{ display:"flex", justifyContent:"center", gap:7, marginTop:6 }}>
          {Array.from({ length: max + 1 }).map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setIdx(i)}
              style={{
                height: 7, borderRadius: 7, border: "none", padding: 0,
                cursor: "pointer",
                width: idx === i ? 26 : 7,
                background: idx === i
                  ? "linear-gradient(90deg,#7c3aed,#ec4899)"
                  : dark ? "rgba(255,255,255,0.18)" : "#d1d5db",
                transition: "all 0.25s ease",
              }}
            />
          ))}
        </div>
      )}
    </div>
  );
}