export const CATEGORIES = [
  {
    id: "coding",
    label: "Coding",
    color: "#f97316",
    icon: (
      <svg width="52" height="40" viewBox="0 0 52 40" fill="none">
        <rect
          x="2"
          y="4"
          width="48"
          height="30"
          rx="4"
          fill="#e0e7ff"
          stroke="#c7d2fe"
          strokeWidth="1.5"
        />
        <rect x="2" y="4" width="48" height="6" rx="4" fill="#6366f1" />
        <circle cx="8" cy="7" r="1.5" fill="white" opacity=".7" />
        <circle cx="13" cy="7" r="1.5" fill="white" opacity=".7" />
        <circle cx="18" cy="7" r="1.5" fill="white" opacity=".7" />
        <path
          d="M12 18 L8 22 L12 26"
          stroke="#6366f1"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M22 18 L26 22 L22 26"
          stroke="#6366f1"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M14 26 L19 18"
          stroke="#f97316"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <rect x="20" y="34" width="12" height="2" rx="1" fill="#6366f1" />
      </svg>
    ),
  },
  {
    id: "speaking",
    label: "Public\nspeaking",
    color: "#8b5cf6",
    icon: (
      <svg width="36" height="52" viewBox="0 0 40 52" fill="none">
        <ellipse
          cx="20"
          cy="18"
          rx="10"
          ry="14"
          fill="#e5e7eb"
          stroke="#d1d5db"
          strokeWidth="1.5"
        />
        <rect x="17" y="4" width="6" height="4" rx="2" fill="#9ca3af" />
        <ellipse cx="20" cy="18" rx="6" ry="9" fill="#6b7280" />
        <path
          d="M8 24 Q6 38 20 40 Q34 38 32 24"
          stroke="#6b7280"
          strokeWidth="2"
          fill="none"
          strokeLinecap="round"
        />
        <line
          x1="20"
          y1="40"
          x2="20"
          y2="48"
          stroke="#6b7280"
          strokeWidth="2"
        />
        <line
          x1="12"
          y1="48"
          x2="28"
          y2="48"
          stroke="#6b7280"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    id: "chess",
    label: "Chess",
    color: "#64748b",
    icon: (
      <svg width="36" height="52" viewBox="0 0 36 52" fill="none">
        <rect x="6" y="44" width="24" height="6" rx="3" fill="#374151" />
        <rect x="10" y="40" width="16" height="5" rx="2" fill="#4b5563" />
        <path
          d="M18 8 C14 8 11 11 11 15 C11 19 13 21 13 24 L23 24 C23 21 25 19 25 15 C25 11 22 8 18 8 Z"
          fill="#6b7280"
        />
        <rect x="13" y="24" width="10" height="16" rx="2" fill="#4b5563" />
        <circle cx="18" cy="2" r="2" fill="#374151" />
      </svg>
    ),
  },
  {
    id: "homework",
    label: "Home\nwork help",
    color: "#8b5cf6",
    icon: (
      <svg width="44" height="52" viewBox="0 0 44 52" fill="none">
        <defs>
          <linearGradient
            id="bg2"
            x1="4"
            y1="4"
            x2="40"
            y2="48"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="#8b5cf6" />
            <stop offset="1" stopColor="#6d28d9" />
          </linearGradient>
        </defs>
        <rect x="4" y="4" width="36" height="44" rx="4" fill="url(#bg2)" />
        <rect x="4" y="4" width="6" height="44" rx="2" fill="#6d28d9" />
        <line
          x1="16"
          y1="16"
          x2="34"
          y2="16"
          stroke="white"
          strokeWidth="2"
          strokeLinecap="round"
          opacity=".8"
        />
        <line
          x1="16"
          y1="22"
          x2="34"
          y2="22"
          stroke="white"
          strokeWidth="2"
          strokeLinecap="round"
          opacity=".6"
        />
        <line
          x1="16"
          y1="28"
          x2="28"
          y2="28"
          stroke="white"
          strokeWidth="2"
          strokeLinecap="round"
          opacity=".4"
        />
        <circle cx="34" cy="36" r="8" fill="#fbbf24" />
        <path
          d="M31 36 L33 38 L37 34"
          stroke="white"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    id: "app",
    label: "App\nbuilding",
    color: "#06b6d4",
    icon: (
      <svg width="32" height="52" viewBox="0 0 32 52" fill="none">
        <rect
          x="2"
          y="2"
          width="28"
          height="48"
          rx="6"
          fill="#e0f2fe"
          stroke="#bae6fd"
          strokeWidth="1.5"
        />
        <rect x="2" y="2" width="28" height="6" rx="6" fill="#0ea5e9" />
        <circle cx="16" cy="5" r="1.5" fill="white" opacity=".8" />
        <rect x="7" y="13" width="8" height="8" rx="3" fill="#38bdf8" />
        <rect x="17" y="13" width="8" height="8" rx="3" fill="#7dd3fc" />
        <rect x="7" y="25" width="8" height="8" rx="3" fill="#bae6fd" />
        <rect x="17" y="25" width="8" height="8" rx="3" fill="#38bdf8" />
        <rect
          x="8"
          y="38"
          width="16"
          height="3"
          rx="1.5"
          fill="#0ea5e9"
          opacity=".5"
        />
        <circle cx="16" cy="47" r="2" fill="#94a3b8" />
      </svg>
    ),
  },
];
