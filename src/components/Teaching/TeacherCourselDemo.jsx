import { useRef, useEffect } from "react";
import TeacherCard from "./TeacherCard";
import { TEACHERS } from "../../Data/Teachers";

const CARD_W  = 220;
const GAP     = 24;
const SPEED   = 0.55;
const SINGLE_W = TEACHERS.length * (CARD_W + GAP);

export default function TeacherCarouselDemo({ dark }) {
  const trackRef = useRef(null);
  const offset   = useRef(0);
  const paused   = useRef(false);
  const raf      = useRef(null);

  useEffect(() => {
    function tick() {
      if (!paused.current) {
        offset.current += SPEED;
        if (offset.current >= SINGLE_W) offset.current -= SINGLE_W;
        if (trackRef.current)
          trackRef.current.style.transform = `translateX(-${offset.current}px)`;
      }
      raf.current = requestAnimationFrame(tick);
    }
    raf.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf.current);
  }, []);

 
  const fadeW = "clamp(40px, 9vw, 140px)";

  return (
    <div style={{ paddingBottom:"clamp(32px,5vw,64px)", fontFamily:"'Nunito',sans-serif", width:"100%" }}>
      <div
        style={{
          position: "relative",
          overflow: "hidden",
          display: "flex",
          justifyContent: "center",
          width: "100%",
        }}
      >
        
        <div
          style={{
            position: "absolute", left:0, top:0, bottom:0,
            width: fadeW,
            zIndex: 10, pointerEvents: "none",
            background: dark
              ? "linear-gradient(to right,#0f0a1e,transparent)"
              : "linear-gradient(to right,#f5f3ff,transparent)",
          }}
        />

        
        <div
          style={{
            position: "absolute", right:0, top:0, bottom:0,
            width: fadeW,
            zIndex: 10, pointerEvents: "none",
            background: dark
              ? "linear-gradient(to left,#0f0a1e,transparent)"
              : "linear-gradient(to left,#f5f3ff,transparent)",
          }}
        />

        
        <div
          style={{ padding:"20px 0 28px", width:"100%", overflow:"hidden" }}
          onMouseEnter={() => (paused.current = true)}
          onMouseLeave={() => (paused.current = false)}
        >
          <div
            ref={trackRef}
            style={{
              display: "flex",
              gap: GAP,
              willChange: "transform",
              width: "max-content",
            }}
          >
            {[...Array(3)].flatMap((_, gi) =>
              TEACHERS.map((t, i) => (
                <TeacherCard key={`${gi}-${t.id ?? i}`} teacher={t} dark={dark} />
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}