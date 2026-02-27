import TeacherCarouselDemo from "./TeacherCourselDemo";

const Combine = ({ dark }) => {
  return (
    <section
      style={{
        width: "100%",
        background: dark
          ? "linear-gradient(180deg, #0f0a1e 0%, #1a0a3c 60%, #0f172a 100%)"
          : undefined,
      }}
    >
      
      <div style={{ textAlign:"center", paddingTop:"clamp(20px, 3vw, 32px)", padding:`clamp(20px,3vw,32px) clamp(16px,4vw,48px) 0` }}>
        <h2
          style={{
            color: dark ? "#f3f4f6" : "#111827",
            fontFamily: "Poppins",
            fontWeight: "400",
            fontSize: "clamp(22px, 3.5vw, 40px)",
            lineHeight: "100%",
            textAlign: "center",
            margin: 0,
          }}
        >
          Learn from Top Teachers
        </h2>
        <p
          style={{
            color: dark ? "#9ca3af" : "#6b7280",
            fontFamily: "Poppins",
            fontWeight: "400",
            fontSize: "clamp(13px, 1.4vw, 16px)",
            marginTop: "12px",
            lineHeight: "100%",
            textAlign: "center",
          }}
        >
          Expert instructors who make learning fun and engaging for every child
        </p>
      </div>

      <div style={{ paddingTop: "clamp(20px, 3vw, 35px)" }}>
        <TeacherCarouselDemo dark={dark} />
      </div>
    </section>
  );
};

export default Combine;