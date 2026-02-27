import { useState } from "react";


import BoyImage from "../assests/HeroBoy.png";
import GirlImage from "../assests/HeroGirl.png";
import Hand from "../assests/Hand.gif";
import Happy from "../assests/Happy.gif";


import { Search } from "lucide-react";
import HangingElement from "./HangingElement";

export default function HeroSection({ dark }) {
  const [query, setQuery] = useState("");

  return (
    <section
      className="relative w-full h-126.5 overflow-hidden"
      style={{
        background: dark
          ? "linear-gradient(180deg,#0f0a1e 0%,#1a0a3c 50%,#0f172a 100%)"
          : "linear-gradient(99.59deg,#330B5C 0.48%,#423374 97.1%)",
      }}
    >
      <div
        className="hidden xl:flex items-center justify-center absolute bottom-8.25 left-58.5 z-20"
        style={{
          width: "140px",
          height: "61px",
          borderRadius: "40px",
          padding: "8px 24px",
          background: dark
            ? "rgba(255,255,255,0.08)"
            : "rgba(255,255,255,0.15)",
          border: dark
            ? "1px solid rgba(255,255,255,0.15)"
            : "1px solid rgba(111,111,111,1)",
        }}
      >
        <HangingElement imageSrc={Hand} valueText="4.9" labelText="Rating" />
      </div>

      <div
        className="hidden xl:flex items-center justify-center absolute bottom-79.25 z-20"
        style={{
          width: "167px",
          height: "70px",
          borderRadius: "40px",
          padding: "8px 24px",
          left: "calc(100% - 230px)",
          background: dark
            ? "rgba(255,255,255,0.08)"
            : "rgba(255,255,255,0.15)",
          border: dark
            ? "1px solid rgba(255,255,255,0.15)"
            : "1px solid rgba(111,111,111,1)",
        }}
      >
        <HangingElement
          imageSrc={Happy}
          valueText="10k+"
          labelText="Happy kids"
          imageWidth="44px"
          imageHeight="44px"
          boxWidth="67px"
          boxHeight="54px"
          valueWidth="55px"
          valueHeight="36px"
          labelWidth="67px"
          labelHeight="18px"
        />
      </div>

      <div
        className="hidden xl:flex items-center justify-center absolute bottom-89.75 left-51.5"
        style={{
          width: "95px",
          height: "96px",
          borderRadius: "47px",
          padding: "8px",
          background: dark
            ? "rgba(255,255,255,0.08)"
            : "rgba(255,255,255,0.15)",
          border: dark
            ? "1px solid rgba(255,255,255,0.15)"
            : "1px solid rgba(111,111,111,1)",
        }}
      >
        <div className="flex flex-col items-center">
          <span
            className="text-[24px] lg:text-[20px]"
            style={{
              fontFamily: "Poppins",
              fontWeight: 700,
              lineHeight: "150%",
              color: "white",
            }}
          >
            500+
          </span>
          <span
            className="text-[12px] lg:text-[11px]"
            style={{
              fontFamily: "Poppins",
              fontWeight: 400,
              lineHeight: "150%",
              color: "white",
            }}
          >
            Courses
          </span>
        </div>
      </div>

      <div className="relative w-full h-full flex items-center justify-center xl:justify-between">
        <div className="hidden xl:flex absolute bottom-0 -left-14.5 w-104.75 h-104.75 items-end">
          <img
            src={BoyImage}
            alt="Boy"
            className="w-104.75 h-104.75 object-contain"
          />
        </div>

        <div className="w-full xl:max-w-215 mx-auto text-center">
          <div className="flex flex-col items-center gap-14 w-full">
            <div className="w-full px-4">
              <p
                className="text-[48px] lg:text-[40px] md:text-[32px] sm:text-[26px]"
                style={{
                  fontFamily: "'Comic Neue', cursive",
                  fontWeight: 700,
                  lineHeight: 1.15,
                  color: "white",
                  margin: 0,
                }}
              >
                Learn a New Skill
              </p>
              <span
                className="block text-[48px] lg:text-[40px] md:text-[32px] sm:text-[26px]"
                style={{
                  fontFamily: "'Comic Neue', cursive",
                  fontWeight: 700,
                  lineHeight: 1.15,
                  color: "rgba(242,250,92,1)",
                }}
              >
                Everyday, Anytime, and Anywhere.
              </span>
            </div>

            <div
              className="flex items-center w-full max-w-160.75 md:max-w-[80%] sm:max-w-[75%]"
              style={{
                background: dark ? "#1a1740" : "white",
                padding: "12px",
                gap: "10px",
                border: dark
                  ? "2px solid rgba(139,92,246,0.3)"
                  : "2px solid #F0F0F0",
                borderRadius: "48px",
                boxSizing: "border-box",
                boxShadow:
                  "0px 0px 0px 1px rgba(255,51,221,0.06), 0px 10px 36px 0px rgba(255,51,221,0.16)",
              }}
            >
              <div className="flex items-center flex-1 gap-2 px-4 min-w-0">
                <Search
                  size={18}
                  strokeWidth={2.5}
                  className="shrink-0"
                  style={{ color: dark ? "#a78bfa" : "#777584" }}
                />
                <input
                  type="text"
                  placeholder="What do you want to learn today?"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  className="flex-1 min-w-0 outline-none text-[10px] sm:text-[16px] md:text-[18px]"
                  style={{
                    fontFamily: "Poppins",
                    color: dark ? "#e5e7eb" : "#777584",
                  }}
                />
              </div>

              <button
                type="button"
                className="shrink-0 w-40.5 md:w-32.5 sm:w-26"
                style={{
                  borderRadius: "40px",
                  padding: "12px 16px",
                  border: "none",
                  cursor: "pointer",
                  background:
                    "linear-gradient(96.34deg,#57029C 14.72%,#F700AC 95.83%)",
                }}
              >
                <span
                  className="text-[16px] md:text-[14px] sm:text-[13px]"
                  style={{
                    fontFamily: "Poppins",
                    fontWeight: 500,
                    color: "white",
                  }}
                >
                  Search
                </span>
              </button>
            </div>
          </div>
        </div>

        <div className="hidden xl:block absolute bottom-0 right-0">
          <img
            src={GirlImage}
            alt="Girls Image"
            className="w-[562.64px] h-93.75 object-contain"
          />
        </div>
      </div>
    </section>
  );
}
