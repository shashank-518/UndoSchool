import CourseCarousel from "./CourseCarousel";
import { COURSES } from "../../Data/NewFeatureData/Coureses";
import { FEATURED } from "../../Data/NewFeatureData/Featured";
import Divider from "./Divider";



export default function NewLaunches({ dark }) {
  return (
    <div
      style={{
        width: "100%",
        background: dark
          ? "linear-gradient(to bottom,#0f0a1e 0%,#1a0a3c 50%,#0f172a 100%)"
          : "linear-gradient(to bottom,#f5f3ff 0%,#faf9ff 60%,#ffffff 100%)",
        transition: "background 0.4s ease",
        fontFamily: "'Nunito',sans-serif",
      }}
    >
      <CourseCarousel
        courses={COURSES}
        dark={dark}
        title="New Launches ⭐"
        subtitle="Our most loved courses that kids absolutely adore!"
      />

      <Divider dark={dark} />

      <CourseCarousel
        courses={FEATURED}
        dark={dark}
        title="Featured Courses 🏆"
        subtitle="Handpicked by our experts — premium learning experiences"
      />

      <Divider dark={dark} />
    </div>
  );
}