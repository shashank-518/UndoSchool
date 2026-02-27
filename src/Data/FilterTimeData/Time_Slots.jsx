export const TIME_SLOTS = [
  {
    id: "morning",
    label: "Morning classes",
    time: "8am – 12pm",
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
        <circle cx="16" cy="14" r="5" fill="#fbbf24" />
        <line
          x1="16"
          y1="4"
          x2="16"
          y2="7"
          stroke="#fbbf24"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <line
          x1="16"
          y1="21"
          x2="16"
          y2="24"
          stroke="#fbbf24"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <line
          x1="6"
          y1="14"
          x2="9"
          y2="14"
          stroke="#fbbf24"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <line
          x1="23"
          y1="14"
          x2="26"
          y2="14"
          stroke="#fbbf24"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <line
          x1="8.9"
          y1="7.1"
          x2="11"
          y2="9.2"
          stroke="#fbbf24"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <line
          x1="21"
          y1="18.8"
          x2="23.1"
          y2="20.9"
          stroke="#fbbf24"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <line
          x1="23.1"
          y1="7.1"
          x2="21"
          y2="9.2"
          stroke="#fbbf24"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <line
          x1="11"
          y1="18.8"
          x2="8.9"
          y2="20.9"
          stroke="#fbbf24"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M6 26 Q16 20 26 26"
          stroke="#fbbf24"
          strokeWidth="1.5"
          fill="none"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    id: "afternoon",
    label: "Afternoon classes",
    time: "12pm – 4pm",
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
        <circle cx="16" cy="16" r="6" fill="#f97316" opacity="0.7" />
        <circle cx="16" cy="16" r="4" fill="#f97316" />
        <line
          x1="16"
          y1="5"
          x2="16"
          y2="8"
          stroke="#f97316"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <line
          x1="16"
          y1="24"
          x2="16"
          y2="27"
          stroke="#f97316"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <line
          x1="5"
          y1="16"
          x2="8"
          y2="16"
          stroke="#f97316"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <line
          x1="24"
          y1="16"
          x2="27"
          y2="16"
          stroke="#f97316"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M4 27 Q16 19 28 27"
          stroke="#f97316"
          strokeWidth="1.5"
          fill="none"
          strokeLinecap="round"
        />
        <path
          d="M4 27 Q16 23 28 27"
          stroke="#f97316"
          strokeWidth="1"
          fill="none"
          strokeLinecap="round"
          opacity="0.4"
        />
      </svg>
    ),
  },
  {
    id: "evening",
    label: "Evening classes",
    time: "4pm – 8pm",
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
        <path d="M20 8 A9 9 0 1 0 20 24 A6 6 0 1 1 20 8Z" fill="#6366f1" />
        <circle cx="24" cy="8" r="1.5" fill="#a5b4fc" />
        <circle cx="27" cy="14" r="1" fill="#a5b4fc" />
        <circle cx="22" cy="5" r="1" fill="#a5b4fc" />
        <path
          d="M4 26 Q16 20 28 26"
          stroke="#6366f1"
          strokeWidth="1.5"
          fill="none"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    id: "late",
    label: "Late evening classes",
    time: "8pm – 11pm",
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
        <path d="M18 7 A10 10 0 1 0 18 25 A7 7 0 1 1 18 7Z" fill="#4f46e5" />
        <circle cx="23" cy="7" r="1.2" fill="#818cf8" />
        <circle cx="27" cy="12" r="0.8" fill="#818cf8" />
        <circle cx="25" cy="5" r="0.8" fill="#c7d2fe" />
        <circle cx="6" cy="10" r="0.7" fill="#818cf8" opacity="0.5" />
        <circle cx="4" cy="16" r="0.5" fill="#818cf8" opacity="0.3" />
      </svg>
    ),
  },
];