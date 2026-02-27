import { useEffect, useState } from "react";

export default function StudentsLogo({ size = 44 }) {
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setAnimate(true), 150);
    return () => clearTimeout(t);
  }, []);

  const o1 = size * 0.25 + 8;
  const o2 = size * 0.3 + 8;
  const o3 = size * 0.22 + 6;
  const wrap = size + o2 * 2;

  return (
    <>
      <style>{`
        @keyframes sl-popIn {
          0%   { transform: scale(0);    opacity: 0; }
          70%  { transform: scale(1.12);             }
          100% { transform: scale(1);    opacity: 1; }
        }
        @keyframes sl-glow {
          0%,100% { box-shadow: 0 0 ${size * 0.35}px rgba(168,85,247,.55),0 0 ${size * 0.7}px rgba(236,72,153,.2); }
          50%      { box-shadow: 0 0 ${size * 0.6}px  rgba(168,85,247,.9), 0 0 ${size * 1.1}px rgba(236,72,153,.4); }
        }
        @keyframes sl-bob {
          0%,100% { transform: translateY(0); }
          50%      { transform: translateY(-${Math.max(2, size * 0.06)}px); }
        }
        @keyframes sl-orbit1 {
          from { transform: rotate(0deg)   translateX(${o1}px) rotate(0deg);    }
          to   { transform: rotate(360deg) translateX(${o1}px) rotate(-360deg); }
        }
        @keyframes sl-orbit2 {
          from { transform: rotate(180deg) translateX(${o2}px) rotate(-180deg); }
          to   { transform: rotate(540deg) translateX(${o2}px) rotate(-540deg); }
        }
        @keyframes sl-orbit3 {
          from { transform: rotate(90deg)  translateX(${o3}px) rotate(-90deg);  }
          to   { transform: rotate(450deg) translateX(${o3}px) rotate(-450deg); }
        }
      `}</style>

      <div
        className="relative shrink-0 flex items-center justify-center"
        style={{ width: wrap, height: wrap }}
      >
        {/* Gold star */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div
            style={{
              animation: animate ? "sl-orbit1 9s linear infinite" : "none",
              opacity: animate ? 1 : 0,
              transition: "opacity .5s 1s",
            }}
          >
            <svg
              width={Math.max(5, size * 0.2)}
              height={Math.max(5, size * 0.2)}
              viewBox="0 0 24 24"
              fill="#f59e0b"
            >
              <path d="M12 2l2.4 7.4H22l-6.2 4.5 2.4 7.4L12 17l-6.2 4.3 2.4-7.4L2 9.4h7.6z" />
            </svg>
          </div>
        </div>

        {/* Pink star */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div
            style={{
              animation: animate ? "sl-orbit2 12s linear infinite" : "none",
              opacity: animate ? 1 : 0,
              transition: "opacity .5s 1.2s",
            }}
          >
            <svg
              width={Math.max(4, size * 0.14)}
              height={Math.max(4, size * 0.14)}
              viewBox="0 0 24 24"
              fill="#f472b6"
            >
              <path d="M12 2l2.4 7.4H22l-6.2 4.5 2.4 7.4L12 17l-6.2 4.3 2.4-7.4L2 9.4h7.6z" />
            </svg>
          </div>
        </div>

        {/* White dot */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div
            style={{
              animation: animate ? "sl-orbit3 10s linear infinite" : "none",
              opacity: animate ? 1 : 0,
              transition: "opacity .5s 1.4s",
            }}
          >
            <div
              style={{
                width: Math.max(3, size * 0.09),
                height: Math.max(3, size * 0.09),
                borderRadius: "50%",
                background: "rgba(255,255,255,.6)",
              }}
            />
          </div>
        </div>

        {/* Main circle */}
        <div
          className="rounded-full flex items-center justify-center"
          style={{
            width: size,
            height: size,
            background:
              "linear-gradient(145deg,#b06aff 0%,#a855f7 35%,#ec4899 100%)",
            opacity: animate ? 1 : 0,
            animation: animate
              ? "sl-popIn .6s cubic-bezier(.34,1.56,.64,1) forwards, sl-glow 3s ease-in-out 1s infinite"
              : "none",
          }}
        >
          <div
            style={{
              animation: animate ? "sl-bob 3.2s ease-in-out infinite" : "none",
              animationDelay: "1.2s",
            }}
          >
            <svg
              width={size * 0.62}
              height={size * 0.5}
              viewBox="0 0 96 76"
              fill="none"
            >
              <ellipse
                cx="48"
                cy="24"
                rx="36"
                ry="12"
                fill="white"
                opacity=".95"
              />
              <path
                d="M48 24 L12 24 L48 8 L84 24 Z"
                fill="white"
                opacity=".95"
              />
              <line
                x1="81"
                y1="24"
                x2="81"
                y2="42"
                stroke="white"
                strokeWidth="3"
                strokeLinecap="round"
              />
              <circle cx="81" cy="47" r="5.5" fill="#fbbf24" />
              <circle cx="26" cy="60" r="10" fill="white" opacity=".82" />
              <circle cx="48" cy="58" r="11" fill="white" opacity=".96" />
              <circle cx="70" cy="60" r="10" fill="white" opacity=".82" />
            </svg>
          </div>
        </div>
      </div>
    </>
  );
}
