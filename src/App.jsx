import { useState } from "react";
import AgeSelector from "./components/AgeSelector";
import HeroSection from "./components/HeroSection";
import Navbar from "./components/Navbar";
import NewLaunches from "./components/NewFeature/NewLaunches";
import Combine from "./components/Teaching/Combine";
import FilterWithTime from "./components/FilterTime/FilterWithTime";
import PopularCategories from "./components/PopularCatogeries/PopularCatogeriespreview";


function App() {
  const [dark, setDark] = useState(false);

  return (
     <div
      style={{
        width: "100%",
        minHeight: "100vh",
        background: dark
          ? "linear-gradient(135deg,#0f0a1e 0%,#1a0a3c 55%,#0f172a 100%)"
          : "linear-gradient(180deg,#f5f3ff 0%,#faf9ff 60%,#fff 100%)",
        transition: "background 0.4s ease",
      }}
    >
      <Navbar dark={dark} setDark={setDark} />
      <HeroSection dark={dark} />

      <main
        style={{
          width: "100%",
          display: "flex",
          flexDirection: "column",
        }}
      >
        <AgeSelector dark={dark} />
        <NewLaunches dark={dark} />
        <Combine dark={dark} />
        <PopularCategories dark={dark} />
        <FilterWithTime dark={dark} />
      </main>
    </div>
  );
}

export default App;